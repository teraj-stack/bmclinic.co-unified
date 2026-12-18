import SwiftUI

enum DepthAppEngine: String, CaseIterable, Identifiable {
    case arkitMesh = "Skan 3D (Akumulacja)"
    case rawSensor = "Czujnik Raw"
    var id: String { rawValue }
}

struct MainView: View {
    @State private var activeEngine: DepthAppEngine = .arkitMesh
    @StateObject private var arMeshVM = ARKitMeshViewModel()
    @StateObject private var viewModel = CaptureViewModel()
    @State private var showExporter = false
    @State private var showTechOptions = false

    var body: some View {
        ZStack(alignment: .top) {
            Color(red: 0.02, green: 0.04, blue: 0.08).ignoresSafeArea()

            if activeEngine == .arkitMesh {
                ARKitMeshScannerContainer(
                    viewModel: arMeshVM,
                    onOpenSessions: { showExporter = true }
                )
            } else {
                rawSensorBody
                    .onAppear { viewModel.startCapture() }
                    .onDisappear { viewModel.stopCapture() }
            }

            // Górny przełącznik silnika: Skan 3D (Akumulacja ARKit) ↔ Czujnik Raw (TrueDepth / LiDAR)
            Picker("Silnik", selection: $activeEngine) {
                ForEach(DepthAppEngine.allCases) { eng in
                    Text(eng.rawValue).tag(eng)
                }
            }
            .pickerStyle(.segmented)
            .padding(.horizontal, 14)
            .padding(.top, 50)
        }
        .sheet(isPresented: $showExporter) {
            SessionExporterView()
        }
    }

