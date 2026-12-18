import SwiftUI
import ARKit
import SceneKit
import simd

// MARK: - Visual Style & Persistent Anchor Cache

enum ARMeshVisualStyle: String, CaseIterable, Identifiable {
    case wireframe = "Siatka △"
    case shaded = "Powierzchnia"
    case hybrid = "Hybryda"
    var id: String { rawValue }
}

enum ARScanRangePreset: String, CaseIterable, Identifiable {
    case closeCalf = "Podudzia (~0.5m)"
    case fullRoom = "Pełny (4.5m)"
    var id: String { rawValue }

    var minMeters: Float { 0.10 }
    var maxMeters: Float {
        switch self {
        case .closeCalf: return 1.35
        case .fullRoom: return 4.50
        }
    }
}

private struct CachedMeshChunk {
    let vertices: [PackedMeshVertex]
    let indices: [UInt32]
    let triangleCount: Int
}

// MARK: - ViewModel for Persistent ARKit 3D Mesh Accumulation

@MainActor
final class ARKitMeshViewModel: ObservableObject {
    // Safe hardware-friendly limits so iPhone & Mac stay locked at smooth FPS
    nonisolated static let maxTrianglesBudget = 120_000
    nonisolated static let maxVerticesBudget = 68_000

    @Published var isSupported: Bool = ARWorldTrackingConfiguration.supportsSceneReconstruction(.mesh)
    @Published var isAccumulating: Bool = true
    @Published var budgetReached: Bool = false
    @Published var visualStyle: ARMeshVisualStyle = .wireframe
    @Published var rangePreset: ARScanRangePreset = .closeCalf {
        didSet {
            meshLock.lock()
            maxScanRangeMeters = rangePreset.maxMeters
            meshLock.unlock()
            statusMessage = rangePreset == .closeCalf
                ? "Zakres bliski: 0.10–1.35 m (podudzia z ~0.5 m)"
                : "Zakres pełny: 0.10–4.50 m"
        }
    }
    @Published var triangleCount: Int = 0
    @Published var vertexCount: Int = 0
    @Published var anchorCount: Int = 0
    @Published var trackingLabel: String = "Skanowanie 6DoF (Grawitacja)"
    @Published var orientationLabel: String = "Auto (Grawitacja)"
    @Published var isStreaming: Bool = false
    @Published var isStreamConnected: Bool = false
    @Published var statusMessage: String?
    @Published var showModelInspector: Bool = false
    @Published var resetToken: Int = 0

    @Published var hostIP: String = {
        let saved = UserDefaults.standard.string(forKey: "ds_host_ip")
        if let saved = saved, !saved.isEmpty, saved != "172.20.10.2" {
            return saved
        }
        return "192.168.43.164"
    }() {
        didSet {
            UserDefaults.standard.set(hostIP, forKey: "ds_host_ip")
        }
    }

    var budgetProgress: Double {
        min(1.0, Double(triangleCount) / Double(Self.maxTrianglesBudget))
    }

    // Shared thread-safe mesh repository
    nonisolated let meshLock = NSLock()
    nonisolated(unsafe) fileprivate var chunks: [UUID: CachedMeshChunk] = [:]
    nonisolated(unsafe) var activeStreamer: NetworkStreamer?
    nonisolated(unsafe) var accumulatingFlag: Bool = true
    nonisolated(unsafe) var maxScanRangeMeters: Float = 1.35

    func toggleAccumulation() {
        isAccumulating.toggle()
        meshLock.lock()
        accumulatingFlag = isAccumulating
        meshLock.unlock()
        statusMessage = isAccumulating ? "Akumulacja AKTYWNA" : "Akumulacja WSTRZYMANA (model zachowany)"
    }

    func resetScan() {
        meshLock.lock()
        chunks.removeAll()
        accumulatingFlag = true
        meshLock.unlock()
        isAccumulating = true
        budgetReached = false
        triangleCount = 0
        vertexCount = 0
        anchorCount = 0
        resetToken &+= 1
        statusMessage = "Wyczyszczono model 3D — gotowy do nowego skanu"
    }

    func toggleStreaming() {
        if isStreaming {
            meshLock.lock()
            let s = activeStreamer
            activeStreamer = nil
            meshLock.unlock()
            s?.disconnect()
            isStreaming = false
            isStreamConnected = false
            statusMessage = nil
        } else {
            let s = NetworkStreamer()
            let cleanHost = hostIP.trimmingCharacters(in: .whitespacesAndNewlines)
            let resolvedHost = cleanHost.isEmpty ? "192.168.43.164" : cleanHost
            s.onStatusChange = { [weak self] msg, ok in
                Task { @MainActor [weak self] in
                    guard let self = self else { return }
                    self.statusMessage = msg
                    self.isStreamConnected = ok
                }
            }
            s.connect(host: resolvedHost, port: 9876)
            meshLock.lock()
            activeStreamer = s
            meshLock.unlock()
            isStreaming = true
            isStreamConnected = false
        }
    }

