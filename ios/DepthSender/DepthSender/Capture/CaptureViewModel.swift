import SwiftUI
import AVFoundation
import CoreImage

@MainActor
final class CaptureViewModel: ObservableObject {

    let captureManager = CaptureManager()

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
    @Published var hostIP: String = UserDefaults.standard.string(forKey: "ds_host_ip") ?? "172.20.10.2" {
        didSet {
            UserDefaults.standard.set(hostIP, forKey: "ds_host_ip")
        }
    }
    @Published var lastStatusMessage: String?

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

    private var fpsCounter = FPSCounter()
    private let depthVisualizer = DepthVisualizer()

    func startCapture() {
        do {
            try captureManager.configure(preferredSensor: selectedSensor)
            selectedSensor = captureManager.activeSensor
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
        captureManager.stop()
        do {
            try captureManager.configure(preferredSensor: sensor)
            selectedSensor = captureManager.activeSensor
            captureManager.delegate = self
            captureManager.start()
            formatInfo = captureManager.activeFormatDescription
            lastStatusMessage = captureManager.activeSensor.rawValue
        } catch {
            lastStatusMessage = error.localizedDescription
        }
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
            lastStatusMessage = nil
        } else {
            let str = NetworkStreamer()
            let cleanHost = hostIP.trimmingCharacters(in: .whitespacesAndNewlines)
            let resolvedHost = cleanHost.isEmpty ? "172.20.10.2" : cleanHost
            str.connect(host: resolvedHost, port: 9876)
            stateLock.lock()
            activeStreamer = str
            stateLock.unlock()
            isStreaming = true
            lastStatusMessage = "TCP → \(resolvedHost):9876"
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
        let shouldRenderPreview = (previewCounter % 5 == 0)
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

        let previewImg: UIImage? = shouldRenderPreview ? depthVisualizer.visualize(depthMap) : nil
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
