import UIKit
import CoreVideo
import Accelerate

final class DepthVisualizer: Sendable {

    /// Konwertuje mapę głębokości Float32 (w metrach) na kolorowy UIImage (turbo colormap)
    func visualize(_ depthMap: CVPixelBuffer) -> UIImage? {
        CVPixelBufferLockBaseAddress(depthMap, .readOnly)
        defer { CVPixelBufferUnlockBaseAddress(depthMap, .readOnly) }

        let width = CVPixelBufferGetWidth(depthMap)
        let height = CVPixelBufferGetHeight(depthMap)
        let bytesPerRow = CVPixelBufferGetBytesPerRow(depthMap)
        guard let baseAddress = CVPixelBufferGetBaseAddress(depthMap) else { return nil }

        let floatsPerRow = bytesPerRow / MemoryLayout<Float>.stride
        let floatBuffer = baseAddress.assumingMemoryBound(to: Float.self)

        var minVal: Float = .greatestFiniteMagnitude
        var maxVal: Float = 0
        for y in 0..<height {
            let row = y * floatsPerRow
            for x in 0..<width {
                let v = floatBuffer[row + x]
                if v.isFinite && v > 0.1 && v < 0.85 {
                    minVal = min(minVal, v)
                    maxVal = max(maxVal, v)
                }
            }
        }

        guard maxVal > minVal else { return nil }
        let range = maxVal - minVal

        var pixels = [UInt8](repeating: 0, count: width * height * 4)
        for y in 0..<height {
            let row = y * floatsPerRow
            for x in 0..<width {
                let v = floatBuffer[row + x]
                let normalized: Float
                if v.isFinite && v > 0 {
                    normalized = ((v - minVal) / range).clamped(to: 0...1)
                } else {
                    normalized = 0
                }
                let (r, g, b) = turboColormap(normalized)
                let outIdx = (y * width + x) * 4
                pixels[outIdx + 0] = r
                pixels[outIdx + 1] = g
                pixels[outIdx + 2] = b
                pixels[outIdx + 3] = 255
            }
        }

        let data = Data(pixels)
        guard let provider = CGDataProvider(data: data as CFData),
              let cgImage = CGImage(
                width: width,
                height: height,
                bitsPerComponent: 8,
                bitsPerPixel: 32,
                bytesPerRow: width * 4,
                space: CGColorSpaceCreateDeviceRGB(),
                bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.premultipliedLast.rawValue),
                provider: provider,
                decode: nil,
                shouldInterpolate: false,
                intent: .defaultIntent
              ) else { return nil }

        return UIImage(cgImage: cgImage)
    }

    private func turboColormap(_ t: Float) -> (UInt8, UInt8, UInt8) {
        let r: Float
        let g: Float
        let b: Float

        if t < 0.25 {
            let s = t / 0.25
            r = 0; g = s; b = 1
        } else if t < 0.5 {
            let s = (t - 0.25) / 0.25
            r = 0; g = 1; b = 1 - s
        } else if t < 0.75 {
            let s = (t - 0.5) / 0.25
            r = s; g = 1; b = 0
        } else {
            let s = (t - 0.75) / 0.25
            r = 1; g = 1 - s; b = 0
        }

        return (UInt8(r * 255), UInt8(g * 255), UInt8(b * 255))
    }
}

extension Float {
    func clamped(to range: ClosedRange<Float>) -> Float {
        max(range.lowerBound, min(self, range.upperBound))
    }
}