    func snapshotMergedMesh() -> (vertices: [PackedMeshVertex], indices: [UInt32]) {
        meshLock.lock()
        let copy = Array(chunks.values)
        meshLock.unlock()

        var outVerts: [PackedMeshVertex] = []
        var outIndices: [UInt32] = []
        outVerts.reserveCapacity(min(Self.maxVerticesBudget, copy.reduce(0) { $0 + $1.vertices.count }))
        outIndices.reserveCapacity(min(Self.maxTrianglesBudget * 3, copy.reduce(0) { $0 + $1.indices.count }))

        for chunk in copy {
            let base = UInt32(outVerts.count)
            if outVerts.count + chunk.vertices.count > Self.maxVerticesBudget { break }
            if (outIndices.count + chunk.indices.count) / 3 > Self.maxTrianglesBudget { break }
            outVerts.append(contentsOf: chunk.vertices)
            for idx in chunk.indices {
                outIndices.append(base + idx)
            }
        }
        return (outVerts, outIndices)
    }

    func exportOBJ() {
        let merged = snapshotMergedMesh()
        guard !merged.vertices.isEmpty else {
            statusMessage = "Brak zeskanowanej siatki do zapisu"
            return
        }
        statusMessage = "Zapisywanie .OBJ..."
        Task.detached(priority: .userInitiated) { [weak self] in
            let df = DateFormatter()
            df.dateFormat = "yyyy-MM-dd_HH-mm-ss"
            let fileName = "DepthSender_Mesh_\(df.string(from: Date())).obj"
            let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
            let url = docs.appendingPathComponent(fileName)

            var lines = "# BM Clinic DepthSender ARKit 3D Mesh\n# Vertices: \(merged.vertices.count) Triangles: \(merged.indices.count / 3)\n"
            lines.reserveCapacity(merged.vertices.count * 44 + merged.indices.count * 10)

            for v in merged.vertices {
                let rf = Float(v.r) / 255.0
                let gf = Float(v.g) / 255.0
                let bf = Float(v.b) / 255.0
                lines += String(format: "v %.4f %.4f %.4f %.3f %.3f %.3f\n", v.x, v.y, v.z, rf, gf, bf)
            }
            let triCount = merged.indices.count / 3
            for t in 0..<triCount {
                let a = merged.indices[t * 3] + 1
                let b = merged.indices[t * 3 + 1] + 1
                let c = merged.indices[t * 3 + 2] + 1
                lines += "f \(a) \(b) \(c)\n"
            }

            do {
                try lines.write(to: url, atomically: true, encoding: .utf8)
                await MainActor.run {
                    self?.statusMessage = "Zapisano \(fileName) ✓"
                }
            } catch {
                await MainActor.run {
                    self?.statusMessage = "Błąd zapisu OBJ"
                }
            }
        }
    }
}

// MARK: - Live ARKit Persistent Mesh Container (Gravity-Aligned 6DoF)

struct ARKitMeshScannerContainer: View {
    @ObservedObject var viewModel: ARKitMeshViewModel
    var onOpenSessions: () -> Void

