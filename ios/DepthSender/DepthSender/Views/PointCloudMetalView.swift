import SwiftUI
import AVFoundation
import MetalKit
import CoreVideo
import simd

// MARK: - View, Color & Density Modes

enum PointCloudDisplayMode: String, CaseIterable, Identifiable {
    case arOverlay = "Chmura AR"
    case cloud3D = "Chmura 3D"
    case camera = "Kamera"
    var id: String { rawValue }
}

enum PointCloudColorMode: String, CaseIterable, Identifiable {
    case lidarNeon = "LiDAR"
    case trueRGB = "RGB"
    case thermal = "Termo"
    var id: String { rawValue }
}

enum PointCloudDensity: Int, CaseIterable, Identifiable {
    case native1x = 1
    case ultra2x = 2
    case max3x = 3

    var id: Int { rawValue }

    var label: String {
        switch self {
        case .native1x: return "1×"
        case .ultra2x: return "2×"
        case .max3x: return "MAX"
        }
    }
}

// MARK: - Frame Packet & Metrics

struct PointCloudFrameMetrics {
    let pointCount: Int
    let centerDepthMeters: Float?
    let minDepthMeters: Float
    let maxDepthMeters: Float
}

struct DepthFramePacket: @unchecked Sendable {
    let rgbBuffer: CVPixelBuffer
    let depthBuffer: CVPixelBuffer
    let depthW: Int
    let depthH: Int
    let fx: Float
    let fy: Float
    let cx: Float
    let cy: Float
    let minDepth: Float
    let maxDepth: Float
    let centerDepth: Float
    let isFrontMirrored: Bool
    let validRatio: Float
}

// MARK: - Shared GPU Uniforms (16-byte aligned matching MSL)

struct GridPointCloudUniforms {
    var mvp: simd_float4x4
    var gridW: UInt32
    var gridH: UInt32
    var depthW: UInt32
    var depthH: UInt32
    var mode: UInt32            // 0 = AR overlay, 1 = 3D orbit
    var colorMode: UInt32       // 0 = LiDAR neon, 1 = RGB, 2 = Thermal
    var isFrontMirrored: UInt32
    var pad0: UInt32
    var fx: Float
    var fy: Float
    var cx: Float
    var cy: Float
    var minDepth: Float
    var maxDepth: Float
    var centerDepth: Float
    var maxDepthLimit: Float
    var pointSize: Float
    var cameraAspect: Float
    var viewAspect: Float
    var pad1: Float
}

// MARK: - Thread-Safe Zero-Copy Frame Store

final class PointCloudStore: @unchecked Sendable {
    private let lock = NSLock()
    private var packet: DepthFramePacket?
    private var version: UInt64 = 0
    private var isFrozen: Bool = false

    func setFrozen(_ frozen: Bool) {
        lock.lock()
        isFrozen = frozen
        lock.unlock()
    }

    func update(packet newPacket: DepthFramePacket) {
        lock.lock()
        defer { lock.unlock() }
        if isFrozen && packet != nil { return }
        self.packet = newPacket
        self.version &+= 1
    }

    func snapshotIfNewer(than lastVersion: UInt64) -> (packet: DepthFramePacket, version: UInt64)? {
        lock.lock()
        defer { lock.unlock() }
        guard version != lastVersion, let p = packet else { return nil }
        return (p, version)
    }

    func currentPacket() -> DepthFramePacket? {
        lock.lock()
        defer { lock.unlock() }
        return packet
    }
}

// MARK: - Ultra-Fast Stats Analyzer (sub-millisecond scan for min/max/center depth)

