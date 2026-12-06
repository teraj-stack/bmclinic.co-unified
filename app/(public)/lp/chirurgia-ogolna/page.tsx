import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Scissors, ShieldCheck } from 'lucide-react';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import CampaignConversionModule from '@/components/lp/CampaignConversionModule';

export const metadata = {
  title: 'Landing Page: Chirurgia Ogólna 1-Dnia · Znamiona, Rany, Paznokcie | Bujok Medical',
  description:
    'Chirurgia jednego dnia w Bujok Medical: usuwanie znamion z badaniem wycinka, tłuszczaki, kaszaki i wrastające paznokcie bez pobytu w szpitalu.',
};

const CHIR_ITEMS = [
  {
    code: '01',
    title: 'Zmiany skórne (znamię, kaszak)',
    desc: 'Bezpieczne wycięcie chirurgiczne w znieczuleniu miejscowym wraz z badaniem histopatologicznym.',
  },
  {
    code: '02',
    title: 'Wrastający paznokieć i leczenie ran',
    desc: 'Szybka ulga w bólu, plastyka wału paznokciowego oraz sterylne zaopatrzenie trudno gojących się ran.',
  },
  {
    code: '03',
    title: 'Tłuszczaki, ropnie i kontrola gojenia',
    desc: 'Drobne zabiegi jednego dnia bez pobytu w szpitalu oraz spokojna opieka aż do zdjęcia szwów.',
  },
];