    var body: some View {
        VStack(spacing: 0) {
            ZStack {
                if viewModel.isSupported {
                    ARMeshSCNViewRepresentable(viewModel: viewModel)
                        .ignoresSafeArea(edges: .top)
                } else {
                    Color.black.ignoresSafeArea()
                    Text("To urządzenie nie obsługuje sprzętowej rekonstrukcji siatki LiDAR ARKit.")
                        .foregroundColor(.white)
                        .multilineTextAlignment(.center)
                        .padding()
                }

                // HUD Overlay
                VStack(spacing: 8) {
                    // Górny pasek statystyk akumulacji (poniżej głównego przełącznika trybów)
                    HStack(spacing: 6) {
                        StatusBadge(
                            text: "△ \(formatInt(viewModel.triangleCount)) / \(formatInt(ARKitMeshViewModel.maxTrianglesBudget))",
                            color: viewModel.budgetReached ? .orange : .cyan
                        )
                        StatusBadge(
                            text: viewModel.orientationLabel,
                            color: .mint
                        )
                        Spacer()
                    }
                    .padding(.horizontal, 12)
                    .padding(.top, 96)

                    // Pasek budżetu wydajności
                    GeometryReader { geo in
                        ZStack(alignment: .leading) {
                            Capsule().fill(Color.black.opacity(0.55)).frame(height: 5)
                            Capsule()
                                .fill(viewModel.budgetReached ? Color.orange : Color.cyan)
                                .frame(width: max(6, geo.size.width * viewModel.budgetProgress), height: 5)
                        }
                    }
                    .frame(height: 5)
                    .padding(.horizontal, 12)

                    if let msg = viewModel.statusMessage {
                        HStack {
                            StatusBadge(text: msg, color: viewModel.isStreamConnected ? .green : .yellow)
                            Spacer()
                        }
                        .padding(.horizontal, 12)
                    }

                    Spacer()

                    // Pływający pasek stylu siatki, zakresu (0.5m / 4.5m) i inspektora 3D
                    VStack(spacing: 6) {
                        HStack(spacing: 6) {
                            ForEach(ARScanRangePreset.allCases) { preset in
                                Button(action: { viewModel.rangePreset = preset }) {
                                    Text(preset.rawValue)
                                        .font(.system(size: 10, weight: .bold))
                                        .foregroundColor(viewModel.rangePreset == preset ? .black : .mint)
                                        .padding(.horizontal, 9)
                                        .padding(.vertical, 5)
                                        .background(viewModel.rangePreset == preset ? Color.mint : Color.mint.opacity(0.16))
                                        .cornerRadius(999)
                                }
                            }
                            Spacer()
                            Button(action: { viewModel.showModelInspector = true }) {
                                HStack(spacing: 4) {
                                    Image(systemName: "cube.transparent")
                                        .font(.system(size: 11, weight: .bold))
                                    Text("Model 3D")
                                        .font(.system(size: 11, weight: .bold))
                                }
                                .foregroundColor(.black)
                                .padding(.horizontal, 11)
                                .padding(.vertical, 5)
                                .background(Color.cyan)
                                .cornerRadius(999)
                            }
                        }

                        HStack(spacing: 6) {
                            ForEach(ARMeshVisualStyle.allCases) { st in
                                Button(action: { viewModel.visualStyle = st }) {
                                    Text(st.rawValue)
                                        .font(.system(size: 11, weight: .bold))
                                        .foregroundColor(viewModel.visualStyle == st ? .black : .white)
                                        .padding(.horizontal, 10)
                                        .padding(.vertical, 5)
                                        .background(viewModel.visualStyle == st ? Color.white : Color.black.opacity(0.62))
                                        .cornerRadius(999)
                                }
                            }
                            Spacer()
                        }
                    }
                    .padding(.horizontal, 12)
                    .padding(.vertical, 8)
                    .background(Color.black.opacity(0.45))
                    .cornerRadius(14)
                    .padding(.horizontal, 10)
                    .padding(.bottom, 8)
                }
            }
            .frame(maxHeight: .infinity)

            // Kompaktowy dock sterowania akumulacją i streamingiem
            VStack(spacing: 10) {
                HStack(spacing: 8) {
                    Image(systemName: "desktopcomputer")
                        .font(.caption)
                        .foregroundColor(.cyan)
                    TextField("IP Maca (192.168.43.164)", text: $viewModel.hostIP)
                        .font(.system(size: 13, design: .monospaced))
                        .foregroundColor(.white)
                        .keyboardType(.numbersAndPunctuation)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 6)
                        .background(Color.white.opacity(0.08))
                        .cornerRadius(7)

                    Button(action: { viewModel.exportOBJ() }) {
                        Label("OBJ", systemImage: "square.and.arrow.down")
                            .font(.caption.bold())
                            .padding(.horizontal, 9)
                            .padding(.vertical, 6)
                            .background(Color.white.opacity(0.14))
                            .cornerRadius(7)
                            .foregroundColor(.white)
                    }

                    Button(action: onOpenSessions) {
                        Image(systemName: "folder")
                            .font(.caption.bold())
                            .padding(7)
                            .background(Color.white.opacity(0.12))
                            .cornerRadius(7)
                            .foregroundColor(.white)
                    }
                }
                .padding(.horizontal, 14)

                HStack(spacing: 10) {
                    Button(action: { viewModel.toggleAccumulation() }) {
                        HStack(spacing: 5) {
                            Image(systemName: viewModel.isAccumulating ? "pause.fill" : "play.fill")
                            Text(viewModel.isAccumulating ? "PAUZA" : "WZNÓW")
                                .font(.system(size: 12, weight: .bold))
                        }
                        .padding(.horizontal, 13)
                        .padding(.vertical, 10)
                        .background(viewModel.isAccumulating ? Color.white.opacity(0.12) : Color.mint.opacity(0.28))
                        .cornerRadius(10)
                    }
                    .foregroundColor(.white)

                    Button(action: { viewModel.resetScan() }) {
                        HStack(spacing: 5) {
                            Image(systemName: "trash")
                            Text("WYCZYŚĆ")
                                .font(.system(size: 12, weight: .bold))
                        }
                        .padding(.horizontal, 12)
                        .padding(.vertical, 10)
                        .background(Color.red.opacity(0.22))
                        .cornerRadius(10)
                    }
                    .foregroundColor(.white)

                    Spacer()

                    Button(action: { viewModel.toggleStreaming() }) {
                        HStack(spacing: 6) {
                            Image(systemName: viewModel.isStreaming ? (viewModel.isStreamConnected ? "wifi" : "antenna.radiowaves.left.and.right") : "wifi")
                            Text(viewModel.isStreaming ? "ROZŁĄCZ" : "STREAM")
                                .font(.system(size: 13, weight: .bold))
                        }
                        .padding(.horizontal, 16)
                        .padding(.vertical, 10)
                        .background(
                            viewModel.isStreaming
                                ? (viewModel.isStreamConnected ? Color.green.opacity(0.32) : Color.orange.opacity(0.32))
                                : Color.cyan.opacity(0.26)
                        )
                        .cornerRadius(10)
                    }
                    .foregroundColor(.white)
                }
                .padding(.horizontal, 14)
            }
            .padding(.top, 10)
            .padding(.bottom, 16)
            .background(Color(red: 0.05, green: 0.07, blue: 0.11))
        }
        .sheet(isPresented: $viewModel.showModelInspector) {
            AccumulatedModelInspectorSheet(viewModel: viewModel)
        }
    }

    private func formatInt(_ n: Int) -> String {
        let f = NumberFormatter()
        f.numberStyle = .decimal
        f.groupingSeparator = " "
        return f.string(from: NSNumber(value: n)) ?? "\(n)"
    }
}

