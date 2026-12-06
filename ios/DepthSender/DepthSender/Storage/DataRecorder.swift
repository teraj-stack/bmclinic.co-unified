import Foundation
import AVFoundation
import CoreVideo

final class DataRecorder: @unchecked Sendable {

    let sessionDir: URL
    private var frameIndex: Int = 0
    private var timestamps: [(Int, Double)] = []
    private var calibrationSaved = false
    private var rgbWidth: Int = 0
    private var rgbHeight: Int = 0
    private var depthWidth: Int = 0
    private var depthHeight: Int = 0
    private let writeQueue = DispatchQueue(label: "pl.bujok.depthsender.write", qos: .utility)

    init(prefix: String = "") throws {
        let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        let formatter = DateFormatter()
        formatter.dateFormat = "yyyy-MM-dd_HH-mm-ss"
        let sessionName = prefix + formatter.string(from: Date())
        sessionDir = docs.appendingPathComponent("DepthSessions/\(sessionName)")

        try FileManager.default.createDirectory(
            at: sessionDir.appendingPathComponent("rgb"),
            withIntermediateDirectories: true
        )
        try FileManager.default.createDirectory(
            at: sessionDir.appendingPathComponent("depth"),
            withIntermediateDirectories: true
        )

        print("[DS] Sesja: \(sessionDir.lastPathComponent)")
    }

    func recordFrame(
        rgb: CVPixelBuffer,
        depthMap: CVPixelBuffer,
        timestamp: CMTime,
        calibration: AVCameraCalibrationData?
    ) {
        let idx = frameIndex
        frameIndex += 1
        timestamps.append((idx, timestamp.seconds))

        if rgbWidth == 0 {
            rgbWidth = CVPixelBufferGetWidth(rgb)
            rgbHeight = CVPixelBufferGetHeight(rgb)
            depthWidth = CVPixelBufferGetWidth(depthMap)
            depthHeight = CVPixelBufferGetHeight(depthMap)
        }

        if !calibrationSaved, let cal = calibration {
            saveCalibration(cal)
            calibrationSaved = true
        }

        let rgbURL = sessionDir.appendingPathComponent("rgb/\(String(format: "%06d", idx)).raw")
        let depthURL = sessionDir.appendingPathComponent("depth/\(String(format: "%06d", idx)).raw")

        let rgbData = extractTightRows(from: rgb, bytesPerPixel: 4)
        let depthData = extractTightRows(from: depthMap, bytesPerPixel: 4)

        writeQueue.async {
            try? rgbData?.write(to: rgbURL)
            try? depthData?.write(to: depthURL)
        }
    }

    func finalize() {
        let totalFrames = frameIndex
        let tsCopy = timestamps
        let rw = rgbWidth, rh = rgbHeight, dw = depthWidth, dh = depthHeight
        let dir = sessionDir

        writeQueue.async {
            let csv = "frame,timestamp_s\n" + tsCopy.map { "\($0.0),\($0.1)" }.joined(separator: "\n")
            try? csv.write(
                to: dir.appendingPathComponent("timestamps.csv"),
                atomically: true,
                encoding: .utf8
            )

            let meta: [String: Any] = [
                "device": "iPhone",
                "sensor": "TrueDepth",
                "total_frames": totalFrames,
                "rgb_width": rw,
                "rgb_height": rh,
                "depth_width": dw,
                "depth_height": dh,
                "depth_format": "Float32",
                "depth_unit": "meters",
                "rgb_format": "BGRA_uint8",
                "created": ISO8601DateFormatter().string(from: Date())
            ]
            if let data = try? JSONSerialization.data(withJSONObject: meta, options: .prettyPrinted) {
                try? data.write(to: dir.appendingPathComponent("session.json"))
            }

            print("[DS] Sesja zakończona: \(totalFrames) klatek")
        }
    }

    /// Kopiuje wiersze bez nadmiarowego wyrównania (stride padding), gwarantując dokładny rozmiar W * H * BPP
    private func extractTightRows(from buffer: CVPixelBuffer, bytesPerPixel: Int) -> Data? {
        CVPixelBufferLockBaseAddress(buffer, .readOnly)
        defer { CVPixelBufferUnlockBaseAddress(buffer, .readOnly) }
        guard let base = CVPixelBufferGetBaseAddress(buffer) else { return nil }

        let width = CVPixelBufferGetWidth(buffer)
        let height = CVPixelBufferGetHeight(buffer)
        let stride = CVPixelBufferGetBytesPerRow(buffer)
        let tightRowBytes = width * bytesPerPixel

        if stride == tightRowBytes {
            return Data(bytes: base, count: tightRowBytes * height)
        }

        var out = Data(capacity: tightRowBytes * height)
        for y in 0..<height {
            let rowPtr = base.advanced(by: y * stride)
            out.append(rowPtr.assumingMemoryBound(to: UInt8.self), count: tightRowBytes)
        }
        return out
    }

    private func saveCalibration(_ cal: AVCameraCalibrationData) {
        let intrinsic = cal.intrinsicMatrix
        let dict: [String: Any] = [
            "intrinsic_matrix": [
                [intrinsic.columns.0.x, intrinsic.columns.0.y, intrinsic.columns.0.z],
                [intrinsic.columns.1.x, intrinsic.columns.1.y, intrinsic.columns.1.z],
                [intrinsic.columns.2.x, intrinsic.columns.2.y, intrinsic.columns.2.z]
            ],
            "reference_dimensions": [
                cal.intrinsicMatrixReferenceDimensions.width,
                cal.intrinsicMatrixReferenceDimensions.height
            ],
            "pixel_size": cal.pixelSize,
            "lens_distortion_center": [
                cal.lensDistortionCenter.x,
                cal.lensDistortionCenter.y
            ]
        ]
        let dir = sessionDir
        writeQueue.async {
            if let data = try? JSONSerialization.data(withJSONObject: dict, options: .prettyPrinted) {
                try? data.write(to: dir.appendingPathComponent("calibration.json"))
            }
        }
    }
}
