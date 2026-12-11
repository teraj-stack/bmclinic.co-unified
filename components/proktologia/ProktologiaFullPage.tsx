import Link from 'next/link';
import type { CatalogService } from '@/lib/servicesCatalog';
import DriftingPatientReviews from '@/components/shared/DriftingPatientReviews';
import ProktologiaScopeInteractive from '@/components/proktologia/ProktologiaScopeInteractive';
import {
  Sparkles,
  ExternalLink,
  Calendar,
  BookOpen,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Activity,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface ProktologiaArticle {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  badge: string;
}

const PROKTOLOGIA_ARTICLES: ProktologiaArticle[] = [
  {
    slug: 'proktologia-hemoroidy-i-proktologia-laserowa-prosty-przewodnik',
    title: 'Laserowy zabieg na hemoroidy (LHP) i proktologia laserowa — prosty przewodnik dla pacjenta',
    description:
      'Prosto i bez medycznego żargonu: czym są hemoroidy, na czym polega laserowe leczenie metodą LHP, kiedy wraca się do pracy i siedzenia oraz co jeszcze leczy proktologia laserowa.',
    readTime: '6 min czytania',
    badge: 'Proktologia laserowa',
  },
  {
    slug: 'proktologia-przetoka-okoloodbytnicza-objawy-laser-gojenie-koszt',
    title: 'Przetoka okołoodbytnicza — objawy, kwalifikacja, leczenie laserowe i okres gojenia',
    description:
      'Jak rozpoznać przetokę okołoodbytniczą (bolesny guzek, sączenie śluzu), dlaczego nie wolno jej odkładać, jak przebiega zabieg FiLaC oraz ile trwa gojenie.',
    readTime: '5 min czytania',
    badge: 'Metoda FiLaC',
  },
  {
    slug: 'proktologia-wizyta-bez-stresu-czy-boli-i-lewatywa',
    title: 'Wizyta u proktologa bez stresu: lewatywa, badanie i hemoroidy',
    description:
      'Odpowiadamy prosto na najczęstsze pytania przed pierwszą wizytą: czy badanie boli, czy trzeba robić lewatywę i jak odróżnić hemoroidy od szczeliny odbytu.',
    readTime: '4 min czytania',
    badge: 'Pierwsza wizyta',
  },
  {
    slug: 'proktologia-zaparcia-woda-ruch-wyproznienia',
    title: 'Zaparcia, woda i ruch – o czym zapominamy, dbając o wypróżnienia?',
    description:
      'Ile wody naprawdę potrzebujesz, dlaczego ruch jest ważniejszy niż garść błonnika oraz jak przerwać błędne koło bólu przy szczelinie odbytu i hemoroidach.',
    readTime: '5 min czytania',
    badge: 'Profilaktyka',
  },
  {
    slug: 'proktologia-odzywianie-jelita-mikrobiota-blonnik-zaparcia',
    title: 'Czy można dobrze się odżywiać, a jednocześnie niedostatecznie odżywiać własne jelito?',
    description:
      'Rola mikrobioty jelitowej, błonnika i mądrego przygotowania przewodu pokarmowego przed konsultacją i zabiegiem proktologicznym.',
    readTime: '6 min czytania',
    badge: 'Mikrobiom i dieta',
  },
  {
    slug: 'proktologia-kogo-karmisz-przy-obiedzie-bakterie-jelitowe',
    title: 'Kogo naprawdę karmisz przy obiedzie? Poznaj swoich lokatorów z jelita',
    description:
      'Dlaczego po posiłku pojawia się dyskomfort, wzdęcia albo gazy mimo zdrowej diety? Rola kwasu masłowego i bakterii jelitowych w gojeniu.',
    readTime: '4 min czytania',
    badge: 'Fizjologia jelit',
  },
];

const LASER_PROTOCOLS = [
  {
    code: 'LHP',
    name: 'Laserowe leczenie hemoroidów (LHP)',
    summary:
      'Energia lasera podawana jest od wewnątrz guzka krwawniczego bez wycinania błony śluzowej i bez naruszania zwieraczy. Minimalny ból pozabiegowy i powrót do domu tego samego dnia.',
    highlights: ['Oszczędzenie śluzówki i zwieraczy', 'Chirurgia 1 dnia bez hospitalizacji', 'Szybki powrót do codziennej aktywności'],
  },
  {
    code: 'FiLaC',
    name: 'Laserowe zamknięcie przetoki okołoodbytniczej (FiLaC)',
    summary:
      'Radialne włókno laserowe zamyka kanał przetoki od środka w sposób oszczędzający mięśnie zwieracze — kluczowe dla zachowania pełnej funkcji i uniknięcia rozległych ran.',
    highlights: ['Pełna ochrona mięśni zwieraczy', 'Precyzyjne zamknięcie kanału przetoki', 'Indywidualny plan kontroli gojenia'],
  },
  {
    code: 'SiLaC',
    name: 'Laserowe leczenie torbieli włosowej (SiLaC)',
    summary:
      'Oczyszczenie i laserowa ablacja zatoki pilonidalnej przez minimalne otwory w skórze — bez rozległego wycinania tkanek i wielotygodniowego gojenia otwartej rany.',
    highlights: ['Brak rozległej otwartej rany', 'Szybki powrót do siedzenia i pracy', 'Zabieg w warunkach ambulatoryjnych'],
  },
  {
    code: 'BOTOX / CELOWANE',
    name: 'Leczenie szczeliny odbytu (toksyna botulinowa i protokół zachowawczy)',
    summary:
      'Celowane zniesienie bolesnego skurczu mięśnia zwieracza wewnętrznego poprawia ukrwienie śluzówki i umożliwia spokojne, trwałe wygojenie przewlekłej szczeliny odbytu.',
    highlights: ['Szybkie przerwanie błędnego koła bólu', 'Bezpieczna procedura ambulatoryjna', 'Połączenie z opieką pozabiegową Healing App'],
  },
];

export default function ProktologiaFullPage({ services }: { services: CatalogService[] }) {
  void services;
  return (
    <div
      className="min-h-screen text-[#e6f3f4]"
      style={{
        background: 'radial-gradient(ellipse 85% 55% at 50% 0%, #174b57 0%, #0f3640 45%, #09242c 100%)',
      }}
    >
      <style>{`
        .silk-card-3d {
          background: linear-gradient(155deg, rgba(35, 92, 104, 0.44) 0%, rgba(17, 56, 66, 0.72) 52%, rgba(11, 40, 48, 0.88) 100%);
          border: 1px solid rgba(196, 232, 235, 0.28);
          box-shadow:
            inset 0 1.5px 0 rgba(230, 248, 250, 0.26),
            inset 0 -10px 24px rgba(4, 18, 22, 0.38),
            0 20px 44px -14px rgba(3, 14, 18, 0.68);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }
        .silk-btn-3d {
          background: linear-gradient(180deg, rgba(44, 108, 120, 0.56) 0%, rgba(21, 64, 74, 0.84) 55%, rgba(13, 46, 54, 0.94) 100%);
          border: 1px solid rgba(202, 236, 239, 0.36);
          color: #eaf6f7;
          box-shadow:
            inset 0 1.5px 0 rgba(238, 252, 253, 0.36),
            inset 0 -3px 8px rgba(4, 18, 22, 0.55),
            0 10px 22px -6px rgba(3, 14, 18, 0.72),
            0 2px 5px rgba(3, 14, 18, 0.5);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          transition: transform 0.16s ease, box-shadow 0.18s ease, border-color 0.18s ease, background 0.18s ease;
        }
        .silk-btn-3d:hover {
          transform: translateY(-1.5px);
          border-color: rgba(224, 248, 250, 0.62);
          background: linear-gradient(180deg, rgba(56, 128, 142, 0.68) 0%, rgba(27, 78, 90, 0.9) 55%, rgba(16, 54, 64, 0.96) 100%);
          box-shadow:
            inset 0 1.5px 0 rgba(245, 253, 254, 0.48),
            inset 0 -3px 8px rgba(4, 18, 22, 0.52),
            0 14px 28px -6px rgba(3, 14, 18, 0.8),
            0 0 18px rgba(170, 228, 232, 0.16);
        }
        .silk-btn-3d:active {
          transform: translateY(0.5px);
        }
        .silk-btn-3d.is-active {
          background: linear-gradient(180deg, rgba(64, 144, 158, 0.78) 0%, rgba(30, 88, 100, 0.94) 55%, rgba(18, 60, 70, 0.98) 100%);
          border-color: rgba(225, 248, 250, 0.72);
          box-shadow:
            inset 0 2px 0 rgba(255, 255, 255, 0.48),
            inset 0 -3px 10px rgba(4, 18, 22, 0.5),
            0 12px 26px -6px rgba(3, 14, 18, 0.78),
            0 0 22px rgba(176, 235, 240, 0.24);
        }
      `}</style>
      {/* =====================================================================
          SEKCJA 1: POCZEKALNIA PROKTOLOGII + SAM PRZYCISK APLIKACJI BIOELEKTRYCZNEJ
         ===================================================================== */}
      <section className="relative min-h-[82vh] w-full overflow-hidden flex items-end">
        <img
          src="/assets/proktologia-waiting-room.webp"
          alt="Poczekalnia Poradni Proktologicznej BM Clinic Warszawa o zachodzie słońca"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,40,48,0.18) 0%, rgba(11,40,48,0.36) 52%, rgba(14,52,62,0.90) 90%, #113c47 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-28 pb-12 sm:pb-16 space-y-7">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#bce2e5]/35 bg-[#0e343e]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#cbe9ec] backdrop-blur-md">
              BM CLINIC WARSZAWA · PORADNIA PROKTOLOGICZNA
            </div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-white drop-shadow-md">
              Poradnia Proktologiczna.<br />
              <span className="text-[#bfe4e7]">Spokój i dyskrecja.</span>
            </h1>
          </div>

          <div>
            <a
              href="/bioelektryczna"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 px-8 py-4 text-base sm:text-lg font-extrabold text-slate-950 shadow-[0_14px_38px_-6px_rgba(45,212,191,0.68)] transition hover:scale-[1.02] hover:brightness-105"
            >
              <Sparkles className="h-5 w-5" />
              Uruchom Aplikację Bioelektryczną
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 2: ZAKRES PORADNI PROKTOLOGICZNEJ (INTERAKTYWNE PRZYCISKI 3D) + APLIKACJA OBJAWÓW
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          <ProktologiaScopeInteractive />

          {/* PRZYCISK DO APLIKACJI Z OBJAWAMI — OTWIERANY W NOWYM OKNIE */}
          <div className="lg:col-span-5 silk-card-3d rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#bce2e5]/30 bg-white/8 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#d5eef0]">
                <Activity className="h-3.5 w-3.5" />
                Interaktywna Aplikacja Objawów
              </div>
              <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white">
                Sprawdź swoje objawy krok po kroku
              </h3>
              <p className="text-sm text-[#cde6e8] leading-relaxed">
                Zaznacz objaw, który Cię niepokoi — krwawienie, ból, świąd, guzek lub sączenie — i zapoznaj się z
                możliwymi przyczynami oraz zalecanym pierwszym krokiem.
              </p>
            </div>
            <div className="space-y-3">
              <a
                href="/proktologia/objawy"
                target="_blank"
                rel="noopener noreferrer"
                className="silk-btn-3d is-active w-full inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm sm:text-base font-bold text-white"
              >
                Otwórz aplikację z objawami
                <ExternalLink className="h-4 w-4" />
              </a>
              <p className="text-center text-xs text-[#9ec9cd]">
                Otwiera się w nowym oknie — bez utraty tej strony.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 3: DOBRZE WIDOCZNE ARTYKUŁY PROKTOLOGICZNE
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-[#bce2e5]/15" id="artykuly">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
              <BookOpen className="h-4 w-4" />
              02 · Baza Wiedzy i Artykuły Proktologiczne
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
              Artykuły, które spokojnie wyjaśniają każdy temat
            </h2>
            <p className="text-sm sm:text-base text-[#bddde0]">
              Rzetelne przewodniki napisane prostym językiem — przygotowanie do wizyty, leczenie laserowe, gojenie i
              zdrowie jelit.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#bce2e5]/30 bg-white/8 px-5 py-2.5 text-xs font-semibold text-[#e2f3f4] backdrop-blur-md transition hover:bg-white/14"
          >
            Wszystkie artykuły na blogu
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROKTOLOGIA_ARTICLES.map((art) => (
            <Link
              key={art.slug}
              href={`/blog/${art.slug}`}
              className="group rounded-3xl border border-[#bce2e5]/22 bg-gradient-to-br from-[#194c58]/60 via-[#113943]/75 to-[#0d2d35]/85 p-6 backdrop-blur-md shadow-[0_14px_34px_-12px_rgba(4,18,22,0.5),inset_0_1px_0_rgba(255,255,255,0.14)] flex flex-col justify-between gap-4 transition hover:border-[#cdecef]/45 hover:from-[#205d6b]/70"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                  <span className="rounded-full border border-[#bce2e5]/30 bg-white/8 px-3 py-0.5 text-[#d5eef0]">
                    {art.badge}
                  </span>
                  <span className="text-[#9ec9cd]">{art.readTime}</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-white leading-snug group-hover:text-[#cdecef] transition">
                  {art.title}
                </h3>
                <p className="text-sm text-[#c3e0e3] leading-relaxed">{art.description}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#d5eef0] pt-2">
                Czytaj cały artykuł
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 3: PROTOKOŁY I PROCEDURY LASEROWE
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-[#bce2e5]/15 space-y-10" id="zabiegi">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
            <ShieldCheck className="h-4 w-4" />
            03 · Protokoły i Procedury Laserowe
          </div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
            Proktologia laserowa — kluczowe protokoły leczenia
          </h2>
          <p className="text-sm sm:text-base text-[#bddde0]">
            Nowoczesne, małoinwazyjne procedury jednego dnia oszczędzające mięśnie zwieracze i skracające czas
            powrotu do codziennej aktywności.
          </p>
        </div>

        {/* 4 kluczowe protokoły */}
        <div className="grid gap-5 md:grid-cols-2">
          {LASER_PROTOCOLS.map((proto) => (
            <div
              key={proto.code}
              className="silk-card-3d rounded-3xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/10 border border-[#bce2e5]/30 px-3.5 py-1 text-xs font-bold tracking-wider text-[#e2f3f4]">
                  PROTOKÓŁ · {proto.code}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">{proto.name}</h3>
              <p className="text-sm text-[#cde6e8] leading-relaxed">{proto.summary}</p>
              <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-[#e8f5f6]">
                {proto.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#9fd8dc] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 5: LOKALIZACJA KLINIKI
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-[#bce2e5]/15" id="lokalizacja">
        <div className="rounded-3xl border border-[#bce2e5]/25 bg-gradient-to-br from-[#194c58]/65 via-[#113943]/80 to-[#0c2c34]/90 p-7 sm:p-10 backdrop-blur-xl shadow-[0_18px_42px_-14px_rgba(4,18,22,0.5),inset_0_1px_0_rgba(255,255,255,0.15)] grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
              <MapPin className="h-4 w-4" />
              04 · Lokalizacja i Dojazd
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
              BM Clinic · ul. Targowa 44, Warszawa
            </h2>
            <p className="text-sm sm:text-base text-[#cde6e8] leading-relaxed">
              Gabinet mieści się w samym sercu Pragi-Północ, zaledwie 2 minuty spacerem od stacji{' '}
              <strong className="text-white">Metro Dworzec Wileński (M2)</strong>, z wygodnym dojazdem z centrum
              Warszawy, tramwajami, autobusami oraz dostępnym parkowaniem w bezpośrednim sąsiedztwie.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-2xl border border-[#bce2e5]/25 bg-[#0b2830]/75 p-5 space-y-1.5">
                <div className="text-xs uppercase tracking-wider text-[#9ec9cd]">Adres gabinetu</div>
                <div className="text-lg sm:text-xl font-bold text-white leading-snug">
                  ul. Targowa 44<br />03-733 Warszawa
                </div>
                <div className="text-sm text-[#a8d1d4]">Wejście dyskretne · Parter / winda</div>
              </div>
              <div className="rounded-2xl border border-[#bce2e5]/25 bg-[#0b2830]/75 p-5 space-y-2">
                <div className="text-xs uppercase tracking-wider text-[#9ec9cd]">Rejestracja i kontakt</div>
                <a
                  href="tel:+48510432361"
                  className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold tracking-wide text-white hover:text-[#bfe4e7] transition"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#9fd8dc]" />
                  <span>+48 510 432 361</span>
                </a>
                <a
                  href="mailto:kontakt@bmclinic.co"
                  className="flex items-center gap-2 text-sm sm:text-base font-medium text-[#cde6e8] hover:text-white transition"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9fd8dc]" />
                  <span>kontakt@bmclinic.co</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-[#bce2e5]/25 bg-[#09232b] h-[250px] sm:h-[280px]">
              <iframe
                title="Mapa dojazdu — BM Clinic ul. Targowa 44, Warszawa"
                src="https://www.google.com/maps?q=Targowa+44,+Warszawa&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://maps.google.com/?q=Targowa+44,+Warszawa"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#bce2e5]/30 bg-white/8 px-4 py-3 text-xs font-semibold text-[#e6f5f6] backdrop-blur-md transition hover:bg-white/14"
            >
              Otwórz trasę dojazdu w Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 6: DRYFUJĄCE OPINIE PACJENTÓW (SPÓJNY ELEMENT NA CAŁEJ STRONIE)
         ===================================================================== */}
      <div className="border-t border-[#bce2e5]/15">
        <DriftingPatientReviews
          specialty="proktologia"
          accent="silk"
          title="Opinie pacjentów o dr Janie Bujoku"
          subtitle="Płynnie dryfujące opinie zweryfikowanych pacjentów — najedź kursorem, aby zatrzymać i przeczytać spokojnie."
        />
      </div>

      {/* =====================================================================
          SEKCJA KOŃCOWA: KAFLA „WYBIERZ TERMIN WIZYTY” + STANDARDOWY ZŁOTY PRZYCISK
         ===================================================================== */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pt-6 pb-24">
        <div className="silk-card-3d rounded-3xl p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
              <Calendar className="h-4 w-4" />
              Gabinet (Targowa 44) · Teleporada · ZnanyLekarz.pl
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white">
              Wybierz termin wizyty
            </h2>
            <p className="text-sm sm:text-base text-[#cde6e8] leading-relaxed">
              Zdecyduj, jaka forma konsultacji będzie dla Ciebie najwygodniejsza: wizyta stacjonarna w gabinecie,
              teleporada (400 zł) lub rezerwacja przez ZnanyLekarz.pl.
            </p>
          </div>
          <Link
            href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-[#fde68a]/80 bg-gradient-to-b from-[#facc15] via-[#eab308] to-[#ca8a04] px-6 py-3.5 text-sm sm:text-base font-bold text-[#1a1405] shadow-[0_12px_26px_-6px_rgba(234,179,8,0.52),inset_0_1.5px_0_rgba(255,255,255,0.55)] transition hover:brightness-105 hover:-translate-y-0.5"
          >
            <Calendar className="h-4 w-4" />
            Umów wizytę
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