// MARK: - ARSCNView Representable (Real-Time Persistent Triangular Mesh)

struct ARMeshSCNViewRepresentable: UIViewRepresentable {
    @ObservedObject var viewModel: ARKitMeshViewModel

    func makeCoordinator() -> Coordinator {
        Coordinator(viewModel: viewModel)
    }

    func makeUIView(context: Context) -> ARSCNView {
        let view = ARSCNView(frame: .zero)
        view.delegate = context.coordinator
        view.session.delegate = context.coordinator
        view.autoenablesDefaultLighting = true
        view.automaticallyUpdatesLighting = true
        view.preferredFramesPerSecond = 60

        context.coordinator.arView = view
        context.coordinator.startSession(reset: true)
        return view
    }

    func updateUIView(_ uiView: ARSCNView, context: Context) {
        context.coordinator.updateStyle(viewModel.visualStyle)
        if context.coordinator.lastResetToken != viewModel.resetToken {
            context.coordinator.lastResetToken = viewModel.resetToken
            context.coordinator.startSession(reset: true)
        }
    }

    static func dismantleUIView(_ uiView: ARSCNView, coordinator: Coordinator) {
        uiView.session.pause()
        coordinator.stopStreamingTimer()
    }

    final class Coordinator: NSObject, ARSCNViewDelegate, ARSessionDelegate {
        let viewModel: ARKitMeshViewModel
        weak var arView: ARSCNView?
        var lastResetToken: Int = 0
        private var currentStyle: ARMeshVisualStyle = .wireframe
        private var meshNodes: [UUID: SCNNode] = [:]
        private var lastStreamPush: CFTimeInterval = 0
        private var lastOrientationCheck: CFTimeInterval = 0
        private var meshDirty: Bool = false
        private let workQueue = DispatchQueue(label: "pl.bujok.depthsender.arkitmesh", qos: .userInitiated)

        init(viewModel: ARKitMeshViewModel) {
            self.viewModel = viewModel
        }

        func startSession(reset: Bool) {
            guard let arView = arView, ARWorldTrackingConfiguration.supportsSceneReconstruction(.mesh) else { return }
            meshNodes.values.forEach { $0.removeFromParentNode() }
            meshNodes.removeAll()

            let config = ARWorldTrackingConfiguration()
            config.worldAlignment = .gravity
            config.sceneReconstruction = .mesh
            if ARWorldTrackingConfiguration.supportsFrameSemantics(.smoothedSceneDepth) {
                config.frameSemantics = [.smoothedSceneDepth]
            } else if ARWorldTrackingConfiguration.supportsFrameSemantics(.sceneDepth) {
                config.frameSemantics = [.sceneDepth]
            }

            let opts: ARSession.RunOptions = reset ? [.resetTracking, .removeExistingAnchors] : []
            arView.session.run(config, options: opts)
        }