final class DepthStatsAnalyzer: @unchecked Sendable {
    func analyze(
        rgb rgbBuffer: CVPixelBuffer,
        depth depthBuffer: CVPixelBuffer,
        calibration: AVCameraCalibrationData?,
        isFrontMirrored: Bool,
        density: PointCloudDensity
    ) -> (packet: DepthFramePacket, metrics: PointCloudFrameMetrics) {
        CVPixelBufferLockBaseAddress(depthBuffer, .readOnly)
        defer { CVPixelBufferUnlockBaseAddress(depthBuffer, .readOnly) }

        let depthW = CVPixelBufferGetWidth(depthBuffer)
        let depthH = CVPixelBufferGetHeight(depthBuffer)
        let depthBPR = CVPixelBufferGetBytesPerRow(depthBuffer)
        let floatsPerRow = depthBPR / MemoryLayout<Float>.stride

        var fx = Float(depthW) * 0.86
        var fy = Float(depthW) * 0.86
        var cx = Float(depthW) * 0.5
        var cy = Float(depthH) * 0.5

        if let cal = calibration {
            let ref = cal.intrinsicMatrixReferenceDimensions
            if ref.width > 0 && ref.height > 0 {
                let sx = Float(depthW) / Float(ref.width)
                let sy = Float(depthH) / Float(ref.height)
                let m = cal.intrinsicMatrix
                fx = m.columns.0.x * sx
                fy = m.columns.1.y * sy
                cx = m.columns.2.x * sx
                cy = m.columns.2.y * sy
            }
        }

        let minDepthLimit: Float = 0.08
        let maxDepthLimit: Float = isFrontMirrored ? 1.8 : 4.5

        var minZ: Float = .greatestFiniteMagnitude
        var maxZ: Float = 0
        var centerSum: Float = 0
        var centerCount = 0
        var validCount = 0
        var totalSampled = 0

        let midX = depthW / 2
        let midY = depthH / 2
        let cRad = max(2, depthW / 32)
        let strideStep = max(2, depthW / 80)

        if let base = CVPixelBufferGetBaseAddress(depthBuffer) {
            let ptr = base.assumingMemoryBound(to: Float.self)
            var y = 0
            while y < depthH {
                let row = y * floatsPerRow
                var x = 0
                while x < depthW {
                    totalSampled += 1
                    let z = ptr[row + x]
                    if z.isFinite && z > minDepthLimit && z < maxDepthLimit {
                        validCount += 1
                        if z < minZ { minZ = z }
                        if z > maxZ { maxZ = z }
                        if abs(x - midX) <= cRad && abs(y - midY) <= cRad {
                            centerSum += z
                            centerCount += 1
                        }
                    }
                    x += strideStep
                }
                y += strideStep
            }
        }

        if !minZ.isFinite || maxZ <= minZ {
            minZ = 0.25
            maxZ = 1.65
        }
        let centerDepth = centerCount > 0 ? (centerSum / Float(centerCount)) : (minZ + (maxZ - minZ) * 0.45)
        let validRatio = totalSampled > 0 ? Float(validCount) / Float(totalSampled) : 0.9
        let mult = density.rawValue
        let capW = min(depthW * mult, 960)
        let capH = min(depthH * mult, 720)
        let effectivePoints = Int(Float(capW * capH) * validRatio)

        let packet = DepthFramePacket(
            rgbBuffer: rgbBuffer,
            depthBuffer: depthBuffer,
            depthW: depthW,
            depthH: depthH,
            fx: fx,
            fy: fy,
            cx: cx,
            cy: cy,
            minDepth: minZ,
            maxDepth: max(minZ + 0.08, maxZ),
            centerDepth: centerDepth,
            isFrontMirrored: isFrontMirrored,
            validRatio: validRatio
        )

        let metrics = PointCloudFrameMetrics(
            pointCount: effectivePoints,
            centerDepthMeters: centerCount > 0 ? centerDepth : nil,
            minDepthMeters: minZ,
            maxDepthMeters: maxZ
        )
        return (packet, metrics)
    }
}

// MARK: - SwiftUI Metal GPU Supersampled Point Cloud View (up to ~690k points @ 60 FPS)

struct PointCloudMetalView: UIViewRepresentable {
    let store: PointCloudStore
    var displayMode: PointCloudDisplayMode
    var colorMode: PointCloudColorMode
    var density: PointCloudDensity
    var pointSize: Float
    var resetTrigger: Int

    func makeCoordinator() -> Coordinator {
        Coordinator(store: store)
    }

