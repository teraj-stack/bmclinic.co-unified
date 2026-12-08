export const FORENSICS_TOPICS = [
  {
    id: "pe_header_corruption_and_acl_lockdown",
    title: "★ Trwałe uszkadzanie nagłówka PE (DOS Header Sabotage) vs Blokada ACL (icacls DACL)",
    category: "os_internals",
    summary: "Jak zniszczyć plik binarny szkodliwego programu, aby system Windows PE Loader bezpowrotnie odrzucił jego wykonanie z błędem 0xC000007B (STATUS_INVALID_IMAGE_FORMAT).",
    details: 'W strukturze formatu Portable Executable (PE), system Windows weryfikuje integralność nagłówków binarnych przez funkcję ntdll!LdrpInitializeProcess. Pierwsze 2 bajty pliku muszą zawierać sygnaturę "MZ" (0x5A4D), a offset pod adresem 0x3C (e_lfanew) musi wskazywać na sygnaturę "PE\\0\\0" (0x00004550). Jeśli skrypt Pythona nadpisze te bajty zerami (\\x00) lub zniszczonymi danymi, plik staje się binarne uszkodzony. Nawet po restarcie komputera lub przeniesieniu pliku w inne miejsce, Windows odmówi startu z komunikatem: "Ta aplikacja nie może działać na Twoim komputerze". Połączenie tego z blokadą DACL (icacls /inheritance:r /deny Everyone) daje 100% gwarancji unieruchomienia.',
    codeSnippet: `# 1. Sabotaż binarny nagłówka PE w Pythonie:
with open("zlosliwy_proces.exe", "r+b") as f:
    # Nadpisanie sygnatury DOS 'MZ' -> 'DEAD'
    f.seek(0)
    f.write(b"\\xDE\\xAD")
    # Zniszczenie wskaźnika e_lfanew (offset 0x3C)
    f.seek(0x3C)
    f.write(b"\\xFF\\xFF\\xFF\\xFF")
    # Wyzerowanie pierwszego 1 KB nagłówków
    f.seek(2)
    f.write(b"\\x00" * 1022)

# 2. Blokada ACL (DACL Hardening w NTFS):
import os
os.system('icacls "zlosliwy_proces.exe" /inheritance:r /deny *S-1-1-0:(F,X,R,W)')`,
    bulletPoints: [
      "STATUS_INVALID_IMAGE_FORMAT (0xC000007B): Kod błędu zwracany przez NT Kernel, gdy nagłówek PE nie przejdzie walidacji sygnatury DOS i sekcji PE.",
      "Brak możliwości naprawy: W przeciwieństwie do zwykłego zabicia procesu (taskkill), uszkodzony plik nie może zostać uruchomiony przez żaden harmonogram zadań ani skrót autostartu.",
      "Odcęcie dziedziczenia ACL (/inheritance:r): Sprawia, że uprawnienia administratora folderu nadrzędnego nie przechodzą na plik wykonywalny.",
      "Deny *S-1-1-0 (Everyone): Reguła DENY ma wyższy priorytet w liście DACL niż reguły ALLOW, co natychmiast blokuje odczyt i wykonanie nawet dla konta SYSTEM."
    ]
  },
  {
    id: "quarantine_and_freeze_mechanics",
    title: "★ Jak trwale unieruchomić złośliwy program (Freeze RAM + Kwarantanna icacls + IFEO)",
    category: "os_internals",
    summary: "Dlaczego zwykły taskkill czasami nie wystarcza przy złośliwym oprogramowaniu i dlaczego połączenie NtSuspendProcess + icacls + IFEO unieruchamia proces do odwołania.",
    details: "Wiele złośliwych programów stosuje techniki watchdogów (procesy bliźniacze pilnujące się nawzajem), pętli nieskończonych w autostarcie lub hookowania komunikatów Windows (WH_CBT / WH_KEYBOARD_LL). Gdy wykonujesz zwykły taskkill, drugi proces lub wątek może natychmiast wygenerować nowe okno. Aby temu zapobiec, stosuje się 3-etapową procedurę petryfikacji: 1) Zamrożenie wątków w RAM (NtSuspendProcess), 2) Kwarantanna uprawnień pliku na dysku (icacls /deny Everyone:(X,W)), 3) Blokada IFEO w Rejestrze Windows.",
    codeSnippet: `:: Krok 1: Odebranie praw wykonywania plikowi złośliwemu na dysku
icacls "C:\\sciezka\\do\\malware.exe" /deny Everyone:(X,W)

:: Krok 2: Blokada IFEO (Image File Execution Options) w rejestrze
reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\malware.exe" /v Debugger /t REG_SZ /d "systray.exe" /f

:: Krok 3: Zabicie procesu z gwarancją braku możliwości odrodzenia
taskkill /F /IM malware.exe /T`,
    bulletPoints: [
      "NtSuspendProcess / proc.suspend(): Zamraża czas procesora dla wszystkich wątków w jądrze NT – złośliwy kod nie może wykonać ani jednej instrukcji, ani wysłać żadnego okna.",
      "icacls /deny Everyone:(X,W): Odbiera uprawnienia do uruchamiania i modyfikacji pliku binarnego na dysku – żaden proces nadrzędny nie zdoła go zrestartować.",
      "IFEO (Image File Execution Options): Funkcja jądra Windows przeznaczona dla debuggerów. Gdy Windows próbuje uruchomić dany plik .exe, jądro zamiast niego uruchamia bezpieczną atrapę (np. systray.exe), definitywnie blokując złośliwy program.",
      "100% Offline: Wszystkie te operacje wykonywane są lokalnie przez API systemu Windows bez potrzeby jakiegokolwiek połączenia z siecią."
    ]
  },
  {
    id: "flutter_window_manager",
    title: "Jak kod Fluttera tworzy nieusuwalną nakładkę na ekran?",
    category: "flutter_mechanics",
    summary: "Aplikacje Flutter Desktop wykorzystują wtyczki C++ / Win32 (np. window_manager, bitsdojo_window) do wymuszenia trybu Always-on-Top i przechwytywania zdarzeń wejścia.",
    details: "W typowym kodzie Dart/Flutter blokada ekranu realizowana jest poprzez wywołania natywnego kanału (Platform Channels), który pod maską wysyła komunikaty Win32 SetWindowPos z parametrem HWND_TOPMOST (-1) oraz flagami SWP_SHOWWINDOW | SWP_NOMOVE | SWP_NOSIZE.",
    codeSnippet: `// Przykładowy kod Fluttera powodujący blokadę okien:
import 'package:flutter/material.dart';
import 'package:window_manager/window_manager.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await windowManager.ensureInitialized();

  // Wymuszenie pełnego ekranu i braku paska zadań
  await windowManager.setFullScreen(true);
  await windowManager.setAlwaysOnTop(true);
  await windowManager.setSkipTaskbar(true);
  await windowManager.setPreventClose(true); // Blokuje Alt+F4
  
  runApp(const BlockingOverlayApp());
}`,
    bulletPoints: [
      "setAlwaysOnTop(true): Ustawia styl rozszerzony WS_EX_TOPMOST w systemie Windows.",
      "setFullScreen(true): Przykrywa pasek zadań (Taskbar) i ukrywa przyciski minimalizacji.",
      "setSkipTaskbar(true): Usuwa okno z paska zadań i listy Alt+Tab (WS_EX_TOOLWINDOW).",
      "FocusScope / RawKeyboardListener: Przechwytuje klawisze, uniemożliwiając standardowe skróty (np. Esc, Spacja)."
    ]
  },
  {
    id: "emergency_bypass_shortcuts",
    title: "Natychmiastowe ominięcie nakładki bez użycia kodu (Skróty awaryjne)",
    category: "emergency_bypass",
    summary: "Jeśli komputer jest teraz zablokowany, możesz użyć wbudowanych funkcji bezpieczeństwa Windows, które działają ponad poziomem aplikacji.",
    details: "Windows posiada specjalne mechanizmy ochrony pulpitu (Secure Desktop), które żaden kod Fluttera działający na prawach zwykłego użytkownika nie jest w stanie zablokować.",
    bulletPoints: [
      'Ctrl + Alt + Del: Przełącza do Secure Desktop (bezpiecznego pulpitu). Stamtąd możesz wybrać "Menedżer zadań" lub "Wyloguj".',
      "Ctrl + Win + D: Tworzy zupełnie NOWY czysty pulpit wirtualny. Nakładka zostanie na starym pulpicie, a Ty uzyskasz pełny dostęp do systemu!",
      'Ctrl + Shift + Esc: Bezpośrednie otwarcie Menedżera Zadań. Warto w Menedżerze włączyć: Opcje -> "Zawsze na wierzchu".',
      "Win + X, następnie T: Szybkie otwarcie Menedżera Zadań z menu zasilania.",
      "Alt + F4 / Win + D: Minimalizacja wszystkich okien lub próba zamknięcia aktywnego procesu."
    ]
  },
  {
    id: "cmd_powershell_commands",
    title: "Błyskawiczne komendy Terminala (CMD / PowerShell / Bash)",
    category: "powershell_cmd",
    summary: "Jednolinijkowce do wklejenia w wierszu poleceń lub uruchomienia przez Win+R.",
    details: "Jeśli masz dostęp do okna konsoli (lub uruchomisz zadanie przez Menedżer zadań -> Nowe zadanie), możesz natychmiast ubić wszystkie procesy Fluttera.",
    codeSnippet: `# 1. Windows CMD / Wiersz poleceń (Zabicie po nazwie):
taskkill /F /IM flutter_runner.exe /T
taskkill /F /IM flutter.exe /T
taskkill /F /IM dart.exe /T

# 2. Windows PowerShell (Wyszukanie procesu z załadowanym flutter_windows.dll):
Get-Process | Where-Object { $_.Modules.ModuleName -contains "flutter_windows.dll" } | Stop-Process -Force

# 3. Linux Terminal (Zabicie procesów Flutter):
pkill -9 -f flutter
killall -9 flutter_runner`,
    bulletPoints: [
      "Przełącznik /F wymusza natychmiastowe zamknięcie (SIGKILL).",
      "Przełącznik /T zabija cały proces wraz z procesami potomnymi.",
      "Polecenie PowerShell sprawdza moduły w pamięci RAM i działa nawet przy zmienionej nazwie .exe."
    ]
  },
  {
    id: "win32_internals",
    title: "Architektura Win32 API: Jak działa detektor w Pythonie?",
    category: "os_internals",
    summary: "Wyjaśnienie struktur HWND, GWL_EXSTYLE, RECT i komunikacji międzyprocesowej.",
    details: "System Windows zarządza oknami w strukturze drzewiastej. Każde okno posiada atrybuty stylu (Style) i stylu rozszerzonego (Extended Style). Flaga WS_EX_TOPMOST (0x00000008) powoduje, że menedżer okien DWM (Desktop Window Manager) renderuje okno powyżej wszystkich zwykłych aplikacji.",
    bulletPoints: [
      "EnumWindows: Bezpiecznie iteruje po wszystkich oknach najwyższego poziomu bez blokowania interfejsu.",
      "GetWindowLongPtr(hwnd, GWL_EXSTYLE): Odczytuje 32-bitową maskę bitową stylów okna.",
      "GetWindowThreadProcessId: Konwertuje uchwyt okna (HWND) na unikalny PID w tablicy procesów jądra NT.",
      "SetWindowPos z flagą HWND_NOTOPMOST: Pozwala zdjąć nakładkę bez konieczności zabijania programu (np. w celu debugowania)."
    ]
  }
];