        func stopStreamingTimer() {
            meshDirty = false
        }

        func updateStyle(_ style: ARMeshVisualStyle) {
            guard style != currentStyle else { return }
            currentStyle = style
            let mats = makeMaterials(for: style)
            for node in meshNodes.values {
                node.geometry?.materials = mats
            }
        }

        private func makeMaterials(for style: ARMeshVisualStyle) -> [SCNMaterial] {
            let mat = SCNMaterial()
            mat.isDoubleSided = true
            switch style {
            case .wireframe:
                mat.fillMode = .lines
                mat.diffuse.contents = UIColor(red: 0.18, green: 0.94, blue: 0.90, alpha: 0.92)
                mat.emission.contents = UIColor(red: 0.08, green: 0.65, blue: 0.72, alpha: 0.85)
                mat.lightingModel = .constant
            case .shaded:
                mat.fillMode = .fill
                mat.diffuse.contents = UIColor(red: 0.12, green: 0.72, blue: 0.84, alpha: 0.62)
                mat.specular.contents = UIColor.white
                mat.lightingModel = .phong
            case .hybrid:
                mat.fillMode = .lines
                mat.diffuse.contents = UIColor(red: 0.95, green: 0.82, blue: 0.42, alpha: 0.95)
                mat.emission.contents = UIColor(red: 0.85, green: 0.66, blue: 0.25, alpha: 0.65)
                mat.lightingModel = .constant
            }
            return [mat]
        }

        // MARK: - ARSCNViewDelegate (Persistent World-Space ARMeshAnchors)

        func renderer(_ renderer: SCNSceneRenderer, nodeFor anchor: ARAnchor) -> SCNNode? {
            guard let meshAnchor = anchor as? ARMeshAnchor else { return nil }
            let node = SCNNode()
            if shouldAcceptAnchorUpdate(id: meshAnchor.identifier) {
                node.geometry = buildSCNGeometry(from: meshAnchor.geometry)
                updateCachedChunk(for: meshAnchor)
            }
            meshNodes[meshAnchor.identifier] = node
            return node
        }

        func renderer(_ renderer: SCNSceneRenderer, didUpdate node: SCNNode, for anchor: ARAnchor) {
            guard let meshAnchor = anchor as? ARMeshAnchor else { return }
            guard shouldAcceptAnchorUpdate(id: meshAnchor.identifier) else { return }
            node.geometry = buildSCNGeometry(from: meshAnchor.geometry)
            updateCachedChunk(for: meshAnchor)
        }

        func renderer(_ renderer: SCNSceneRenderer, didRemove node: SCNNode, for anchor: ARAnchor) {
            guard let meshAnchor = anchor as? ARMeshAnchor else { return }
            // Keep persisted chunks when paused/budget-locked; only remove on active cleanup
            viewModel.meshLock.lock()
            let active = viewModel.accumulatingFlag
            if active {
                viewModel.chunks.removeValue(forKey: meshAnchor.identifier)
            }
            viewModel.meshLock.unlock()
            meshNodes.removeValue(forKey: meshAnchor.identifier)
        }

        private func shouldAcceptAnchorUpdate(id: UUID) -> Bool {
            viewModel.meshLock.lock()
            defer { viewModel.meshLock.unlock() }
            if !viewModel.accumulatingFlag { return false }
            // Allow refining existing anchors, but cap total triangles to protect performance
            if viewModel.chunks[id] != nil { return true }
            let totalTris = viewModel.chunks.values.reduce(0) { $0 + $1.triangleCount }
            return totalTris < ARKitMeshViewModel.maxTrianglesBudget
        }

        private func buildSCNGeometry(from mesh: ARMeshGeometry) -> SCNGeometry {
            let vertices = mesh.vertices
            let faces = mesh.faces

            let vertexData = Data(
                bytes: vertices.buffer.contents(),
                count: vertices.stride * vertices.count
            )
            let vertexSource = SCNGeometrySource(
                data: vertexData,
                semantic: .vertex,
                vectorCount: vertices.count,
                usesFloatComponents: true,
                componentsPerVector: 3,
                bytesPerComponent: MemoryLayout<Float>.size,
                dataOffset: vertices.offset,
                dataStride: vertices.stride
            )

            let faceData = Data(
                bytes: faces.buffer.contents(),
                count: faces.bytesPerIndex * faces.count * faces.indexCountPerPrimitive
            )
            let element = SCNGeometryElement(
                data: faceData,
                primitiveType: .triangles,
                primitiveCount: faces.count,
                bytesPerIndex: faces.bytesPerIndex
            )

            let geom = SCNGeometry(sources: [vertexSource], elements: [element])
            geom.materials = makeMaterials(for: currentStyle)
            return geom
        }