export default function LpChirurgiaOgolnaPage() {
  return (
    <div data-category="chirurgia-ogolna" className="relative z-[2] min-h-screen bg-transparent px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="chir-glass-sheet !p-4 sm:!px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Link href="/" className="chir-glow-pill !min-h-[42px] !py-2 !px-4 !text-[13px] whitespace-nowrap shrink-0">
              <ArrowLeft className="h-3.5 w-3.5" />
              Strona główna
            </Link>
            <BujokMonogramLogo variant="light" size="sm" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/uslugi/chirurgia-ogolna" className="chir-glow-pill !min-h-[42px] !py-2 !px-4 !text-[13px] whitespace-nowrap shrink-0">
              Pełna oferta zabiegów →
            </Link>
            <Link
              href="/rezerwacja?serviceId=srv-konsultacja-chirurgiczna"
              className="chir-glow-pill is-primary !min-h-[42px] !py-2 !px-4 !text-[13px] whitespace-nowrap shrink-0"
            >
              <Calendar className="h-3.5 w-3.5" />
              Umów konsultację
            </Link>
          </div>
        </header>

        <section className="chir-glass-sheet p-7 sm:p-11">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-[#2a1d24]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white bg-white/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9a4a2b] shadow-sm">
                <Scissors className="h-3.5 w-3.5" />
                Gabinet Chirurgii Jednego Dnia
              </span>
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal leading-tight text-[#2a1d24]">
                Drobne zabiegi, <em className="not-italic text-[#b85b3a]">realna ulga.</em>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#6c535f] max-w-xl">
                Bezbolesne usuwanie zmian skórnych i podskórnych w znieczuleniu miejscowym — bez szpitala i z szybkim powrotem do domu.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/uslugi/chirurgia-ogolna" className="chir-glow-pill is-primary !px-6 !py-3.5 !text-sm">
                  Zobacz zabiegi <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/rezerwacja?serviceId=srv-konsultacja-chirurgiczna" className="chir-glow-pill !px-6 !py-3.5 !text-sm">
                  <Calendar className="h-4 w-4" />
                  Zarezerwuj termin
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[26px] border-2 border-white/90 shadow-2xl aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/img_006_92a33585a99d.webp"
                  alt="Gabinet Chirurgii Ambulatoryjnej Bujok Medical"
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, rgba(255,248,243,0.12) 0%, rgba(124,45,24,0.48) 100%)',
                  }}
                />
                <div className="pointer-events-none absolute bottom-3 left-3 right-3 rounded-full border border-white/40 bg-[#4a281d]/75 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-semibold text-white text-center">
                  Zabiegi ambulatoryjne 1-dnia · Znieczulenie miejscowe
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {CHIR_ITEMS.map((item) => (
            <div key={item.code} className="chir-steel-panel rounded-[24px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <span className="inline-block rounded-full bg-white/85 border border-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a4a2b]">
                  Procedura {item.code}
                </span>
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#2a1d24]">
                  {item.title}
                </h2>
                <p className="text-xs leading-relaxed text-[#6c535f]">{item.desc}</p>
              </div>
              <Link href="/uslugi/chirurgia-ogolna" className="chir-glow-pill w-fit !text-xs">
                Otwórz szczegóły <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </section>

        <section id="pytania" className="chir-glass-sheet p-6 sm:p-8 space-y-5 text-[#2a1d24]">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#e5c4b2]/55 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9a4a2b]">
                Chirurgia Ogólna 1-Dnia · Najczęstsze pytania pacjentów (FAQ)
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-[#2a1d24]">
                Pytania przed drobnym zabiegiem
              </h2>
            </div>
            <Link href="/faq?dziedzina=chirurgia" className="chir-glow-pill !min-h-[42px] !py-2 !px-4 !text-[13px] whitespace-nowrap shrink-0">
              Pytania: Chirurgia (FAQ) →
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              ["Czy chirurgiczne usunięcie znamienia, tłuszczaka lub wrastającego paznokcia boli?", "Sam zabieg jest bezbolesny dzięki znieczuleniu miejscowemu — odczuwalne bywa tylko krótkie ukłucie na początku i delikatny dotyk. Po ustąpieniu znieczulenia przez pierwsze 24–48 godzin może pojawić się łagodna tkliwość rany. Z łatwością łagodzą ją standardowe leki przeciwbólowe dostępne bez recepty."],
              ["Kiedy po wycięciu zmiany można myć i moczyć zszytą ranę?", "Świeżo zszytej rany nie należy moczyć przez pierwsze 5–7 dni, aż naskórek szczelnie zasklepi linię cięcia. Pod prysznicem ranę zabezpiecz jałowym opatrunkiem wodoszczelnym. Jeśli opatrunek się zamoczy, od razu zmień go na suchy i zdezynfekuj okolicę szwów."],
              ["Po ilu dniach zdejmuje się szwy i czy zostaje duża blizna?", "Szwy na twarzy i szyi zdejmuje się zwykle po 4–7 dniach, na tułowiu i kończynach po 7–14 dniach, a przy wrastającym paznokciu po 7–14 dniach (o ile nie użyto szwów rozpuszczalnych). Świeża blizna jest początkowo różowa, ale w ciągu kilku miesięcy wyraźnie blednie i mięknie. Po zagojeniu warto stosować żele silikonowe i krem z filtrem UV."],
              ["Jak długo czeka się na wynik badania histopatologicznego po usunięciu znamienia?", "Każde wycięte chirurgicznie znamię skórne lub niepokojąca zmiana trafia rutynowo do badania histopatologicznego, aby potwierdzić jej łagodny charakter. Na gotowy wynik czeka się zazwyczaj od 2 do 3 tygodni. Po otrzymaniu opisu lekarz omawia go z pacjentem."],
              ["Kiedy trzeba zbadać lub wyciąć pieprzyk (zasada ABCDE)?", "Pilnej oceny dermatoskopowej i ewentualnego wycięcia wymagają znamiona wykazujące cechy ABCDE: asymetrię, nierówne lub poszarpane brzegi oraz niejednolity kolor. Niepokój powinny wzbudzić też średnica powyżej 6 mm i szybka zmiana wyglądu, swędzenie lub krwawienie. Takie pieprzyki najlepiej zbadać u lekarza bez zwłoki."],
              ["Tłuszczak czy kaszak — kiedy wskazane jest usunięcie zmiany podskórnej?", "Zmianę podskórną warto usunąć chirurgicznie, gdy wyraźnie się powiększa lub powoduje ucisk i dyskomfort pod ubraniem. Wskazaniem są również nawracające stany zapalne, częste przy kaszakach, oraz wszelkie wątpliwości diagnostyczne. Zabieg trwa kilkanaście minut w znieczuleniu miejscowym."],
            ].map(([q, a]) => (
              <details key={q} className="group bm-faq-item chir-steel-panel rounded-[18px] p-4 transition open:!border-[#9cd896] open:ring-2 open:ring-[#cdeec7]/80 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-[#2a1d24]">
                  <span>{q}</span>
                  <span className="shrink-0 text-xs font-bold text-[#9a4a2b] group-open:rotate-180 transition">⌄</span>
                </summary>
                <p className="mt-3 rounded-xl border border-[#b8e5b2] bg-[#f0faed] px-3.5 py-2.5 text-xs leading-relaxed text-[#2c4230]">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <SafetyClearanceShield specialty="chirurgia-ogolna" compact />

        <CampaignConversionModule
          specialty="chirurgia"
          serviceId="srv-konsultacja-chirurgiczna"
          serviceName="Konsultacja chirurgiczna"
          pricePln={270}
          variant="light"
        />

        <div className="chir-glass-sheet p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#2a1d24]">
            <ShieldCheck className="h-5 w-5 text-[#b85b3a] shrink-0" />
            <span>
              <strong>Pełne bezpieczeństwo:</strong> badania histopatologiczne i checklista opieki pozabiegowej w Strefie Pacjenta.
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/strefa-pacjenta" className="chir-glow-pill">
              Strefa Pacjenta
            </Link>
            <Link href="/uslugi/chirurgia-ogolna" className="chir-glow-pill is-primary">
              <CheckCircle2 className="h-4 w-4" />
              Przejdź do Chirurgii →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
