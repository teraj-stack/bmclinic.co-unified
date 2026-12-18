import Foundation
import Network
import CoreVideo
import simd

struct PackedMeshVertex: Sendable {
    var x: Float
    var y: Float
    var z: Float
    var r: UInt8
    var g: UInt8
    var b: UInt8
    var a: UInt8
}

final class NetworkStreamer: @unchecked Sendable {

    private var connection: NWConnection?
    private let queue = DispatchQueue(label: "pl.bujok.depthsender.stream", qos: .userInitiated)
    private let stateLock = NSLock()
    private var isReady = false
    private var isSending = false
    private var lastSentTime: CFTimeInterval = 0
    private var sentFrames: Int = 0
    var onStatusChange: (@Sendable (String, Bool) -> Void)?

    func connect(host: String, port: UInt16 = 9876) {
        let nwHost = NWEndpoint.Host(host)
        let nwPort = NWEndpoint.Port(rawValue: port)!

        let params = NWParameters.tcp
        params.allowFastOpen = false

        onStatusChange?("Łączenie z \(host):\(port)...", false)

        connection = NWConnection(host: nwHost, port: nwPort, using: params)
        connection?.stateUpdateHandler = { [weak self] state in
            guard let self = self else { return }
            switch state {
            case .ready:
                self.stateLock.lock()
                self.isReady = true
                self.isSending = false
                self.sentFrames = 0
                self.stateLock.unlock()
                print("[Stream] Połączono z \(host):\(port)")
                self.onStatusChange?("Połączono z Makiem ✓", true)
            case .waiting(let error):
                self.stateLock.lock()
                self.isReady = false
                self.stateLock.unlock()
                print("[Stream] Oczekiwanie: \(error)")
                self.onStatusChange?("Brak odpowiedzi Maca (sprawdź Wi-Fi / Zaporę)", false)
            case .failed(let error):
                self.stateLock.lock()
                self.isReady = false
                self.isSending = false
                self.stateLock.unlock()
                print("[Stream] Błąd: \(error)")
                self.onStatusChange?("Błąd TCP: \(error.localizedDescription)", false)
            case .cancelled:
                self.stateLock.lock()
                self.isReady = false
                self.isSending = false
                self.stateLock.unlock()
                self.onStatusChange?("Rozłączono", false)
            default:
                break
            }
        }
        connection?.start(queue: queue)
    }

    /// Streams raw RGB+Depth frames (~30 FPS cap with single-frame in-flight backpressure)
    func sendFrame(rgb: CVPixelBuffer, depth: CVPixelBuffer, timestamp: Double) {
        let now = CFAbsoluteTimeGetCurrent()
        stateLock.lock()
        guard isReady, !isSending, (now - lastSentTime) >= 0.032, let conn = connection else {
            stateLock.unlock()
            return
        }
        isSending = true
        lastSentTime = now
        stateLock.unlock()

        CVPixelBufferLockBaseAddress(rgb, .readOnly)
        CVPixelBufferLockBaseAddress(depth, .readOnly)
        defer {
            CVPixelBufferUnlockBaseAddress(rgb, .readOnly)
            CVPixelBufferUnlockBaseAddress(depth, .readOnly)
        }

        guard let rgbBase = CVPixelBufferGetBaseAddress(rgb),
              let depthBase = CVPixelBufferGetBaseAddress(depth) else {
            stateLock.lock()
            isSending = false
            stateLock.unlock()
            return
        }

        let srcRgbW = CVPixelBufferGetWidth(rgb)
        let srcRgbH = CVPixelBufferGetHeight(rgb)
        let srcRgbStride = CVPixelBufferGetBytesPerRow(rgb)
        let depthW = CVPixelBufferGetWidth(depth)
        let depthH = CVPixelBufferGetHeight(depth)
        let depthStride = CVPixelBufferGetBytesPerRow(depth)

        let outRgbW = min(srcRgbW, 160)
        let outRgbH = min(srcRgbH, 120)
        let tightRgbSize = outRgbW * outRgbH * 4
        let tightDepthSize = depthW * depthH * 4

        var header = Data(capacity: 28)
        header.append(contentsOf: [0xDE, 0xAD, 0xFA, 0xCE])
        withUnsafeBytes(of: timestamp) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt16(outRgbW)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt16(outRgbH)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt32(tightRgbSize)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt16(depthW)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt16(depthH)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt32(tightDepthSize)) { header.append(contentsOf: $0) }