        private func updateCachedChunk(for meshAnchor: ARMeshAnchor) {
            let mesh = meshAnchor.geometry
            let transform = meshAnchor.transform
            let vCount = mesh.vertices.count
            let fCount = mesh.faces.count
            let vStride = mesh.vertices.stride
            let vOffset = mesh.vertices.offset
            let vPtr = mesh.vertices.buffer.contents()
            let fPtr = mesh.faces.buffer.contents()
            let bpi = mesh.faces.bytesPerIndex

            // Snapshot current ARFrame for close-range filtering & true RGB vertex color projection
            let currentFrame = arView?.session.currentFrame
            let camera = currentFrame?.camera
            let imageBuf = currentFrame?.capturedImage
            let camPos: SIMD3<Float>? = camera.map {
                SIMD3<Float>($0.transform.columns.3.x, $0.transform.columns.3.y, $0.transform.columns.3.z)
            }
            viewModel.meshLock.lock()
            let maxRange = viewModel.maxScanRangeMeters
            viewModel.meshLock.unlock()

            // In close-range calf mode (<= 1.35m), skip far background room anchors so the model stays focused on the leg!
            if let cp = camPos, maxRange < 2.0 {
                let anchorPos = SIMD3<Float>(transform.columns.3.x, transform.columns.3.y, transform.columns.3.z)
                if simd_distance(cp, anchorPos) > maxRange + 0.65 {
                    return
                }
            }

            var packedVerts: [PackedMeshVertex] = []
            packedVerts.reserveCapacity(vCount)

            var yBase: UnsafeMutablePointer<UInt8>?
            var cbcrBase: UnsafeMutablePointer<UInt8>?
            var yW = 0, yH = 0, yBPR = 0, cW = 0, cH = 0, cBPR = 0

            if let img = imageBuf {
                CVPixelBufferLockBaseAddress(img, .readOnly)
                yBase = CVPixelBufferGetBaseAddressOfPlane(img, 0)?.assumingMemoryBound(to: UInt8.self)
                cbcrBase = CVPixelBufferGetBaseAddressOfPlane(img, 1)?.assumingMemoryBound(to: UInt8.self)
                yW = CVPixelBufferGetWidthOfPlane(img, 0)
                yH = CVPixelBufferGetHeightOfPlane(img, 0)
                yBPR = CVPixelBufferGetBytesPerRowOfPlane(img, 0)
                cW = CVPixelBufferGetWidthOfPlane(img, 1)
                cH = CVPixelBufferGetHeightOfPlane(img, 1)
                cBPR = CVPixelBufferGetBytesPerRowOfPlane(img, 1)
            }
            defer {
                if let img = imageBuf {
                    CVPixelBufferUnlockBaseAddress(img, .readOnly)
                }
            }

            let imgSize = CGSize(width: yW, height: yH)

            for i in 0..<vCount {
                let rawPtr = vPtr.advanced(by: vOffset + i * vStride).assumingMemoryBound(to: Float.self)
                let localPos = SIMD4<Float>(rawPtr[0], rawPtr[1], rawPtr[2], 1.0)
                let worldPos = transform * localPos

                var r: UInt8 = 120
                var g: UInt8 = 225
                var b: UInt8 = 235

                if let cam = camera, let yb = yBase, let cb = cbcrBase, yW > 0, yH > 0 {
                    let pt = cam.projectPoint(
                        SIMD3<Float>(worldPos.x, worldPos.y, worldPos.z),
                        orientation: .landscapeRight,
                        viewportSize: imgSize
                    )
                    let px = Int(pt.x)
                    let py = Int(pt.y)
                    if px >= 0 && px < yW && py >= 0 && py < yH {
                        let yVal = Float(yb[py * yBPR + px])
                        let cx = min(cW - 1, px >> 1)
                        let cy = min(cH - 1, py >> 1)
                        let cbVal = Float(cb[cy * cBPR + cx * 2]) - 128.0
                        let crVal = Float(cb[cy * cBPR + cx * 2 + 1]) - 128.0

                        let rf = max(0, min(255, yVal + 1.402 * crVal))
                        let gf = max(0, min(255, yVal - 0.344136 * cbVal - 0.714136 * crVal))
                        let bf = max(0, min(255, yVal + 1.772 * cbVal))
                        r = UInt8(rf)
                        g = UInt8(gf)
                        b = UInt8(bf)
                    }
                }

                packedVerts.append(
                    PackedMeshVertex(x: worldPos.x, y: worldPos.y, z: worldPos.z, r: r, g: g, b: b, a: 255)
                )
            }

            var indices: [UInt32] = []
            indices.reserveCapacity(fCount * 3)
            if bpi == 4 {
                let ptr32 = fPtr.assumingMemoryBound(to: UInt32.self)
                for i in 0..<(fCount * 3) {
                    indices.append(ptr32[i])
                }
            } else if bpi == 2 {
                let ptr16 = fPtr.assumingMemoryBound(to: UInt16.self)
                for i in 0..<(fCount * 3) {
                    indices.append(UInt32(ptr16[i]))
                }
            }

            let chunk = CachedMeshChunk(vertices: packedVerts, indices: indices, triangleCount: fCount)

            viewModel.meshLock.lock()
            viewModel.chunks[meshAnchor.identifier] = chunk
            let totalVerts = viewModel.chunks.values.reduce(0) { $0 + $1.vertices.count }
            let totalTris = viewModel.chunks.values.reduce(0) { $0 + $1.triangleCount }
            let totalAnchors = viewModel.chunks.count
            meshDirty = true
            viewModel.meshLock.unlock()

            let capped = totalTris >= ARKitMeshViewModel.maxTrianglesBudget || totalVerts >= ARKitMeshViewModel.maxVerticesBudget
            Task { @MainActor [weak self] in
                guard let self = self else { return }
                self.viewModel.vertexCount = totalVerts
                self.viewModel.triangleCount = totalTris
                self.viewModel.anchorCount = totalAnchors
                self.viewModel.budgetReached = capped
            }
        }

