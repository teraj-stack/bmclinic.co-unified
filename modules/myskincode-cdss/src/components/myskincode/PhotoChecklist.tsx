import { Sun, Camera, Focus, Frame, Sparkles, Ban, FileImage } from "lucide-react";

/**
 * Statyczna checklist'a „jak zrobić dobre zdjęcie do MSC".
 * Renderowana zawsze przed widokiem aparatu — celowo bez stanu
 * (user nie może jej wyłączyć, bo wpływa na jakość diagnozy AI).
 */
const ITEMS: Array<{ icon: typeof Sun; title: string; desc: string }> = [
  {
    icon: Sun,
    title: "Naturalne, rozproszone światło",
    desc: "Stań przy oknie, twarzą do światła. Unikaj świetlówek, lampy nad głową i kontry (okno za plecami).",
  },
  {
    icon: Ban,
    title: "Bez makijażu i filtrów",
    desc: "Zmyj podkład, puder, korektor. Wyłącz tryb upiększający / beauty w aparacie telefonu.",
  },
  {
    icon: Camera,
    title: "Telefon prostopadle do skóry",
    desc: "Trzymaj telefon równolegle do twarzy — bez przechylania. Odległość 25–45 cm (mniej więcej długość przedramienia).",
  },
  {
    icon: Focus,
    title: "Wymuś ostrość na zmianie",
    desc: "Dotknij ekranu dokładnie w miejscu zmiany, którą chcesz pokazać — telefon ustawi AF i ekspozycję na ten punkt.",
  },
  {
    icon: Frame,
    title: "Kadr: cała strefa + otoczenie",
    desc: "W kadrze ma się zmieścić cała badana strefa (np. cały policzek), z 1–2 cm zdrowej skóry wokół — to ułatwia AI lokalizację.",
  },
  {
    icon: Sparkles,
    title: "Czysty obiektyw",
    desc: "Przetrzyj obiektyw miękką ściereczką — odciski palców rozpraszają światło i robią „mgłę\" na zdjęciu.",
  },
  {
    icon: FileImage,
    title: "Oryginalny plik, nie screenshot",
    desc: "Wyślij zdjęcie z galerii (JPG/PNG/HEIC). Zrzuty ekranu mają niższą rozdzielczość i utracone metadane.",
  },
];

export function PhotoChecklist() {
  return (
    <section
      aria-label="Jak zrobić prawidłowe zdjęcie skóry"
      className="rounded-2xl border border-primary/30 bg-primary/5 p-5"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-base sm:text-lg font-medium">
          Jak zrobić zdjęcie, które AI prawidłowo zdiagnozuje
        </h2>
        <span className="text-[10px] uppercase tracking-[0.25em] text-primary">
          Przeczytaj przed startem
        </span>
      </div>
      <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
        Jakość zdjęcia wprost przekłada się na trafność kodu MSC. Te 7 punktów eliminuje
        ~90% błędów: złe światło, rozmycie, błędny kadr.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {ITEMS.map(({ icon: Icon, title, desc }) => (
          <li
            key={title}
            className="flex gap-3 rounded-xl border border-border/60 bg-card/60 p-3"
          >
            <span
              aria-hidden
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary"
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium leading-tight">{title}</p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">{desc}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 rounded-lg bg-background/60 px-3 py-2 text-[11px] leading-snug text-muted-foreground">
        Po zrobieniu zdjęcia zobaczysz podgląd — jeśli jest rozmyte, ciemne lub źle skadrowane,
        kliknij <span className="font-medium text-foreground">„Zrób ponownie"</span> zanim wyślesz
        do analizy.
      </p>
    </section>
  );
}
