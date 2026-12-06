import SwiftUI

struct SessionExporterView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var sessions: [URL] = []

    var body: some View {
        NavigationStack {
            List {
                if sessions.isEmpty {
                    Text("Brak zapisanych sesji w Documents/DepthSessions.")
                        .foregroundColor(.secondary)
                } else {
                    ForEach(sessions, id: \.path) { url in
                        HStack {
                            VStack(alignment: .leading, spacing: 4) {
                                Text(url.lastPathComponent)
                                    .font(.system(.body, design: .monospaced))
                                Text("Dostępne w Pliki.app i przez AirDrop")
                                    .font(.caption)
                                    .foregroundColor(.secondary)
                            }
                            Spacer()
                            ShareLink(item: url) {
                                Image(systemName: "square.and.arrow.up")
                            }
                        }
                    }
                    .onDelete(perform: deleteSessions)
                }
            }
            .navigationTitle("Zapisane sesje 3D")
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Zamknij") { dismiss() }
                }
            }
            .onAppear(perform: reloadSessions)
        }
    }

    private func reloadSessions() {
        let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        let root = docs.appendingPathComponent("DepthSessions")
        let items = (try? FileManager.default.contentsOfDirectory(
            at: root,
            includingPropertiesForKeys: [.creationDateKey],
            options: [.skipsHiddenFiles]
        )) ?? []
        sessions = items.sorted { $0.lastPathComponent > $1.lastPathComponent }
    }

    private func deleteSessions(at offsets: IndexSet) {
        for index in offsets {
            try? FileManager.default.removeItem(at: sessions[index])
        }
        reloadSessions()
    }
}