        // MARK: - ARSessionDelegate (Auto-Orientation Telemetry + Live Mesh Streaming to Mac)

        func session(_ session: ARSession, didUpdate frame: ARFrame) {
            let now = CACurrentMediaTime()

            // Detect device pitch/roll automatically from gravity-aligned camera transform
            if now - lastOrientationCheck > 0.45 {
                lastOrientationCheck = now
                let col1 = frame.camera.transform.columns.1 // camera up vector in gravity-aligned world space
                let orient: String
                if abs(col1.y) >= 0.65 {
                    orient = "Poziomo · Auto 3D ✓"
                } else {
                    orient = "Pionowo · Auto 3D ✓"
                }
                Task { @MainActor [weak self] in
                    self?.viewModel.orientationLabel = orient
                }
            }

            // Stream merged persistent accumulated 3D mesh to Mac (~4 Hz, non-blocking background queue)
            if meshDirty && (now - lastStreamPush) >= 0.25 {
                viewModel.meshLock.lock()
                let streamer = viewModel.activeStreamer
                let hasChunks = !viewModel.chunks.isEmpty
                if streamer != nil && hasChunks {
                    meshDirty = false
                    lastStreamPush = now
                }
                viewModel.meshLock.unlock()

                if let streamer = streamer, hasChunks {
                    workQueue.async { [weak self] in
                        guard let self = self else { return }
                        self.viewModel.meshLock.lock()
                        let values = Array(self.viewModel.chunks.values)
                        self.viewModel.meshLock.unlock()

                        var outV: [PackedMeshVertex] = []
                        var outI: [UInt32] = []
                        outV.reserveCapacity(min(ARKitMeshViewModel.maxVerticesBudget, values.reduce(0) { $0 + $1.vertices.count }))
                        outI.reserveCapacity(min(ARKitMeshViewModel.maxTrianglesBudget * 3, values.reduce(0) { $0 + $1.indices.count }))

                        for c in values {
                            let base = UInt32(outV.count)
                            if outV.count + c.vertices.count > ARKitMeshViewModel.maxVerticesBudget { break }
                            if (outI.count + c.indices.count) / 3 > ARKitMeshViewModel.maxTrianglesBudget { break }
                            outV.append(contentsOf: c.vertices)
                            for idx in c.indices { outI.append(base + idx) }
                        }
                        streamer.sendMesh(vertices: outV, indices: outI)
                    }
                }
            }
        }
    }
}

// MARK: - Full Interactive 3D Orbit Inspector for the Persisted Accumulated Model

