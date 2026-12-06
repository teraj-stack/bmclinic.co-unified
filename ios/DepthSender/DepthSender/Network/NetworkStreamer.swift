import Foundation
import Network
import CoreVideo

final class NetworkStreamer: @unchecked Sendable {

    private var connection: NWConnection?
    private let queue = DispatchQueue(label: "pl.bujok.depthsender.stream", qos: .userInitiated)
    private var isReady = false

    func connect(host: String, port: UInt16 = 9876) {
        let nwHost = NWEndpoint.Host(host)
        let nwPort = NWEndpoint.Port(rawValue: port)!

        let params = NWParameters.tcp
        params.allowFastOpen = true

        connection = NWConnection(host: nwHost, port: nwPort, using: params)
        connection?.stateUpdateHandler = { [weak self] state in
            switch state {
            case .ready:
                self?.isReady = true
                print("[Stream] Połączono z \(host):\(port)")
            case .failed(let error):
                self?.isReady = false
                print("[Stream] Błąd: \(error)")
            case .cancelled:
                self?.isReady = false
            default:
                break
            }
        }
        connection?.start(queue: queue)
    }

    func sendFrame(rgb: CVPixelBuffer, depth: CVPixelBuffer, timestamp: Double) {
        guard isReady, let conn = connection else { return }

        CVPixelBufferLockBaseAddress(rgb, .readOnly)
        CVPixelBufferLockBaseAddress(depth, .readOnly)
        defer {
            CVPixelBufferUnlockBaseAddress(rgb, .readOnly)
            CVPixelBufferUnlockBaseAddress(depth, .readOnly)
        }

        guard let rgbBase = CVPixelBufferGetBaseAddress(rgb),
              let depthBase = CVPixelBufferGetBaseAddress(depth) else { return }

        let rgbW = CVPixelBufferGetWidth(rgb)
        let rgbH = CVPixelBufferGetHeight(rgb)
        let rgbStride = CVPixelBufferGetBytesPerRow(rgb)
        let depthW = CVPixelBufferGetWidth(depth)
        let depthH = CVPixelBufferGetHeight(depth)
        let depthStride = CVPixelBufferGetBytesPerRow(depth)

        let tightRgbSize = rgbW * rgbH * 4
        let tightDepthSize = depthW * depthH * 4

        var header = Data(capacity: 28)
        header.append(contentsOf: [0xDE, 0xAD, 0xFA, 0xCE])
        withUnsafeBytes(of: timestamp) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt16(rgbW)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt16(rgbH)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt32(tightRgbSize)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt16(depthW)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt16(depthH)) { header.append(contentsOf: $0) }
        withUnsafeBytes(of: UInt32(tightDepthSize)) { header.append(contentsOf: $0) }

        var packet = Data(capacity: 28 + tightRgbSize + tightDepthSize)
        packet.append(header)

        if rgbStride == rgbW * 4 {
            packet.append(rgbBase.assumingMemoryBound(to: UInt8.self), count: tightRgbSize)
        } else {
            for y in 0..<rgbH {
                packet.append(rgbBase.advanced(by: y * rgbStride).assumingMemoryBound(to: UInt8.self), count: rgbW * 4)
            }
        }

        if depthStride == depthW * 4 {
            packet.append(depthBase.assumingMemoryBound(to: UInt8.self), count: tightDepthSize)
        } else {
            for y in 0..<depthH {
                packet.append(depthBase.advanced(by: y * depthStride).assumingMemoryBound(to: UInt8.self), count: depthW * 4)
            }
        }

        conn.send(content: packet, completion: .contentProcessed { error in
            if let error = error {
                print("[Stream] Send error: \(error.localizedDescription)")
            }
        })
    }

    func disconnect() {
        connection?.cancel()
        connection = nil
        isReady = false
        print("[Stream] Rozłączono")
    }
}
