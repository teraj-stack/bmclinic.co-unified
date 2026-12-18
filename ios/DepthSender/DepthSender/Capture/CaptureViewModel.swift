import SwiftUI
import AVFoundation
import CoreImage

@MainActor
final class CaptureViewModel: ObservableObject {

    let captureManager = CaptureManager()
    let pointCloudStore = PointCloudStore()

    // UI State
    @Published var formatInfo = "—"
    @Published var fps: Int = 0
    @Published var frameCount: Int = 0
    @Published var currentISO: Float = 0
    @Published var exposureString = "—"
    @Published var whiteBalanceTemp: Float = 5500
    @Published var depthPreviewImage: UIImage?
    @Published var selectedSensor: DepthCameraSensor = .lidar
    @Published var isRecording = false
    @Published var isStreaming = false
    @Published var isStreamConnected = false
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
    @Published var lastStatusMessage: String?

    // Real-time 3D LiDAR Point Cloud visualization controls
    @Published var displayMode: PointCloudDisplayMode = .arOverlay
    @Published var colorMode: PointCloudColorMode = .lidarNeon
    @Published var density: PointCloudDensity = .max3x {
        didSet {
            stateLock.lock()
            currentDensity = density
            stateLock.unlock()
        }
    }
    @Published var pointSize: Float = 2.6
    @Published var cameraDimOpacity: Double = 0.56
    @Published var isCloudFrozen: Bool = false {
        didSet {
            pointCloudStore.setFrozen(isCloudFrozen)
        }
    }
    @Published var pointCount: Int = 0
    @Published var centerDepthMeters: Float?
    @Published var minDepthMeters: Float = 0
    @Published var maxDepthMeters: Float = 0
    @Published var resetCameraTrigger: Int = 0

    @Published var depthFilteringEnabled = false {
        didSet { captureManager.isFilteringEnabled = depthFilteringEnabled }
    }
    @Published var lockExposure = false {
        didSet {
            if lockExposure {
                try? captureManager.lockExposureAndWhiteBalance()
            } else {
                try? captureManager.unlockExposureAndWhiteBalance()
            }
        }
    }

    // Thread-safe capture pipeline state accessed from capture queue
    private let stateLock = NSLock()
    nonisolated(unsafe) private var activeRecorder: DataRecorder?
    nonisolated(unsafe) private var activeStreamer: NetworkStreamer?
    nonisolated(unsafe) private var snapshotPending = false
    nonisolated(unsafe) private var previewCounter: Int = 0
    nonisolated(unsafe) private var currentIsFrontMirrored: Bool = false
    nonisolated(unsafe) private var currentDisplayModeRaw: Int = 0 // 0=ar, 1=3d, 2=camera
    nonisolated(unsafe) private var currentDensity: PointCloudDensity = .max3x

    private var fpsCounter = FPSCounter()
    private let depthVisualizer = DepthVisualizer()
    private let depthStatsAnalyzer = DepthStatsAnalyzer()

    func startCapture() {
        do {
            try captureManager.configure(preferredSensor: selectedSensor)
            selectedSensor = captureManager.activeSensor
            stateLock.lock()
            currentIsFrontMirrored = (selectedSensor == .truedepth)
            stateLock.unlock()
            captureManager.delegate = self
            captureManager.start()
            formatInfo = captureManager.activeFormatDescription
        } catch {
            lastStatusMessage = error.localizedDescription
            print("[DS] Błąd: \(error.localizedDescription)")
        }
    }

    func switchSensor(to sensor: DepthCameraSensor) {
        selectedSensor = sensor
        isCloudFrozen = false
        captureManager.stop()
        do {
            try captureManager.configure(preferredSensor: sensor)
            selectedSensor = captureManager.activeSensor
            stateLock.lock()
            currentIsFrontMirrored = (selectedSensor == .truedepth)
            stateLock.unlock()
            captureManager.delegate = self
            captureManager.start()
            formatInfo = captureManager.activeFormatDescription
            lastStatusMessage = captureManager.activeSensor.rawValue
        } catch {
            lastStatusMessage = error.localizedDescription
        }
    }

    func setDisplayMode(_ mode: PointCloudDisplayMode) {
        displayMode = mode
        stateLock.lock()
        currentDisplayModeRaw = (mode == .camera) ? 2 : (mode == .cloud3D ? 1 : 0)
        stateLock.unlock()
    }

    func reset3DCamera() {
        resetCameraTrigger &+= 1
    }

    func stopCapture() {
        captureManager.stop()
    }

    func toggleRecording() {
        if isRecording {
            stateLock.lock()
            let rec = activeRecorder
            activeRecorder = nil
            stateLock.unlock()
            rec?.finalize()
            isRecording = false
            lastStatusMessage = "Zapisano \(frameCount) kl."
            print("[DS] Nagrywanie zakończone. Klatki: \(frameCount)")
        } else {
            do {
                let rec = try DataRecorder()
                stateLock.lock()
                activeRecorder = rec
                stateLock.unlock()
                frameCount = 0
                isRecording = true
                lastStatusMessage = "REC"
                print("[DS] Nagrywanie rozpoczęte")
            } catch {
                lastStatusMessage = "Błąd zapisu"
                print("[DS] Błąd tworzenia rekordera: \(error)")
            }
        }
    }