struct AccumulatedModelInspectorSheet: View {
    @ObservedObject var viewModel: ARKitMeshViewModel
    @Environment(\.dismiss) private var dismiss
    @State private var wireframeMode = true

    var body: some View {
        NavigationStack {
            ZStack {
                Color(red: 0.02, green: 0.04, blue: 0.08).ignoresSafeArea()
                AccumulatedSCNInspectorView(viewModel: viewModel, wireframeMode: wireframeMode)
                    .ignoresSafeArea(edges: .bottom)
            }
            .navigationTitle("Zbudowany Model 3D (\(viewModel.triangleCount) △)")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button(wireframeMode ? "Powierzchnia" : "Siatka △") {
                        wireframeMode.toggle()
                    }
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Gotowe") { dismiss() }
                }
            }
        }
    }
}

private struct AccumulatedSCNInspectorView: UIViewRepresentable {
    let viewModel: ARKitMeshViewModel
    let wireframeMode: Bool

    func makeUIView(context: Context) -> SCNView {
        let scnView = SCNView()
        scnView.backgroundColor = UIColor(red: 0.02, green: 0.035, blue: 0.07, alpha: 1.0)
        scnView.allowsCameraControl = true
        scnView.autoenablesDefaultLighting = true
        scnView.scene = buildScene()
        return scnView
    }

    func updateUIView(_ uiView: SCNView, context: Context) {
        if let node = uiView.scene?.rootNode.childNode(withName: "accumulated_mesh", recursively: false),
           let mat = node.geometry?.firstMaterial {
            mat.fillMode = wireframeMode ? .lines : .fill
        }
    }

    private func buildScene() -> SCNScene {
        let scene = SCNScene()
        let merged = viewModel.snapshotMergedMesh()
        guard !merged.vertices.isEmpty, !merged.indices.isEmpty else { return scene }

        // Center mesh at origin
        var cx: Float = 0, cy: Float = 0, cz: Float = 0
        for v in merged.vertices {
            cx += v.x; cy += v.y; cz += v.z
        }
        let invN = 1.0 / Float(merged.vertices.count)
        cx *= invN; cy *= invN; cz *= invN

        var positions: [SIMD3<Float>] = []
        var colors: [SIMD3<Float>] = []
        positions.reserveCapacity(merged.vertices.count)
        colors.reserveCapacity(merged.vertices.count)

        for v in merged.vertices {
            positions.append(SIMD3<Float>(v.x - cx, v.y - cy, v.z - cz))
            colors.append(SIMD3<Float>(Float(v.r) / 255.0, Float(v.g) / 255.0, Float(v.b) / 255.0))
        }

        let posData = positions.withUnsafeBytes { Data($0) }
        let colData = colors.withUnsafeBytes { Data($0) }
        let idxData = merged.indices.withUnsafeBytes { Data($0) }

        let posSource = SCNGeometrySource(
            data: posData,
            semantic: .vertex,
            vectorCount: positions.count,
            usesFloatComponents: true,
            componentsPerVector: 3,
            bytesPerComponent: MemoryLayout<Float>.size,
            dataOffset: 0,
            dataStride: MemoryLayout<SIMD3<Float>>.stride
        )
        let colSource = SCNGeometrySource(
            data: colData,
            semantic: .color,
            vectorCount: colors.count,
            usesFloatComponents: true,
            componentsPerVector: 3,
            bytesPerComponent: MemoryLayout<Float>.size,
            dataOffset: 0,
            dataStride: MemoryLayout<SIMD3<Float>>.stride
        )
        let element = SCNGeometryElement(
            data: idxData,
            primitiveType: .triangles,
            primitiveCount: merged.indices.count / 3,
            bytesPerIndex: MemoryLayout<UInt32>.size
        )

        let geom = SCNGeometry(sources: [posSource, colSource], elements: [element])
        let mat = SCNMaterial()
        mat.isDoubleSided = true
        mat.fillMode = wireframeMode ? .lines : .fill
        mat.lightingModel = .constant
        geom.materials = [mat]

        let meshNode = SCNNode(geometry: geom)
        meshNode.name = "accumulated_mesh"
        scene.rootNode.addChildNode(meshNode)

        let cameraNode = SCNNode()
        cameraNode.camera = SCNCamera()
        cameraNode.camera?.zNear = 0.02
        cameraNode.camera?.zFar = 50.0
        cameraNode.position = SCNVector3(0, 0.35, 1.45)
        cameraNode.look(at: SCNVector3(0, 0, 0))
        scene.rootNode.addChildNode(cameraNode)

        return scene
    }
}
