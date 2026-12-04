/* eslint-disable @next/next/no-html-link-for-pages */
const MAIN_CLINIC_URL = process.env.NEXT_PUBLIC_MAIN_APP_URL || 'http://localhost:3000';

const SEPARATED_MODULES = [
  {
    id: 'atelier-design',
    num: '01',
    kicker: 'ATELIER · DESIGN STUDIO',
    title: 'Design Studio & Generator UI',
    path: '/design-studio',
    image: '/assets/hd_001.webp',
    description:
      'Generator projektów frontendowych, motywy BM Clinic, Web-Kit / Mobile-Kit oraz rejestr sterowników.',
  },
  {
    id: 'atelier-haptika',
    num: '02',
    kicker: 'ATELIER HAPTIKA · AETHER',
    title: 'Aether Tactile Studio',
    path: '/aether/',
    image: '/assets/hd_003.webp',
    description:
      'Interaktywny syntezator haptyki i dźwięków UI, kontrolki CNC 3D, rotary dial i sfera dotykowa.',
  },
  {
    id: 'spatial-3d',
    num: '03',
    kicker: 'SPATIAL 3D · WARSTWY',
    title: 'Spatial 3D & Skalowanie UI',
    path: '/spatial-3d/',
    image: '/assets/hd_005.webp',
    description:
      'Przestrzenna scena warstw CSS 3D, WebBuilder Studio i moduły skalowania interfejsu.',
  },
  {
    id: 'parallax-3d',
    num: '04',
    kicker: 'PARALLAX 3D · THREE.JS',
    title: 'Parallax 3D · Mapa Głębi',
    path: '/parallax-3d/',
    image: '/assets/hd_029.webp',
    description:
      'Silnik Three.js Parallax 3D do zdjęć przestrzennych kliniki, edytor mapy głębi i eksport animacji.',
  },
  {
    id: 'proktologia-3d',
    num: '05',
    kicker: 'PROKTOLOGIA 3D · WILANÓW',
    title: 'CML Proktologia Wilanów 3D',
    path: '/cml-wilanow/',
    image: '/assets/hd_033.webp',
    description:
      'Wydzielona aplikacja proktologiczna 3D (dr Jan Bujok — Centrum Medycyny Laserowej Wilanów).',
  },
  {
    id: 'ruta',
    num: '06',
    kicker: 'RUTA · NAWIGACJA',
    title: 'RUTA Interactive',
    path: '/ruta/',
    image: '/assets/hd_034.webp',
    description:
      'Samodzielny moduł koncepcyjny i nawigacyjny RUTA działający niezależnie od rdzenia kliniki.',
  },
  {
    id: 'taskkill',
    num: '07',
    kicker: 'DRZEWO ZADAŃ · MAPA',
    title: 'TaskKill Studio · Separacja',
    path: '/taskkill/index.html?map=scalenie-3016',
    image: '/assets/hd_006.webp',
    description:
      'Interaktywne drzewo zadań z wyróżnioną gałęzią separacji modułów i zapisem zmian na dysku.',
  },
  {
    id: 'chronos-vault',
    num: '08',
    kicker: 'CHRONOS VAULT · SPA',
    title: 'Chronos Vault · Centrum',
    path: '/vault/',
    image: '/assets/hd_039.webp',
    description:
      'Tablica Kanban, kalendarz, modele 3D urządzeń, notatki głosowe, raporty PDF i mapa myśli.',
  },
  {
    id: 'holding',
    num: '09',
    kicker: 'BM HOLDING · SEO & SKANER',
    title: 'BM Holding — SEO / AEO & Skaner',
    path: '/holding',
    image: '/assets/hd_007.webp',
    description:
      'Panel publikacji SEO/AEO, telemetria CPU/RAM, łączniki GitHub oraz skaner integralności i bezpieczeństwa.',
  },
  {
    id: 'bioelektryczna',
    num: '10',
    kicker: 'THREE.JS 3D · OFFLINE STANDALONE',
    title: 'Aplikacja Bioelektryczna (Offline)',
    path: '/bioelektryczna/index.html',
    image: '/assets/hd_091.webp',
    description:
      'Samodzielny interaktywny symulator bioelektryczny 3D (Stres / Spokój / Sen) wyodrębniony z sekcji Estetyki.',
  },
];