    private var rawSensorBody: some View {
        VStack(spacing: 0) {
            ZStack {
                PreviewView(session: viewModel.captureManager.session)
                    .opacity(
                        viewModel.displayMode == .cloud3D ? 0.0 :
                        (viewModel.displayMode == .arOverlay ? (1.0 - viewModel.cameraDimOpacity) : 1.0)
                    )
                    .ignoresSafeArea(edges: .top)

                if viewModel.displayMode != .camera {
                    PointCloudMetalView(
                        store: viewModel.pointCloudStore,
                        displayMode: viewModel.displayMode,
                        colorMode: viewModel.colorMode,
                        density: viewModel.density,
                        pointSize: viewModel.pointSize,
                        resetTrigger: viewModel.resetCameraTrigger
                    )
                    .ignoresSafeArea(edges: .top)
                }

                if viewModel.displayMode == .arOverlay {
                    LaserReticleOverlay(centerDepthMeters: viewModel.centerDepthMeters)
                        .allowsHitTesting(false)
                }

                VStack(spacing: 8) {
                    HStack(spacing: 8) {
                        StatusBadge(
                            text: viewModel.displayMode == .camera
                                ? viewModel.selectedSensor.rawValue
                                : "✦ \(formatPointCount(viewModel.pointCount)) pkt",
                            color: .cyan
                        )

                        if let d = viewModel.centerDepthMeters {
                            StatusBadge(
                                text: String(format: "◎ %.1f cm", d * 100.0),
                                color: .mint
                            )
                        }

                        Spacer()

                        StatusBadge(text: "\(viewModel.fps) FPS", color: .orange)
                    }
                    .padding(.horizontal, 14)
                    .padding(.top, 96)

                    if let statusMsg = viewModel.lastStatusMessage {
                        HStack {
                            StatusBadge(
                                text: statusMsg,
                                color: viewModel.isStreamConnected ? .green : .yellow
                            )
                            Spacer()
                        }
                        .padding(.horizontal, 14)
                    }

                    Spacer()

                    if viewModel.displayMode == .cloud3D {
                        HStack(spacing: 10) {
                            Text("1 palec: obrót 3D · 2 palce: zoom/przesuw")
                                .font(.system(size: 10, weight: .medium, design: .monospaced))
                                .foregroundColor(.white.opacity(0.75))
                                .padding(.horizontal, 10)
                                .padding(.vertical, 5)
                                .background(Color.black.opacity(0.55))
                                .cornerRadius(999)

                            Spacer()

                            Button(action: { viewModel.reset3DCamera() }) {
                                Image(systemName: "arrow.counterclockwise")
                                    .font(.system(size: 12, weight: .bold))
                                    .foregroundColor(.white)
                                    .padding(8)
                                    .background(Color.black.opacity(0.6))
                                    .clipShape(Circle())
                            }
                        }
                        .padding(.horizontal, 14)
                    } else if viewModel.displayMode == .camera, let depthImage = viewModel.depthPreviewImage {
                        Image(uiImage: depthImage)
                            .resizable()
                            .aspectRatio(contentMode: .fit)
                            .frame(width: 148, height: 112)
                            .cornerRadius(10)
                            .overlay(RoundedRectangle(cornerRadius: 10).stroke(.cyan.opacity(0.5)))
                            .padding(.trailing, 14)
                            .frame(maxWidth: .infinity, alignment: .trailing)
                    }

                    VStack(spacing: 8) {
                        HStack(spacing: 6) {
                            ForEach(PointCloudDisplayMode.allCases) { mode in
                                Button(action: { viewModel.setDisplayMode(mode) }) {
                                    Text(mode.rawValue)
                                        .font(.system(size: 11, weight: .bold))
                                        .foregroundColor(viewModel.displayMode == mode ? .black : .white)
                                        .padding(.horizontal, 11)
                                        .padding(.vertical, 6)
                                        .background(viewModel.displayMode == mode ? Color.cyan : Color.black.opacity(0.62))
                                        .cornerRadius(999)
                                }
                            }

                            Spacer()

                            if viewModel.displayMode != .camera {
                                Button(action: {
                                    viewModel.isCloudFrozen.toggle()
                                    if viewModel.isCloudFrozen && viewModel.displayMode == .arOverlay {
                                        viewModel.setDisplayMode(.cloud3D)
                                    }
                                }) {
                                    HStack(spacing: 4) {
                                        Image(systemName: viewModel.isCloudFrozen ? "play.fill" : "snowflake")
                                            .font(.system(size: 10, weight: .bold))
                                        Text(viewModel.isCloudFrozen ? "Na żywo" : "Zamroź")
                                            .font(.system(size: 11, weight: .bold))
                                    }
                                    .foregroundColor(viewModel.isCloudFrozen ? .black : .white)
                                    .padding(.horizontal, 10)
                                    .padding(.vertical, 6)
                                    .background(viewModel.isCloudFrozen ? Color.mint : Color.black.opacity(0.62))
                                    .cornerRadius(999)
                                }
                            }
                        }

                        if viewModel.displayMode != .camera {
                            HStack(spacing: 6) {
                                ForEach(PointCloudColorMode.allCases) { palette in
                                    Button(action: { viewModel.colorMode = palette }) {
                                        Text(palette.rawValue)
                                            .font(.system(size: 10, weight: .semibold))
                                            .foregroundColor(viewModel.colorMode == palette ? .black : .white.opacity(0.9))
                                            .padding(.horizontal, 8)
                                            .padding(.vertical, 4)
                                            .background(viewModel.colorMode == palette ? Color.white : Color.white.opacity(0.14))
                                            .cornerRadius(8)
                                    }
                                }

                                Divider().frame(height: 16).background(Color.white.opacity(0.25))

                                ForEach(PointCloudDensity.allCases) { dens in
                                    Button(action: { viewModel.density = dens }) {
                                        Text(dens.label)
                                            .font(.system(size: 10, weight: .bold))
                                            .foregroundColor(viewModel.density == dens ? .black : .cyan)
                                            .padding(.horizontal, 7)
                                            .padding(.vertical, 4)
                                            .background(viewModel.density == dens ? Color.cyan : Color.cyan.opacity(0.14))
                                            .cornerRadius(8)
                                    }
                                }

                                Spacer()

                                HStack(spacing: 4) {
                                    Circle().fill(.cyan).frame(width: 4, height: 4)
                                    Slider(value: $viewModel.pointSize, in: 1.2...6.5, step: 0.2)
                                        .tint(.cyan)
                                        .frame(width: 68)
                                    Circle().fill(.cyan).frame(width: 8, height: 8)
                                }
                            }
                        }
                    }
                    .padding(.horizontal, 12)
                    .padding(.vertical, 8)
                    .background(Color.black.opacity(0.45))
                    .cornerRadius(14)
                    .padding(.horizontal, 10)
                    .padding(.bottom, 10)
                }
            }
            .frame(maxHeight: .infinity)

            ControlPanel(
                viewModel: viewModel,
                showTechOptions: $showTechOptions,
                onOpenSessions: { showExporter = true }
            )
            .background(Color(red: 0.05, green: 0.07, blue: 0.11))
        }
    }

    private func formatPointCount(_ n: Int) -> String {
        let formatter = NumberFormatter()
        formatter.numberStyle = .decimal
        formatter.groupingSeparator = " "
        return formatter.string(from: NSNumber(value: n)) ?? "\(n)"
    }
}

struct LaserReticleOverlay: View {
    let centerDepthMeters: Float?

