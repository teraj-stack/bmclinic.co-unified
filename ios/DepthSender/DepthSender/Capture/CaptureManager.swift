import AVFoundation
import CoreImage
import UIKit

protocol CaptureManagerDelegate: AnyObject {
    func didCaptureSynchronized(
        rgb: CVPixelBuffer,
        depth: AVDepthData,
        timestamp: CMTime,
        calibration: AVCameraCalibrationData?
    )
    func didDropFrame(reason: String)
}

enum DepthCameraSensor: String, CaseIterable, Identifiable {
    case lidar = "LiDAR (Tył)"
    case truedepth = "TrueDepth (Przód)"
    var id: String { rawValue }
}

final class CaptureManager: NSObject, ObservableObject, @unchecked Sendable {

    weak var delegate: CaptureManagerDelegate?

    let session = AVCaptureSession()
    private let dataOutputQueue = DispatchQueue(
        label: "pl.bujok.depthsender.capture",
        qos: .userInitiated,
        attributes: [],
        autoreleaseFrequency: .workItem
    )

    private var videoOutput: AVCaptureVideoDataOutput!
    private var depthOutput: AVCaptureDepthDataOutput!
    private var synchronizer: AVCaptureDataOutputSynchronizer!
    private(set) var device: AVCaptureDevice?

    @Published var isRunning = false
    @Published var activeSensor: DepthCameraSensor = .lidar
    @Published var activeFormatDescription = "—"
    @Published var depthResolution = "—"

    // MARK: - Konfiguracja (Rear LiDAR + Front TrueDepth z automatycznym fallbackiem)

    func configure(preferredSensor: DepthCameraSensor = .lidar) throws {
        session.beginConfiguration()
        defer { session.commitConfiguration() }

        for existingInput in session.inputs {
            session.removeInput(existingInput)
        }
        for existingOutput in session.outputs {
            session.removeOutput(existingOutput)
        }

        session.sessionPreset = .photo

        let camera: AVCaptureDevice
        let resolvedSensor: DepthCameraSensor

        if preferredSensor == .lidar,
           let lidarCam = AVCaptureDevice.default(.builtInLiDARDepthCamera, for: .video, position: .back) {
            camera = lidarCam
            resolvedSensor = .lidar
        } else if preferredSensor == .truedepth,
                  let tdCam = AVCaptureDevice.default(.builtInTrueDepthCamera, for: .video, position: .front) {
            camera = tdCam
            resolvedSensor = .truedepth
        } else if let lidarFallback = AVCaptureDevice.default(.builtInLiDARDepthCamera, for: .video, position: .back) {
            camera = lidarFallback
            resolvedSensor = .lidar
        } else if let tdFallback = AVCaptureDevice.default(.builtInTrueDepthCamera, for: .video, position: .front) {
            camera = tdFallback
            resolvedSensor = .truedepth
        } else {
            throw DSError.noDepthCamera
        }

        self.device = camera
        self.activeSensor = resolvedSensor

        let input = try AVCaptureDeviceInput(device: camera)
        guard session.canAddInput(input) else { throw DSError.cannotAddInput }
        session.addInput(input)

        videoOutput = AVCaptureVideoDataOutput()
        videoOutput.videoSettings = [
            kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA
        ]
        videoOutput.alwaysDiscardsLateVideoFrames = false
        guard session.canAddOutput(videoOutput) else { throw DSError.cannotAddOutput }
        session.addOutput(videoOutput)

        depthOutput = AVCaptureDepthDataOutput()
        depthOutput.isFilteringEnabled = false
        depthOutput.alwaysDiscardsLateDepthData = false
        guard session.canAddOutput(depthOutput) else { throw DSError.cannotAddOutput }
        session.addOutput(depthOutput)

        let bestFormat = try selectBestFormat(device: camera)
        try camera.lockForConfiguration()
        camera.activeFormat = bestFormat.videoFormat
        camera.activeDepthDataFormat = bestFormat.depthFormat
        camera.unlockForConfiguration()

        activeFormatDescription = "\(resolvedSensor == .lidar ? "LiDAR" : "TrueDepth") · \(bestFormat.description)"
        depthResolution = "\(bestFormat.depthWidth)×\(bestFormat.depthHeight)"

        synchronizer = AVCaptureDataOutputSynchronizer(
            dataOutputs: [videoOutput, depthOutput]
        )
        synchronizer.setDelegate(self, queue: dataOutputQueue)

        print("[DS] Konfiguracja zakończona: \(bestFormat.description)")
    }

