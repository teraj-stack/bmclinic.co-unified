import AVFoundation

/// Narzędzie diagnostyczne: wypisuje WSZYSTKIE dostępne formaty TrueDepth
func discoverAllFormats() {
    guard let device = AVCaptureDevice.default(
        .builtInTrueDepthCamera, for: .video, position: .front
    ) else {
        print("[Discovery] Brak TrueDepth!")
        return
    }

    print("\n========== DOSTĘPNE FORMATY TrueDepth ==========")
    print("Urządzenie: \(device.localizedName)")
    print("Model: \(device.modelID)\n")

    for (index, format) in device.formats.enumerated() {
        let desc = format.formatDescription
        let dims = CMVideoFormatDescriptionGetDimensions(desc)
        let mediaType = CMFormatDescriptionGetMediaSubType(desc)
        let fpsRanges = format.videoSupportedFrameRateRanges
        let maxFPS = fpsRanges.map { $0.maxFrameRate }.max() ?? 0

        let depthFormats = format.supportedDepthDataFormats
        guard !depthFormats.isEmpty else { continue }

        print("Format #\(index): RGB \(dims.width)×\(dims.height) @ \(Int(maxFPS))fps [\(fourCC(mediaType))]")

        for (di, df) in depthFormats.enumerated() {
            let dDesc = df.formatDescription
            let dDims = CMVideoFormatDescriptionGetDimensions(dDesc)
            let dType = CMFormatDescriptionGetMediaSubType(dDesc)
            let typeName: String
            switch dType {
            case kCVPixelFormatType_DepthFloat16: typeName = "Float16"
            case kCVPixelFormatType_DepthFloat32: typeName = "Float32"
            case kCVPixelFormatType_DisparityFloat16: typeName = "Disparity16"
            case kCVPixelFormatType_DisparityFloat32: typeName = "Disparity32"
            default: typeName = fourCC(dType)
            }
            print("  └ Depth #\(di): \(dDims.width)×\(dDims.height) [\(typeName)]")
        }
    }

    print("\n========== KONIEC ==========\n")
    print("Aktywny format: \(CMVideoFormatDescriptionGetDimensions(device.activeFormat.formatDescription))")
    if let adf = device.activeDepthDataFormat {
        print("Aktywna głębia: \(CMVideoFormatDescriptionGetDimensions(adf.formatDescription))")
    }
}

private func fourCC(_ code: FourCharCode) -> String {
    let chars: [Character] = [
        Character(UnicodeScalar((code >> 24) & 0xFF)!),
        Character(UnicodeScalar((code >> 16) & 0xFF)!),
        Character(UnicodeScalar((code >> 8) & 0xFF)!),
        Character(UnicodeScalar(code & 0xFF)!)
    ]
    return String(chars)
}