    var body: some View {
        VStack(spacing: 6) {
            ZStack {
                Circle()
                    .stroke(Color.cyan.opacity(0.55), lineWidth: 1.2)
                    .frame(width: 34, height: 34)
                Rectangle()
                    .fill(Color.cyan.opacity(0.75))
                    .frame(width: 10, height: 1)
                Rectangle()
                    .fill(Color.cyan.opacity(0.75))
                    .frame(width: 1, height: 10)
            }
            if let d = centerDepthMeters {
                Text(String(format: "%.0f mm", d * 1000.0))
                    .font(.system(size: 11, weight: .bold, design: .monospaced))
                    .foregroundColor(.cyan)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 2)
                    .background(Color.black.opacity(0.6))
                    .cornerRadius(6)
            }
        }
    }
}

struct StatusBadge: View {
    let text: String
    let color: Color

    var body: some View {
        Text(text)
            .font(.system(size: 11, weight: .semibold, design: .monospaced))
            .foregroundColor(color)
            .padding(.horizontal, 9)
            .padding(.vertical, 5)
            .background(Color.black.opacity(0.68))
            .overlay(RoundedRectangle(cornerRadius: 7).stroke(color.opacity(0.35), lineWidth: 0.8))
            .cornerRadius(7)
    }
}

struct ControlPanel: View {
    @ObservedObject var viewModel: CaptureViewModel
    @Binding var showTechOptions: Bool
    var onOpenSessions: () -> Void

    var body: some View {
        VStack(spacing: 10) {
            Picker("Sensor", selection: Binding(
                get: { viewModel.selectedSensor },
                set: { viewModel.switchSensor(to: $0) }
            )) {
                ForEach(DepthCameraSensor.allCases) { sensor in
                    Text(sensor.rawValue).tag(sensor)
                }
            }
            .pickerStyle(.segmented)
            .padding(.horizontal, 14)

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
                Button(action: onOpenSessions) {
                    Label("Sesje", systemImage: "folder")
                        .font(.caption.bold())
                        .padding(.horizontal, 10)
                        .padding(.vertical, 6)
                        .background(Color.white.opacity(0.12))
                        .cornerRadius(7)
                        .foregroundColor(.white)
                }
                Button(action: { withAnimation { showTechOptions.toggle() } }) {
                    Image(systemName: showTechOptions ? "slider.horizontal.3" : "gearshape")
                        .font(.caption.bold())
                        .padding(7)
                        .background(showTechOptions ? Color.cyan.opacity(0.28) : Color.white.opacity(0.12))
                        .cornerRadius(7)
                        .foregroundColor(showTechOptions ? .cyan : .white)
                }
            }
            .padding(.horizontal, 14)

            if showTechOptions {
                VStack(spacing: 8) {
                    HStack(spacing: 16) {
                        Toggle("Filtr głębi", isOn: $viewModel.depthFilteringEnabled)
                            .toggleStyle(.switch)
                            .tint(.cyan)
                        Toggle("Blokada AE/WB", isOn: $viewModel.lockExposure)
                            .toggleStyle(.switch)
                            .tint(.yellow)
                    }
                    .font(.caption)
                    .foregroundColor(.white)

                    HStack(spacing: 12) {
                        Text("Przyciemnienie tła AR")
                            .font(.caption2)
                            .foregroundColor(.gray)
                        Slider(value: $viewModel.cameraDimOpacity, in: 0.0...0.95)
                            .tint(.cyan)
                        Text("ISO \(Int(viewModel.currentISO)) · \(viewModel.exposureString)")
                            .font(.system(size: 10, design: .monospaced))
                            .foregroundColor(.gray)
                    }
                }
                .padding(.horizontal, 14)
                .padding(.vertical, 6)
                .background(Color.white.opacity(0.04))
                .cornerRadius(10)
                .padding(.horizontal, 14)
            }

            HStack(spacing: 12) {
                Button(action: { viewModel.toggleRecording() }) {
                    HStack(spacing: 6) {
                        Circle()
                            .fill(viewModel.isRecording ? .red : .white)
                            .frame(width: 11, height: 11)
                        Text(viewModel.isRecording ? "STOP (\(viewModel.frameCount))" : "NAGRYWAJ")
                            .font(.system(size: 13, weight: .bold))
                    }
                    .padding(.horizontal, 16)
                    .padding(.vertical, 10)
                    .background(viewModel.isRecording ? Color.red.opacity(0.28) : Color.white.opacity(0.1))
                    .cornerRadius(10)
                }
                .foregroundColor(.white)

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
                            : Color.cyan.opacity(0.22)
                    )
                    .cornerRadius(10)
                }
                .foregroundColor(.white)

                Spacer()

                Button(action: { viewModel.captureSnapshot() }) {
                    Image(systemName: "camera.circle.fill")
                        .font(.system(size: 38))
                        .foregroundColor(.white)
                }
            }
            .padding(.horizontal, 14)
        }
        .padding(.top, 10)
        .padding(.bottom, 16)
    }
}