    func start() {
        dataOutputQueue.async { [weak self] in
            self?.session.startRunning()
            DispatchQueue.main.async { self?.isRunning = true }
        }
    }

    func stop() {
        dataOutputQueue.async { [weak self] in
            self?.session.stopRunning()
            DispatchQueue.main.async { self?.isRunning = false }
        }
    }

    // MARK: - Sterowanie parametrami

    var isFilteringEnabled: Bool {
        get { depthOutput?.isFilteringEnabled ?? false }
        set { depthOutput?.isFilteringEnabled = newValue }
    }

    func lockExposureAndWhiteBalance() throws {
        guard let device = device else { return }
        try device.lockForConfiguration()
        if device.isExposureModeSupported(.locked) {
            device.exposureMode = .locked
        }
        if device.isWhiteBalanceModeSupported(.locked) {
            device.whiteBalanceMode = .locked
        }
        device.unlockForConfiguration()
    }

    func unlockExposureAndWhiteBalance() throws {
        guard let device = device else { return }
        try device.lockForConfiguration()
        if device.isExposureModeSupported(.continuousAutoExposure) {
            device.exposureMode = .continuousAutoExposure
        }
        if device.isWhiteBalanceModeSupported(.continuousAutoWhiteBalance) {
            device.whiteBalanceMode = .continuousAutoWhiteBalance
        }
        device.unlockForConfiguration()
    }

    func setManualExposure(iso: Float, duration: Double) throws {
        guard let device = device else { return }
        try device.lockForConfiguration()
        let format = device.activeFormat
        let clampedISO = max(format.minISO, min(iso, format.maxISO))
        let durationRange = format.minExposureDuration...format.maxExposureDuration
        let cmDuration = CMTime(seconds: duration, preferredTimescale: 1_000_000)
        let clampedDuration = max(durationRange.lowerBound, min(cmDuration, durationRange.upperBound))
        device.setExposureModeCustom(duration: clampedDuration, iso: clampedISO)
        device.unlockForConfiguration()
    }

    func setManualWhiteBalance(temperature: Float, tint: Float = 0) throws {
        guard let device = device else { return }
        try device.lockForConfiguration()
        let temperatureAndTint = AVCaptureDevice.WhiteBalanceTemperatureAndTintValues(
            temperature: temperature, tint: tint
        )
        let gains = device.deviceWhiteBalanceGains(for: temperatureAndTint)
        let normalizedGains = normalizeGains(gains, device: device)
        device.setWhiteBalanceModeLocked(with: normalizedGains)
        device.unlockForConfiguration()
    }

    private func normalizeGains(
        _ gains: AVCaptureDevice.WhiteBalanceGains,
        device: AVCaptureDevice
    ) -> AVCaptureDevice.WhiteBalanceGains {
        let maxGain = device.maxWhiteBalanceGain
        return AVCaptureDevice.WhiteBalanceGains(
            redGain: max(1.0, min(gains.redGain, maxGain)),
            greenGain: max(1.0, min(gains.greenGain, maxGain)),
            blueGain: max(1.0, min(gains.blueGain, maxGain))
        )
    }

    var currentISO: Float { device?.iso ?? 0 }
    var currentExposureDuration: CMTime { device?.exposureDuration ?? .zero }
    var currentWhiteBalanceGains: AVCaptureDevice.WhiteBalanceGains {
        device?.deviceWhiteBalanceGains ?? AVCaptureDevice.WhiteBalanceGains(redGain: 1, greenGain: 1, blueGain: 1)
    }
    var isoRange: ClosedRange<Float> {
        guard let device = device else { return 50...1600 }
        return device.activeFormat.minISO...device.activeFormat.maxISO
    }