export default function StudioVaultHubPage() {
  return (
    <div className="min-h-screen bg-[#111920] text-[#f5f4f1]">
      {/* Unified Topbar matching BM Clinic Sky Lobby (:3000) */}
      <header className="sticky top-0 z-30 border-b border-[#dfc6a7]/20 bg-[#131c23]/90 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-serif text-2xl tracking-tighter text-[#f5f4f1]">
              BM<span className="font-light text-[#dfc6a7]"> / </span>
            </span>
            <span className="text-sm font-semibold tracking-[0.18em] text-[#f5f4f1]">
              STUDIO &amp; VAULT
              <small className="block text-[9px] font-normal tracking-[0.24em] text-[#dfc6a7]/80">
                ODSEPAROWANA PLATFORMA · PORT 3022
              </small>
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-2.5 text-xs">
            <a
              href="/design-studio"
              className="rounded-full border border-[#dfc6a7]/25 bg-white/5 px-3.5 py-2 text-[#e8e3d9] transition hover:border-[#dfc6a7]/65 hover:text-[#dfc6a7]"
            >
              Atelier
            </a>
            <a
              href="/aether/"
              className="rounded-full border border-[#dfc6a7]/25 bg-white/5 px-3.5 py-2 text-[#e8e3d9] transition hover:border-[#dfc6a7]/65 hover:text-[#dfc6a7]"
            >
              Haptyka
            </a>
            <a
              href="/spatial-3d/"
              className="rounded-full border border-[#dfc6a7]/25 bg-white/5 px-3.5 py-2 text-[#e8e3d9] transition hover:border-[#dfc6a7]/65 hover:text-[#dfc6a7]"
            >
              Spatial 3D
            </a>
            <a
              href="/parallax-3d/"
              className="rounded-full border border-[#dfc6a7]/25 bg-white/5 px-3.5 py-2 text-[#e8e3d9] transition hover:border-[#dfc6a7]/65 hover:text-[#dfc6a7]"
            >
              Parallax 3D
            </a>
            <a
              href="/cml-wilanow/"
              className="rounded-full border border-[#dfc6a7]/25 bg-white/5 px-3.5 py-2 text-[#e8e3d9] transition hover:border-[#dfc6a7]/65 hover:text-[#dfc6a7]"
            >
              Proktologia 3D
            </a>
            <a
              href="/ruta/"
              className="rounded-full border border-[#dfc6a7]/25 bg-white/5 px-3.5 py-2 text-[#e8e3d9] transition hover:border-[#dfc6a7]/65 hover:text-[#dfc6a7]"
            >
              RUTA
            </a>
            <a
              href="/holding"
              className="rounded-full border border-[#dfc6a7]/25 bg-white/5 px-3.5 py-2 text-[#e8e3d9] transition hover:border-[#dfc6a7]/65 hover:text-[#dfc6a7]"
            >
              Holding
            </a>
            <a
              href="/taskkill/index.html?map=scalenie-3016"
              className="rounded-full border border-[#dfc6a7]/45 bg-[#dfc6a7]/15 px-3.5 py-2 font-semibold text-[#dfc6a7] transition hover:bg-[#dfc6a7]/25"
            >
              Drzewo Zadań
            </a>
            <a
              href="/vault/"
              className="rounded-full border border-[#dfc6a7]/45 bg-[#dfc6a7]/15 px-3.5 py-2 font-semibold text-[#dfc6a7] transition hover:bg-[#dfc6a7]/25"
            >
              Chronos Vault
            </a>
            <a
              href={MAIN_CLINIC_URL}
              data-bm-main-link="3000"
              className="ml-1 inline-flex items-center gap-2 bg-[#f3eee6] px-4 py-2 font-semibold text-[#182027] transition hover:bg-[#dfc6a7]"
            >
              ← BM Clinic (:3000)
            </a>
          </nav>
        </div>
      </header>

      {/* Hero matching Sky Lobby look & feel */}
      <section className="relative overflow-hidden border-b border-[#dfc6a7]/20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: "url('/assets/hd_091.webp')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(7,16,21,0.92) 0%, rgba(17,25,32,0.78) 55%, rgba(17,25,32,0.88) 100%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-14 sm:py-16">
          <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.24em] text-[#dfc6a7] uppercase">
            <span className="inline-block h-px w-6 bg-[#dfc6a7]" />
            WARSZAWA · WYDZIELONE MODUŁY PRODUKCYJNE
          </div>
          <h1
            className="mt-4 max-w-3xl text-4xl font-normal tracking-tight text-[#f5f4f1] sm:text-5xl"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Atelier, Przestrzeń 3D{' '}
            <em className="font-normal italic text-[#dfc6a7]">i Chronos Vault.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#d4d8d4]">
            Komplet narzędzi projektowych, modułów 3D i mapy zadań całkowicie oddzielony od głównej strony kliniki
            BM Clinic (<code className="text-[#dfc6a7]">{MAIN_CLINIC_URL}</code>) w jednej spójnej estetyce.
          </p>
        </div>
      </section>

      {/* Cards with unified clinic photography */}
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SEPARATED_MODULES.map((mod) => (
            <a
              key={mod.id}
              href={mod.path}
              className="group flex flex-col overflow-hidden border border-[#dfc6a7]/25 bg-[#17222b] transition duration-300 hover:-translate-y-0.5 hover:border-[#dfc6a7]/70"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e151b]">
                <img
                  src={mod.image}
                  alt={mod.title}
                  className="h-full w-full object-cover brightness-85 saturate-90 transition duration-500 group-hover:scale-105 group-hover:brightness-100"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,22,29,0.12) 0%, rgba(11,22,29,0.86) 100%)',
                  }}
                />
                <span className="absolute bottom-3 left-4 text-[10px] font-bold tracking-[0.2em] text-[#dfc6a7]">
                  {mod.num} / {mod.kicker}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2
                    className="text-xl font-normal text-[#f5f4f1] transition group-hover:text-[#dfc6a7]"
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                  >
                    {mod.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#b4bec2]">{mod.description}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs tracking-wide text-[#dfc6a7]">
                  <span className="truncate opacity-80">{mod.path}</span>
                  <span className="shrink-0 font-semibold">Otwórz ↗</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </main>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var h=window.location.hostname;if(h&&h!=='localhost'&&h!=='127.0.0.1'){document.querySelectorAll('a[data-bm-main-link]').forEach(function(a){a.href=window.location.protocol+'//'+h+':'+(a.getAttribute('data-bm-main-link')||'3000')+'/';});}})();`,
        }}
      />
    </div>
  );
}