    func makeUIView(context: Context) -> MTKView {
        let mtkView = MTKView()
        mtkView.device = MTLCreateSystemDefaultDevice()
        mtkView.isOpaque = false
        mtkView.backgroundColor = .clear
        mtkView.clearColor = MTLClearColor(red: 0, green: 0, blue: 0, alpha: 0)
        mtkView.colorPixelFormat = .bgra8Unorm
        mtkView.depthStencilPixelFormat = .depth32Float
        mtkView.preferredFramesPerSecond = 60
        mtkView.enableSetNeedsDisplay = false
        mtkView.isPaused = false
        mtkView.delegate = context.coordinator

        context.coordinator.setup(device: mtkView.device, mtkView: mtkView)

        let pan = UIPanGestureRecognizer(target: context.coordinator, action: #selector(Coordinator.handlePan(_:)))
        pan.maximumNumberOfTouches = 2
        mtkView.addGestureRecognizer(pan)

        let pinch = UIPinchGestureRecognizer(target: context.coordinator, action: #selector(Coordinator.handlePinch(_:)))
        mtkView.addGestureRecognizer(pinch)

        let doubleTap = UITapGestureRecognizer(target: context.coordinator, action: #selector(Coordinator.handleDoubleTap(_:)))
        doubleTap.numberOfTapsRequired = 2
        mtkView.addGestureRecognizer(doubleTap)

        return mtkView
    }

    func updateUIView(_ uiView: MTKView, context: Context) {
        let coord = context.coordinator
        coord.displayMode = displayMode
        coord.colorMode = colorMode
        coord.density = density
        coord.pointSize = pointSize
        if coord.lastResetTrigger != resetTrigger {
            coord.lastResetTrigger = resetTrigger
            coord.resetCamera()
        }

        if displayMode == .cloud3D {
            uiView.isOpaque = true
            uiView.backgroundColor = UIColor(red: 0.012, green: 0.025, blue: 0.055, alpha: 1.0)
            uiView.clearColor = MTLClearColor(red: 0.012, green: 0.025, blue: 0.055, alpha: 1.0)
            uiView.isUserInteractionEnabled = true
        } else {
            uiView.isOpaque = false
            uiView.backgroundColor = .clear
            uiView.clearColor = MTLClearColor(red: 0, green: 0, blue: 0, alpha: 0)
            uiView.isUserInteractionEnabled = false
        }
    }

    final class Coordinator: NSObject, MTKViewDelegate {
        private let store: PointCloudStore
        private var device: MTLDevice?
        private var commandQueue: MTLCommandQueue?
        private var pipelineState: MTLRenderPipelineState?
        private var depthStencilState: MTLDepthStencilState?
        private var textureCache: CVMetalTextureCache?

        // Active GPU textures (kept alive for frozen 3D orbiting too)
        private var rgbCVTex: CVMetalTexture?
        private var rgbTexture: MTLTexture?
        private var depthTexture: MTLTexture?
        private var activePacket: DepthFramePacket?
        private var lastVersion: UInt64 = 0

        var displayMode: PointCloudDisplayMode = .arOverlay
        var colorMode: PointCloudColorMode = .lidarNeon
        var density: PointCloudDensity = .max3x
        var pointSize: Float = 2.6
        var lastResetTrigger: Int = 0

        private var yaw: Float = 0.22
        private var pitch: Float = -0.12
        private var distanceScale: Float = 1.02
        private var panOffset: SIMD2<Float> = .zero

        init(store: PointCloudStore) {
            self.store = store
        }

        func resetCamera() {
            yaw = 0.22
            pitch = -0.12
            distanceScale = 1.02
            panOffset = .zero
        }

        func setup(device: MTLDevice?, mtkView: MTKView) {
            guard let device = device else { return }
            self.device = device
            self.commandQueue = device.makeCommandQueue()
            CVMetalTextureCacheCreate(kCFAllocatorDefault, nil, device, nil, &textureCache)

            let shaderSource = """
            #include <metal_stdlib>
            using namespace metal;

            struct Uniforms {
                float4x4 mvp;
                uint gridW;
                uint gridH;
                uint depthW;
                uint depthH;
                uint mode;
                uint colorMode;
                uint isFrontMirrored;
                uint pad0;
                float fx;
                float fy;
                float cx;
                float cy;
                float minDepth;
                float maxDepth;
                float centerDepth;
                float maxDepthLimit;
                float pointSize;
                float cameraAspect;
                float viewAspect;
                float pad1;
            };

            struct VSOut {
                float4 position [[position]];
                float4 color;
                float pointSize [[point_size]];
            };

            static float3 lidarNeonPalette(float t) {
                float c = clamp(t, 0.0, 1.0);
                float3 c0 = float3(0.58, 1.00, 0.96);
                float3 c1 = float3(0.10, 0.90, 0.74);
                float3 c2 = float3(0.20, 0.62, 1.00);
                float3 c3 = float3(0.58, 0.34, 0.98);
                float3 c4 = float3(0.96, 0.26, 0.54);
                if (c < 0.25) return mix(c0, c1, c / 0.25);
                if (c < 0.50) return mix(c1, c2, (c - 0.25) / 0.25);
                if (c < 0.78) return mix(c2, c3, (c - 0.50) / 0.28);
                return mix(c3, c4, (c - 0.78) / 0.22);
            }

            static float3 thermalPalette(float t) {
                float c = 1.0 - clamp(t, 0.0, 1.0);
                if (c < 0.25) {
                    float s = c / 0.25;
                    return float3(0.05, s * 0.45, 0.75 + s * 0.25);
                } else if (c < 0.50) {
                    float s = (c - 0.25) / 0.25;
                    return float3(0.05, 0.45 + s * 0.55, 1.0 - s * 0.65);
                } else if (c < 0.75) {
                    float s = (c - 0.50) / 0.25;
                    return float3(s, 1.0, 0.35 * (1.0 - s));
                } else {
                    float s = (c - 0.75) / 0.25;
                    return float3(1.0, 1.0 - s * 0.72, s * 0.15);
                }
            }

            vertex VSOut pointCloudGridVertex(
                uint vid [[vertex_id]],
                constant Uniforms& u [[buffer(0)]],
                texture2d<float, access::read> depthTex [[texture(0)]],
                texture2d<float, access::sample> rgbTex [[texture(1)]]
            ) {
                VSOut out;
                out.position = float4(2.0, 2.0, 2.0, 1.0);
                out.color = float4(0.0);
                out.pointSize = 0.0;

                uint ox = vid % u.gridW;
                uint oy = vid / u.gridW;
                if (oy >= u.gridH) return out;

                float uNorm = (float(ox) + 0.5) / float(u.gridW);
                float vNorm = (float(oy) + 0.5) / float(u.gridH);

                // Edge-preserving bilinear depth sample on GPU
                float fxCoord = uNorm * float(u.depthW) - 0.5;
                float fyCoord = vNorm * float(u.depthH) - 0.5;
                int x0 = clamp(int(floor(fxCoord)), 0, int(u.depthW) - 1);
                int y0 = clamp(int(floor(fyCoord)), 0, int(u.depthH) - 1);
                int x1 = min(x0 + 1, int(u.depthW) - 1);
                int y1 = min(y0 + 1, int(u.depthH) - 1);
                float wx = clamp(fxCoord - float(x0), 0.0, 1.0);
                float wy = clamp(fyCoord - float(y0), 0.0, 1.0);

                float d00 = depthTex.read(uint2(x0, y0)).r;
                float d10 = depthTex.read(uint2(x1, y0)).r;
                float d01 = depthTex.read(uint2(x0, y1)).r;
                float d11 = depthTex.read(uint2(x1, y1)).r;

                if (!isfinite(d00) || d00 < 0.08 || d00 > u.maxDepthLimit) return out;

                float z = d00;
                if (isfinite(d10) && isfinite(d01) && isfinite(d11) &&
                    d10 > 0.08 && d01 > 0.08 && d11 > 0.08 &&
                    d10 < u.maxDepthLimit && d01 < u.maxDepthLimit && d11 < u.maxDepthLimit) {
                    float dMin = min(min(d00, d10), min(d01, d11));
                    float dMax = max(max(d00, d10), max(d01, d11));
                    if ((dMax - dMin) < 0.075) {
                        float top = mix(d00, d10, wx);
                        float bot = mix(d01, d11, wx);
                        z = mix(top, bot, wy);
                    }
                }

                float dNorm = clamp((z - u.minDepth) / max(0.08, u.maxDepth - u.minDepth), 0.0, 1.0);

                float3 col;
                if (u.colorMode == 1u) {
                    constexpr sampler linSampler(coord::normalized, address::clamp_to_edge, filter::linear);
                    float4 rgbSample = rgbTex.sample(linSampler, float2(uNorm, vNorm));
                    col = clamp(rgbSample.rgb * 1.12, 0.0, 1.0);
                } else if (u.colorMode == 2u) {
                    col = thermalPalette(dNorm);
                } else {
                    col = lidarNeonPalette(dNorm);
                }

                if (u.mode == 0u) {
                    // AR Overlay mode aligned 1:1 with portrait camera preview
                    float su = (u.isFrontMirrored != 0u) ? vNorm : (1.0 - vNorm);
                    float sv = uNorm;
                    float sx = (su - 0.5) * 2.0;
                    float sy = (0.5 - sv) * 2.0;

                    if (u.viewAspect > u.cameraAspect) {
                        sy *= (u.viewAspect / max(0.1, u.cameraAspect));
                    } else {
                        sx *= (u.cameraAspect / max(0.1, u.viewAspect));
                    }

                    out.position = float4(sx, sy, clamp(dNorm * 0.9 + 0.05, 0.01, 0.99), 1.0);
                    out.color = float4(col, mix(0.95, 0.55, dNorm));
                    out.pointSize = max(1.5, u.pointSize * mix(1.25, 0.65, dNorm));
                } else {
                    // Full Interactive 3D Volumetric Point Cloud
                    float xs = (fxCoord - u.cx) * z / max(1.0, u.fx);
                    float ys = (fyCoord - u.cy) * z / max(1.0, u.fy);
                    float px = (u.isFrontMirrored != 0u) ? ys : -ys;
                    float py = -xs;
                    float pz = -(z - u.centerDepth);

                    float4 clip = u.mvp * float4(px, py, pz, 1.0);
                    out.position = clip;
                    out.color = float4(col, mix(0.98, 0.72, dNorm));
                    float perspectiveScale = clamp(0.85 / max(0.22, clip.w), 0.55, 2.2);
                    out.pointSize = max(1.6, u.pointSize * 1.1 * perspectiveScale);
                }

                return out;
            }

            fragment float4 pointCloudGridFragment(
                VSOut in [[stage_in]],
                float2 pc [[point_coord]]
            ) {
                float2 centered = pc * 2.0 - 1.0;
                float r2 = dot(centered, centered);
                if (r2 > 1.0) discard_fragment();
                float softEdge = 1.0 - smoothstep(0.45, 1.0, r2);
                float coreBoost = 1.0 + 0.30 * (1.0 - r2);
                return float4(min(in.color.rgb * coreBoost, float3(1.0)), in.color.a * softEdge);
            }
            """

            do {
                let library = try device.makeLibrary(source: shaderSource, options: nil)
                let desc = MTLRenderPipelineDescriptor()
                desc.vertexFunction = library.makeFunction(name: "pointCloudGridVertex")
                desc.fragmentFunction = library.makeFunction(name: "pointCloudGridFragment")
                desc.colorAttachments[0].pixelFormat = mtkView.colorPixelFormat
                desc.colorAttachments[0].isBlendingEnabled = true
                desc.colorAttachments[0].rgbBlendOperation = .add
                desc.colorAttachments[0].alphaBlendOperation = .add
                desc.colorAttachments[0].sourceRGBBlendFactor = .sourceAlpha
                desc.colorAttachments[0].destinationRGBBlendFactor = .oneMinusSourceAlpha
                desc.colorAttachments[0].sourceAlphaBlendFactor = .one
                desc.colorAttachments[0].destinationAlphaBlendFactor = .oneMinusSourceAlpha
                desc.depthAttachmentPixelFormat = mtkView.depthStencilPixelFormat
                self.pipelineState = try device.makeRenderPipelineState(descriptor: desc)

                let depthDesc = MTLDepthStencilDescriptor()
                depthDesc.depthCompareFunction = .less
                depthDesc.isDepthWriteEnabled = true
                self.depthStencilState = device.makeDepthStencilState(descriptor: depthDesc)
            } catch {
                print("[DS-Metal] Pipeline error: \(error)")
            }
        }

        private func uploadTextures(for packet: DepthFramePacket, device: MTLDevice) {
            // 1) Depth texture (320x240 Float32 = 300 KB -> ultra-fast direct upload, 100% reliable)
            if depthTexture == nil || depthTexture!.width != packet.depthW || depthTexture!.height != packet.depthH {
                let td = MTLTextureDescriptor.texture2DDescriptor(
                    pixelFormat: .r32Float,
                    width: packet.depthW,
                    height: packet.depthH,
                    mipmapped: false
                )
                td.usage = [.shaderRead]
                depthTexture = device.makeTexture(descriptor: td)
            }
            if let dt = depthTexture {
                CVPixelBufferLockBaseAddress(packet.depthBuffer, .readOnly)
                if let base = CVPixelBufferGetBaseAddress(packet.depthBuffer) {
                    let bpr = CVPixelBufferGetBytesPerRow(packet.depthBuffer)
                    dt.replace(
                        region: MTLRegionMake2D(0, 0, packet.depthW, packet.depthH),
                        mipmapLevel: 0,
                        withBytes: base,
                        bytesPerRow: bpr
                    )
                }
                CVPixelBufferUnlockBaseAddress(packet.depthBuffer, .readOnly)
            }

            // 2) Full-res Camera RGB texture via zero-copy CVMetalTextureCache (with fallback)
            let rgbW = CVPixelBufferGetWidth(packet.rgbBuffer)
            let rgbH = CVPixelBufferGetHeight(packet.rgbBuffer)
            var boundZeroCopy = false
            if let cache = textureCache {
                var cvTex: CVMetalTexture?
                let status = CVMetalTextureCacheCreateTextureFromImage(
                    kCFAllocatorDefault,
                    cache,
                    packet.rgbBuffer,
                    nil,
                    .bgra8Unorm,
                    rgbW,
                    rgbH,
                    0,
                    &cvTex
                )
                if status == kCVReturnSuccess, let cvTex = cvTex, let tex = CVMetalTextureGetTexture(cvTex) {
                    self.rgbCVTex = cvTex
                    self.rgbTexture = tex
                    boundZeroCopy = true
                }
            }
            if !boundZeroCopy {
                if rgbTexture == nil || rgbTexture!.width != rgbW || rgbTexture!.height != rgbH {
                    let td = MTLTextureDescriptor.texture2DDescriptor(
                        pixelFormat: .bgra8Unorm,
                        width: rgbW,
                        height: rgbH,
                        mipmapped: false
                    )
                    td.usage = [.shaderRead]
                    rgbTexture = device.makeTexture(descriptor: td)
                }
                if let rt = rgbTexture {
                    CVPixelBufferLockBaseAddress(packet.rgbBuffer, .readOnly)
                    if let base = CVPixelBufferGetBaseAddress(packet.rgbBuffer) {
                        rt.replace(
                            region: MTLRegionMake2D(0, 0, rgbW, rgbH),
                            mipmapLevel: 0,
                            withBytes: base,
                            bytesPerRow: CVPixelBufferGetBytesPerRow(packet.rgbBuffer)
                        )
                    }
                    CVPixelBufferUnlockBaseAddress(packet.rgbBuffer, .readOnly)
                }
            }
        }

        // MARK: - Gestures

        @objc func handlePan(_ gesture: UIPanGestureRecognizer) {
            let t = gesture.translation(in: gesture.view)
            gesture.setTranslation(.zero, in: gesture.view)
            if gesture.numberOfTouches >= 2 {
                panOffset.x += Float(t.x) * 0.0018
                panOffset.y -= Float(t.y) * 0.0018
            } else {
                yaw += Float(t.x) * 0.009
                pitch = max(-1.35, min(1.35, pitch + Float(t.y) * 0.009))
            }
        }

        @objc func handlePinch(_ gesture: UIPinchGestureRecognizer) {
            distanceScale = max(0.28, min(3.2, distanceScale / Float(gesture.scale)))
            gesture.scale = 1.0
        }

        @objc func handleDoubleTap(_ gesture: UITapGestureRecognizer) {
            resetCamera()
        }

        // MARK: - MTKViewDelegate

        func mtkView(_ view: MTKView, drawableSizeWillChange size: CGSize) {}

        func draw(in view: MTKView) {
            guard displayMode != .camera,
                  let device = device,
                  let commandQueue = commandQueue,
                  let pipelineState = pipelineState,
                  let depthStencilState = depthStencilState,
                  let rpd = view.currentRenderPassDescriptor,
                  let drawable = view.currentDrawable else {
                return
            }

            if let snap = store.snapshotIfNewer(than: lastVersion) {
                lastVersion = snap.version
                activePacket = snap.packet
                uploadTextures(for: snap.packet, device: device)
            }

            guard let packet = activePacket,
                  let dt = depthTexture,
                  let rt = rgbTexture,
                  let cmdBuf = commandQueue.makeCommandBuffer(),
                  let encoder = cmdBuf.makeRenderCommandEncoder(descriptor: rpd) else {
                return
            }

            let mult = max(1, min(3, density.rawValue))
            // Keep max grid <= 960x720 (~691k points) even on 640x480 TrueDepth
            let baseCapW = min(packet.depthW * mult, 960)
            let baseCapH = min(packet.depthH * mult, 720)
            let gridW = max(1, baseCapW)
            let gridH = max(1, baseCapH)

            let drawableSize = view.drawableSize
            let viewAspect = drawableSize.height > 0 ? Float(drawableSize.width / drawableSize.height) : 0.6
            let cameraAspect = packet.depthW > 0 ? Float(packet.depthH) / Float(packet.depthW) : 0.75
            let scale = Float(view.contentScaleFactor)

            let camDist = max(0.35, packet.centerDepth * 1.12) * distanceScale
            let proj = Self.perspective(fovYRadians: Float.pi / 3.2, aspect: viewAspect, nearZ: 0.05, farZ: 15.0)
            let viewMat = Self.translation(panOffset.x, panOffset.y, -camDist)
            let rotX = Self.rotationX(pitch)
            let rotY = Self.rotationY(yaw)
            let mvp = proj * viewMat * rotX * rotY

            var uniforms = GridPointCloudUniforms(
                mvp: mvp,
                gridW: UInt32(gridW),
                gridH: UInt32(gridH),
                depthW: UInt32(packet.depthW),
                depthH: UInt32(packet.depthH),
                mode: displayMode == .cloud3D ? 1 : 0,
                colorMode: colorMode == .trueRGB ? 1 : (colorMode == .thermal ? 2 : 0),
                isFrontMirrored: packet.isFrontMirrored ? 1 : 0,
                pad0: 0,
                fx: packet.fx,
                fy: packet.fy,
                cx: packet.cx,
                cy: packet.cy,
                minDepth: packet.minDepth,
                maxDepth: packet.maxDepth,
                centerDepth: packet.centerDepth,
                maxDepthLimit: packet.isFrontMirrored ? 1.8 : 4.5,
                pointSize: pointSize * scale,
                cameraAspect: cameraAspect,
                viewAspect: viewAspect,
                pad1: 0
            )

            encoder.setRenderPipelineState(pipelineState)
            encoder.setDepthStencilState(depthStencilState)
            encoder.setVertexBytes(&uniforms, length: MemoryLayout<GridPointCloudUniforms>.stride, index: 0)
            encoder.setVertexTexture(dt, index: 0)
            encoder.setVertexTexture(rt, index: 1)
            encoder.drawPrimitives(type: .point, vertexStart: 0, vertexCount: gridW * gridH)

            encoder.endEncoding()
            cmdBuf.present(drawable)
            cmdBuf.commit()
        }

        private static func perspective(fovYRadians: Float, aspect: Float, nearZ: Float, farZ: Float) -> simd_float4x4 {
            let ys = 1.0 / tanf(fovYRadians * 0.5)
            let xs = ys / max(0.1, aspect)
            let zs = farZ / (nearZ - farZ)
            return simd_float4x4(
                SIMD4<Float>(xs, 0, 0, 0),
                SIMD4<Float>(0, ys, 0, 0),
                SIMD4<Float>(0, 0, zs, -1),
                SIMD4<Float>(0, 0, nearZ * zs, 0)
            )
        }

        private static func translation(_ x: Float, _ y: Float, _ z: Float) -> simd_float4x4 {
            var m = matrix_identity_float4x4
            m.columns.3 = SIMD4<Float>(x, y, z, 1)
            return m
        }

        private static func rotationX(_ a: Float) -> simd_float4x4 {
            let c = cosf(a), s = sinf(a)
            return simd_float4x4(
                SIMD4<Float>(1, 0, 0, 0),
                SIMD4<Float>(0, c, s, 0),
                SIMD4<Float>(0, -s, c, 0),
                SIMD4<Float>(0, 0, 0, 1)
            )
        }

        private static func rotationY(_ a: Float) -> simd_float4x4 {
            let c = cosf(a), s = sinf(a)
            return simd_float4x4(
                SIMD4<Float>(c, 0, -s, 0),
                SIMD4<Float>(0, 1, 0, 0),
                SIMD4<Float>(s, 0, c, 0),
                SIMD4<Float>(0, 0, 0, 1)
            )
        }
    }
}