        var packet = Data(capacity: 28 + tightRgbSize + tightDepthSize)
        packet.append(header)

        var scaledRgb = [UInt8](repeating: 0, count: tightRgbSize)
        let srcPtr = rgbBase.assumingMemoryBound(to: UInt8.self)
        let sx = Float(srcRgbW) / Float(outRgbW)
        let sy = Float(srcRgbH) / Float(outRgbH)
        for y in 0..<outRgbH {
            let srcY = min(srcRgbH - 1, Int(Float(y) * sy))
            let srcRow = srcY * srcRgbStride
            let dstRow = y * outRgbW * 4
            for x in 0..<outRgbW {
                let srcX = min(srcRgbW - 1, Int(Float(x) * sx))
                let sOff = srcRow + srcX * 4
                let dOff = dstRow + x * 4
                scaledRgb[dOff + 0] = srcPtr[sOff + 0]
                scaledRgb[dOff + 1] = srcPtr[sOff + 1]
                scaledRgb[dOff + 2] = srcPtr[sOff + 2]
                scaledRgb[dOff + 3] = 255
            }
        }
        packet.append(contentsOf: scaledRgb)

        if depthStride == depthW * 4 {
            packet.append(depthBase.assumingMemoryBound(to: UInt8.self), count: tightDepthSize)
        } else {
            for y in 0..<depthH {
                packet.append(depthBase.advanced(by: y * depthStride).assumingMemoryBound(to: UInt8.self), count: depthW * 4)
            }
        }

        conn.send(content: packet, completion: .contentProcessed { [weak self] error in
            guard let self = self else { return }
            self.stateLock.lock()
            self.isSending = false
            if error == nil {
                self.sentFrames += 1
                let count = self.sentFrames
                self.stateLock.unlock()
                if count == 1 || count % 15 == 0 {
                    self.onStatusChange?("LIVE → Mac (\(count) kl.)", true)
                }
            } else {
                self.stateLock.unlock()
                print("[Stream] Send error: \(error!.localizedDescription)")
                self.onStatusChange?("Błąd wysyłki TCP", false)
            }
        })
    }

    /// Streams persistent accumulated ARKit 3D triangular mesh ("MESH" magic) to Mac WebGL2 viewer
    func sendMesh(vertices: [PackedMeshVertex], indices: [UInt32]) {
        let now = CFAbsoluteTimeGetCurrent()
        stateLock.lock()
        guard isReady, !isSending, (now - lastSentTime) >= 0.22, let conn = connection else {
            stateLock.unlock()
            return
        }
        guard !vertices.isEmpty, !indices.isEmpty else {
            stateLock.unlock()
            return
        }
        isSending = true
        lastSentTime = now
        stateLock.unlock()

        let vCount = UInt32(vertices.count)
        let iCount = UInt32(indices.count)
        let totalBytes = 12 + vertices.count * 16 + indices.count * 4
        var packet = Data(capacity: totalBytes)

        // Header: "MESH" + vertexCount(u32) + indexCount(u32)
        packet.append(contentsOf: [0x4D, 0x45, 0x53, 0x48])
        withUnsafeBytes(of: vCount.littleEndian) { packet.append(contentsOf: $0) }
        withUnsafeBytes(of: iCount.littleEndian) { packet.append(contentsOf: $0) }

        vertices.withUnsafeBytes { raw in
            if let base = raw.baseAddress {
                packet.append(base.assumingMemoryBound(to: UInt8.self), count: vertices.count * 16)
            }
        }
        indices.withUnsafeBytes { raw in
            if let base = raw.baseAddress {
                packet.append(base.assumingMemoryBound(to: UInt8.self), count: indices.count * 4)
            }
        }

        let triCount = indices.count / 3
        conn.send(content: packet, completion: .contentProcessed { [weak self] error in
            guard let self = self else { return }
            self.stateLock.lock()
            self.isSending = false
            if error == nil {
                self.sentFrames += 1
                self.stateLock.unlock()
                self.onStatusChange?("MESH LIVE → Mac (\(triCount) △)", true)
            } else {
                self.stateLock.unlock()
                self.onStatusChange?("Błąd wysyłki MESH", false)
            }
        })
    }

    func disconnect() {
        connection?.cancel()
        connection = nil
        stateLock.lock()
        isReady = false
        isSending = false
        stateLock.unlock()
        print("[Stream] Rozłączono")
    }
}