    func toggleStreaming() {
        if isStreaming {
            stateLock.lock()
            let str = activeStreamer
            activeStreamer = nil
            stateLock.unlock()
            str?.disconnect()
            isStreaming = false
            isStreamConnected = false
            lastStatusMessage = nil
        } else {
            let str = NetworkStreamer()
            let cleanHost = hostIP.trimmingCharacters(in: .whitespacesAndNewlines)
            let resolvedHost = cleanHost.isEmpty ? "192.168.43.164" : cleanHost
            str.onStatusChange = { [weak self] msg, connected in
                Task { @MainActor [weak self] in
                    guard let self = self else { return }
                    self.lastStatusMessage = msg
                    self.isStreamConnected = connected
                }
            }
            str.connect(host: resolvedHost, port: 9876)
            stateLock.lock()
            activeStreamer = str
            stateLock.unlock()
            isStreaming = true
            isStreamConnected = false
        }
    }

    func captureSnapshot() {
        stateLock.lock()
        snapshotPending = true
        stateLock.unlock()
        lastStatusMessage = "Snapshot..."
    }
}

extension CaptureViewModel: CaptureManagerDelegate {

    nonisolated func didCaptureSynchronized(
        rgb: CVPixelBuffer,
        depth: AVDepthData,
        timestamp: CMTime,
        calibration: AVCameraCalibrationData?
    ) {
        let depthF32 = depth.converting(toDepthDataType: kCVPixelFormatType_DepthFloat32)
        let depthMap = depthF32.depthDataMap

        stateLock.lock()
        let rec = activeRecorder
        let str = activeStreamer
        let takeSnap = snapshotPending
        if takeSnap { snapshotPending = false }
        previewCounter &+= 1
        let isFront = currentIsFrontMirrored
        let modeRaw = currentDisplayModeRaw
        let densityNow = currentDensity
        let shouldRenderHeatmap = (modeRaw == 2) && (previewCounter % 4 == 0)
        let shouldPushUIStats = (previewCounter % 3 == 0)
        stateLock.unlock()

        var didRecord = false
        if let rec = rec {
            rec.recordFrame(rgb: rgb, depthMap: depthMap, timestamp: timestamp, calibration: calibration)
            didRecord = true
        }

        if takeSnap, let snapRec = try? DataRecorder(prefix: "Snapshot_") {
            snapRec.recordFrame(rgb: rgb, depthMap: depthMap, timestamp: timestamp, calibration: calibration)
            snapRec.finalize()
        }

        str?.sendFrame(rgb: rgb, depth: depthMap, timestamp: timestamp.seconds)

        // Zero-copy Metal GPU supersampling (up to ~690,000 live 3D points @ 60 FPS!)
        var metrics: PointCloudFrameMetrics?
        if modeRaw != 2 {
            let analyzed = depthStatsAnalyzer.analyze(
                rgb: rgb,
                depth: depthMap,
                calibration: calibration,
                isFrontMirrored: isFront,
                density: densityNow
            )
            pointCloudStore.update(packet: analyzed.packet)
            if shouldPushUIStats {
                metrics = analyzed.metrics
            }
        }

        let previewImg: UIImage? = shouldRenderHeatmap ? depthVisualizer.visualize(depthMap) : nil
        let iso = captureManager.currentISO
        let expSeconds = captureManager.currentExposureDuration.seconds

        Task { @MainActor [weak self] in
            guard let self = self else { return }
            if didRecord { self.frameCount += 1 }
            if takeSnap { self.lastStatusMessage = "Zapisano Snapshot ✓" }

            self.fpsCounter.tick()
            self.fps = self.fpsCounter.currentFPS
            self.currentISO = iso
            if expSeconds > 0 {
                self.exposureString = "1/\(max(1, Int(1.0 / expSeconds)))"
            }
            if let m = metrics {
                self.pointCount = m.pointCount
                self.centerDepthMeters = m.centerDepthMeters
                self.minDepthMeters = m.minDepthMeters
                self.maxDepthMeters = m.maxDepthMeters
            }
            if let img = previewImg {
                self.depthPreviewImage = img
            }
        }
    }

    nonisolated func didDropFrame(reason: String) {
        print("[DS] Dropped: \(reason)")
    }
}

final class FPSCounter {
    private var timestamps: [CFTimeInterval] = []
    var currentFPS: Int = 0

    func tick() {
        let now = CACurrentMediaTime()
        timestamps.append(now)
        timestamps.removeAll { now - $0 > 1.0 }
        currentFPS = timestamps.count
    }
}