    private struct SelectedFormat {
        let videoFormat: AVCaptureDevice.Format
        let depthFormat: AVCaptureDevice.Format
        let depthWidth: Int32
        let depthHeight: Int32
        let rgbWidth: Int32
        let rgbHeight: Int32
        var description: String {
            "RGB \(rgbWidth)×\(rgbHeight) | Depth \(depthWidth)×\(depthHeight)"
        }
    }

    private func selectBestFormat(device: AVCaptureDevice) throws -> SelectedFormat {
        var best: SelectedFormat?

        for format in device.formats {
            let depthFormats = format.supportedDepthDataFormats
            guard !depthFormats.isEmpty else { continue }

            let validDepth = depthFormats.filter { df in
                let type = CMFormatDescriptionGetMediaSubType(df.formatDescription)
                return type == kCVPixelFormatType_DepthFloat32 ||
                       type == kCVPixelFormatType_DepthFloat16
            }

            let sorted = validDepth.sorted { a, b in
                let aDims = CMVideoFormatDescriptionGetDimensions(a.formatDescription)
                let bDims = CMVideoFormatDescriptionGetDimensions(b.formatDescription)
                if aDims.width != bDims.width { return aDims.width > bDims.width }
                let aType = CMFormatDescriptionGetMediaSubType(a.formatDescription)
                return aType == kCVPixelFormatType_DepthFloat32
            }

            guard let topDepth = sorted.first else { continue }
            let depthDims = CMVideoFormatDescriptionGetDimensions(topDepth.formatDescription)
            let rgbDims = CMVideoFormatDescriptionGetDimensions(format.formatDescription)

            let candidate = SelectedFormat(
                videoFormat: format,
                depthFormat: topDepth,
                depthWidth: depthDims.width,
                depthHeight: depthDims.height,
                rgbWidth: rgbDims.width,
                rgbHeight: rgbDims.height
            )

            if let current = best {
                if depthDims.width > current.depthWidth {
                    best = candidate
                } else if depthDims.width == current.depthWidth && rgbDims.width > current.rgbWidth {
                    best = candidate
                }
            } else {
                best = candidate
            }
        }

        guard let selected = best else { throw DSError.noDepthFormat }
        print("[DS] Format: \(selected.description)")
        return selected
    }

    enum DSError: LocalizedError {
        case noDepthCamera
        case cannotAddInput
        case cannotAddOutput
        case noDepthFormat

        var errorDescription: String? {
            switch self {
            case .noDepthCamera: return "Brak czujnika LiDAR i TrueDepth w tym urządzeniu"
            case .cannotAddInput: return "Nie można dodać wejścia"
            case .cannotAddOutput: return "Nie można dodać wyjścia"
            case .noDepthFormat: return "Brak obsługiwanego formatu głębokości"
            }
        }
    }
}

extension CaptureManager: AVCaptureDataOutputSynchronizerDelegate {
    func dataOutputSynchronizer(
        _ synchronizer: AVCaptureDataOutputSynchronizer,
        didOutput synchronizedDataCollection: AVCaptureSynchronizedDataCollection
    ) {
        guard let syncedVideo = synchronizedDataCollection.synchronizedData(
            for: videoOutput
        ) as? AVCaptureSynchronizedSampleBufferData else {
            delegate?.didDropFrame(reason: "brak video")
            return
        }

        if syncedVideo.sampleBufferWasDropped {
            delegate?.didDropFrame(reason: "video dropped: \(syncedVideo.droppedReason.rawValue)")
            return
        }

        guard let syncedDepth = synchronizedDataCollection.synchronizedData(
            for: depthOutput
        ) as? AVCaptureSynchronizedDepthData else {
            delegate?.didDropFrame(reason: "brak depth")
            return
        }

        if syncedDepth.depthDataWasDropped {
            delegate?.didDropFrame(reason: "depth dropped")
            return
        }

        let sampleBuffer = syncedVideo.sampleBuffer
        guard let pixelBuffer = CMSampleBufferGetImageBuffer(sampleBuffer) else { return }

        let timestamp = CMSampleBufferGetPresentationTimeStamp(sampleBuffer)
        let depthData = syncedDepth.depthData
        let calibration = depthData.cameraCalibrationData

        delegate?.didCaptureSynchronized(
            rgb: pixelBuffer,
            depth: depthData,
            timestamp: timestamp,
            calibration: calibration
        )
    }
}
