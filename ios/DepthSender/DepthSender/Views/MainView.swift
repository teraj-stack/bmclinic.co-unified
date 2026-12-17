import SwiftUI

struct MainView: View {
    @StateObject private var viewModel = CaptureViewModel()
    @State private var showExporter = false

    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()

            VStack(spacing: 0) {
                // --- Podgląd kamery ---
                ZStack {
                    PreviewView(session: viewModel.captureManager.session)
                        .ignoresSafeArea()

                    // Overlay: informacje
                    VStack {
                        HStack {
                            StatusBadge(text: viewModel.formatInfo, color: .green)
                            Spacer()
                            if let statusMsg = viewModel.lastStatusMessage {
                                StatusBadge(text: statusMsg, color: .cyan)
                            }
                            Spacer()
                            StatusBadge(text: "\(viewModel.fps) FPS", color: .orange)
                        }
                        .padding(.horizontal, 16)
                        .padding(.top, 56)

                        Spacer()

                        // Depth preview miniatura
                        if let depthImage = viewModel.depthPreviewImage {
                            Image(uiImage: depthImage)
                                .resizable()
                                .aspectRatio(contentMode: .fit)
                                .frame(width: 160, height: 120)
                                .cornerRadius(8)
                                .overlay(RoundedRectangle(cornerRadius: 8).stroke(.white.opacity(0.3)))
                                .padding(.bottom, 8)
                                .padding(.trailing, 16)
                                .frame(maxWidth: .infinity, alignment: .trailing)
                        }
                    }
                }
                .frame(maxHeight: .infinity)

                // --- Panel sterowania ---
                ControlPanel(viewModel: viewModel, onOpenSessions: { showExporter = true })
                    .frame(height: 300)
                    .background(Color(white: 0.08))
            }
        }
        .sheet(isPresented: $showExporter) {
            SessionExporterView()
        }
        .onAppear {
            viewModel.startCapture()
        }
        .onDisappear {
            viewModel.stopCapture()
        }
    }
}

struct StatusBadge: View {
    let text: String
    let color: Color

    var body: some View {
        Text(text)
            .font(.system(size: 11, weight: .medium, design: .monospaced))
            .foregroundColor(color)
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(Color.black.opacity(0.6))
            .cornerRadius(4)
    }
}

struct ControlPanel: View {
    @ObservedObject var viewModel: CaptureViewModel
    var onOpenSessions: () -> Void

    var body: some View {
        VStack(spacing: 10) {
            // Wiersz 0: Przełącznik czujnika LiDAR (Tył) ↔ TrueDepth (Przód)
            Picker("Sensor", selection: Binding(
                get: { viewModel.selectedSensor },
                set: { viewModel.switchSensor(to: $0) }
            )) {
                ForEach(DepthCameraSensor.allCases) { sensor in
                    Text(sensor.rawValue).tag(sensor)
                }
            }
            .pickerStyle(.segmented)
            .padding(.horizontal, 16)

            // Wiersz 1: Parametry ekspozycji i licznik klatek
            HStack(spacing: 16) {
                VStack(alignment: .leading, spacing: 2) {
                    Text("ISO").font(.caption2).foregroundColor(.gray)
                    Text("\(Int(viewModel.currentISO))").font(.system(.body, design: .monospaced))
                }
                VStack(alignment: .leading, spacing: 2) {
                    Text("EXP").font(.caption2).foregroundColor(.gray)
                    Text(viewModel.exposureString).font(.system(.body, design: .monospaced))
                }
                VStack(alignment: .leading, spacing: 2) {
                    Text("WB").font(.caption2).foregroundColor(.gray)
                    Text("\(Int(viewModel.whiteBalanceTemp))K").font(.system(.body, design: .monospaced))
                }
                Spacer()
                VStack(alignment: .trailing, spacing: 2) {
                    Text("KLATKI").font(.caption2).foregroundColor(.gray)
                    Text("\(viewModel.frameCount)").font(.system(.body, design: .monospaced))
                }
            }
            .foregroundColor(.white)
            .padding(.horizontal, 16)

            // Wiersz IP Maca do streamingu TCP (port 9876) + przycisk sesji
            HStack(spacing: 10) {
                Image(systemName: "desktopcomputer")
                    .font(.caption)
                    .foregroundColor(.gray)
                TextField("IP Maca (np. 192.168.43.81)", text: $viewModel.hostIP)
                    .font(.system(size: 13, design: .monospaced))
                    .foregroundColor(.white)
                    .keyboardType(.numbersAndPunctuation)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 5)
                    .background(Color.white.opacity(0.08))
                    .cornerRadius(6)
                Button(action: onOpenSessions) {
                    Label("Sesje", systemImage: "folder")
                        .font(.caption.bold())
                        .padding(.horizontal, 10)
                        .padding(.vertical, 6)
                        .background(Color.white.opacity(0.12))
                        .cornerRadius(6)
                        .foregroundColor(.white)
                }
            }
            .padding(.horizontal, 16)

            Divider().background(Color.gray.opacity(0.3))

            // Wiersz 2: Przełączniki
            HStack(spacing: 20) {
                Toggle("Filtr głębi", isOn: $viewModel.depthFilteringEnabled)
                    .toggleStyle(.switch)
                    .tint(.blue)

                Toggle("Blokada AE/WB", isOn: $viewModel.lockExposure)
                    .toggleStyle(.switch)
                    .tint(.yellow)
            }
            .font(.caption)
            .foregroundColor(.white)
            .padding(.horizontal, 16)

            // Wiersz 3: Przyciski akcji
            HStack(spacing: 14) {
                Button(action: { viewModel.toggleRecording() }) {
                    HStack {
                        Circle()
                            .fill(viewModel.isRecording ? .red : .white)
                            .frame(width: 12, height: 12)
                        Text(viewModel.isRecording ? "STOP" : "NAGRYWAJ")
                            .font(.system(size: 14, weight: .bold))
                    }
                    .padding(.horizontal, 18)
                    .padding(.vertical, 10)
                    .background(viewModel.isRecording ? Color.red.opacity(0.25) : Color.white.opacity(0.1))
                    .cornerRadius(8)
                }
                .foregroundColor(.white)

                Button(action: { viewModel.toggleStreaming() }) {
                    HStack {
                        Image(systemName: viewModel.isStreaming ? "wifi.slash" : "wifi")
                        Text(viewModel.isStreaming ? "ROZŁĄCZ" : "STREAM")
                            .font(.system(size: 14, weight: .bold))
                    }
                    .padding(.horizontal, 18)
                    .padding(.vertical, 10)
                    .background(viewModel.isStreaming ? Color.green.opacity(0.25) : Color.white.opacity(0.1))
                    .cornerRadius(8)
                }
                .foregroundColor(.white)

                Spacer()

                Button(action: { viewModel.captureSnapshot() }) {
                    Image(systemName: "camera.circle.fill")
                        .font(.system(size: 40))
                        .foregroundColor(.white)
                }
            }
            .padding(.horizontal, 16)
        }
        .padding(.vertical, 10)
    }
}
