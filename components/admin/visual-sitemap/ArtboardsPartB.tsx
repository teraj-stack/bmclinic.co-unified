'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  ParkingCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Train,
  UserCheck,
} from 'lucide-react';
import { MockupPageFrame, MockupSectionHeader } from './MockupShell';

/* ============================================================================
   7. /cennik
   ============================================================================ */
export function CennikArtboard() {
  const [openCat, setOpenCat] = useState<number>(0);

  const groups = [
    {
      title: 'Konsultacje lekarskie i diagnostyka',
      rows: [
        ['Konsultacja medycyny estetycznej z planem terapii', '30 min', '300 zł'],
        ['Konsultacja dermatologiczna + wideodermatoskopia', '35 min', '350 zł'],
        ['Konsultacja flebologiczna z USG Doppler kończyn dolnych', '40 min', '400 zł'],
        ['Konsultacja proktologiczna z delikatną anoskopią', '30 min', '350 zł'],
        ['Teleporada lekarska (kwalifikacja / omówienie wyników)', '20 min', '220 zł'],
      ],
    },
    {
      title: 'Laseroterapia i technologie RF',
      rows: [
        ['Laser pikosekundowy PicoKing — twarz', '35 min', '1 200 zł'],
        ['Laser Tulowy 1927 nm — twarz / przebarwienia', '40 min', '1 100 zł'],
        ['Virtue RF — radiofrekwencja mikroigłowa (twarz)', '50 min', '1 600 zł'],
        ['Zamykanie naczynek / rumienia — policzki + nos', '30 min', '650 zł'],
        ['Zimna Plazma He-Tech — regeneracja i kojenie', '25 min', '450 zł'],
      ],
    },
    {
      title: 'Medycyna estetyczna i biostymulacja',
      rows: [
        ['Biostymulatory tkankowe (polinukleotydy — okolica oka)', '30 min', '850 zł'],
        ['Biostymulacja kolagenowa całej twarzy', '40 min', '1 350 zł'],
        ['Toksyna botulinowa — 1 okolica / 3 okolice', '25 min', '650 / 1 350 zł'],
        ['Mezoterapia lekarska nawilżająco-odbudowująca', '35 min', '750 zł'],
      ],
    },
    {
      title: 'Flebologia, Proktologia i Chirurgia 1-Dnia',
      rows: [
        ['Laserowe leczenie żylaków EVLT (1 kończyna)', '60 min', '4 800 zł'],
        ['CLaCS — zamykanie pajączków (Cryo + Laser)', '45 min', '1 400 zł'],
        ['Laserowe leczenie hemoroidów (LHP 1470 nm)', '45 min', '4 500 zł'],
        ['Chirurgiczne usunięcie znamienia + badanie histopatologiczne', '30 min', '750 zł'],
      ],
    },
  ];

  return (
    <MockupPageFrame activeNav="cennik">
      <section className="bg-[#111A22] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-8 flex items-end justify-between gap-8">
          <MockupSectionHeader
            eyebrow="Przejrzyste zasady"
            title="Kompleksowy cennik zabiegów i pakietów"
            subtitle="Jasne ceny przed rozpoczęciem leczenia. Możliwość płatności kartą, BLIK-iem, online (Przelewy24) oraz w wygodnych ratach 0%."
            dark
          />
          <div className="rounded-2xl border border-[#DFC6A7]/40 bg-[#DFC6A7]/10 px-5 py-4 text-right shrink-0">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC6A7]">Finansowanie</div>
            <div className="text-[18px] font-bold text-white">MediRaty 0% · PayPo</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-8 py-14 space-y-12">
        {/* EXPANDABLE PRICING ACCORDIONS */}
        <div className="space-y-4">
          {groups.map((grp, idx) => {
            const isOpen = openCat === idx;
            return (
              <div key={grp.title} className="rounded-2xl border border-[#E5DFD5] bg-white overflow-hidden shadow-sm">
                <button
                  type="button"
                  data-bm-no-3d="true"
                  onClick={() => setOpenCat(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between px-7 py-5 text-left"
                >
                  <div>
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#8F724D]">
                      0{idx + 1} / KATEGORIA CENOWA
                    </div>
                    <div className="font-[family-name:var(--font-fraunces)] text-[22px] text-[#0F172A]">
                      {grp.title}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#F4F1EA] px-3 py-1 text-[11.5px] font-semibold text-[#475569]">
                      {grp.rows.length} pozycji
                    </span>
                    <ChevronDown className={`h-5 w-5 text-[#8F724D] transition ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>
                {isOpen && (
                  <div className="border-t border-[#EFECE6] divide-y divide-[#F4F1EA] px-7">
                    {grp.rows.map(([name, time, price]) => (
                      <div key={name} className="flex items-center justify-between py-3.5 text-[14px]">
                        <span className="font-medium text-[#1E293B]">{name}</span>
                        <div className="flex items-center gap-8 shrink-0">
                          <span className="text-[12px] text-[#64748B]">{time}</span>
                          <span className="min-w-[96px] text-right font-bold text-[#0F172A]">{price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* PACKAGES */}
        <div className="space-y-6">
          <MockupSectionHeader eyebrow="Pakiety zabiegowe" title="Korzystne terapie łączone i serie" />
          <div className="grid grid-cols-3 gap-6">
            {[
              {
                name: 'Pakiet Przebarwienia & Blask',
                price: '3 060 zł',
                save: 'Oszczędzasz 540 zł',
                items: ['3 × Laser pikosekundowy PicoKing', 'Diagnostyka skóry przed serią', 'Opieka Bezpieczne gojenie w cenie'],
              },
              {
                name: 'Pakiet Lifting Virtue RF',
                price: '4 100 zł',
                save: 'Najczęściej wybierany',
                items: ['3 × Virtue RF twarz + szyja', 'Zimna Plazma He-Tech po każdej sesji', 'Indywidualny plan pielęgnacji SPF'],
              },
              {
                name: 'Pakiet Flebologia Kompleks',
                price: '5 100 zł',
                save: 'Pełna diagnostyka + zabieg',
                items: ['Konsultacja + USG Doppler obu nóg', 'Zabieg laserowy EVLT', 'Kontrola USG po 14 dniach + Bezpieczne gojenie'],
              },
            ].map((pkg, i) => (
              <div
                key={pkg.name}
                className={`rounded-3xl border p-7 flex flex-col justify-between gap-5 ${
                  i === 1
                    ? 'border-[#DFC6A7] bg-[#111A22] text-white shadow-xl'
                    : 'border-[#E5DFD5] bg-white text-[#0F172A] shadow-sm'
                }`}
              >
                <div className="space-y-3">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider ${
                      i === 1 ? 'bg-[#DFC6A7]/20 text-[#DFC6A7]' : 'bg-[#F3EFE8] text-[#8F724D]'
                    }`}
                  >
                    {pkg.save}
                  </span>
                  <h3 className="font-[family-name:var(--font-fraunces)] text-[23px]">{pkg.name}</h3>
                  <div className={`text-[30px] font-bold ${i === 1 ? 'text-[#DFC6A7]' : 'text-[#0F172A]'}`}>
                    {pkg.price}
                  </div>
                  <ul className={`space-y-2 pt-2 text-[13px] ${i === 1 ? 'text-[#CBD5E1]' : 'text-[#475569]'}`}>
                    {pkg.items.map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span
                  data-bm-no-3d="true"
                  className={`block text-center rounded-full py-3 text-[13px] font-bold ${
                    i === 1
                      ? 'bg-gradient-to-r from-[#E4C9A8] via-[#F2DEC6] to-[#D6B180] text-[#14100B]'
                      : 'bg-[#111A22] text-white'
                  }`}
                >
                  Wybierz pakiet ↗
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* INSTALLMENTS */}
        <div className="rounded-2xl border border-[#E5DFD5] bg-white p-6 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#111A22] text-[#DFC6A7]">
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <div className="text-[15px] font-bold text-[#0F172A]">Płatności ratalne MediRaty 0% oraz płatność online</div>
              <div className="text-[13px] text-[#475569]">
                Rozłóż koszt zabiegów laserowych lub flebologicznych na 3, 6 lub 12 wygodnych rat bez ukrytych kosztów.
              </div>
            </div>
          </div>
          <span className="shrink-0 text-[13px] font-bold text-[#8F724D]">Kalkulator rat →</span>
        </div>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   8. /efekty
   ============================================================================ */
export function EfektyArtboard() {
  const [cat, setCat] = useState('all');

  const cases = [
    {
      id: 'c1',
      cat: 'przebarwienia',
      title: 'Redukcja melasmy i przebarwień posłonecznych',
      protocol: 'Laser pikosekundowy PicoKing + protokół Bezpieczne gojenie',
      sessions: '2 sesje w odstępie 4 tygodni',
      doctor: 'dr n. med. Ewa Nowak',
      quote: 'Skóra odzyskała jednolity koloryt bez konieczności ukrywania plam pod ciężkim podkładem.',
      beforeTone: 'from-[#8E6C56] to-[#B68F76]',
      afterTone: 'from-[#E5CBB7] to-[#F3E2D4]',
    },
    {
      id: 'c2',
      cat: 'naczynka',
      title: 'Wyciszenie rumienia i zamknięcie naczynek policzków',
      protocol: 'Laser naczyniowy + Zimna Plazma He-Tech',
      sessions: '2 sesje · bez okresu wyłączenia',
      doctor: 'dr n. med. Ewa Nowak',
      quote: 'Rumień przestał nasilać się przy zmianie temperatur, a cera wygląda spokojnie i świeżo.',
      beforeTone: 'from-[#A55858] to-[#C97B7B]',
      afterTone: 'from-[#EAD4C5] to-[#F5E7DD]',
    },
    {
      id: 'c3',
      cat: 'owal',
      title: 'Zagęszczenie linii żuchwy i poprawa owalu twarzy',
      protocol: 'Virtue RF + biostymulator kolagenowy',
      sessions: '3 sesje co 5 tygodni',
      doctor: 'lek. Karolina Zielińska',
      quote: 'Bardzo naturalny efekt ujędrnienia — rysy pozostały moje, a twarz wygląda młodziej.',
      beforeTone: 'from-[#7A6B62] to-[#A39287]',
      afterTone: 'from-[#DFC8B8] to-[#EFE0D4]',
    },
    {
      id: 'c4',
      cat: 'flebologia',
      title: 'Zamknięcie pajączków i żył siatkowatych kończyn',
      protocol: 'CLaCS (Cryo + Laser + Skleroterapia pod kontrolą USG)',
      sessions: '1 wizyta · powrót do aktywności od razu',
      doctor: 'lek. Jan Bujok',
      quote: 'Pierwszy raz od lat nie czuję ciężkości nóg wieczorem, a efekt estetyczny przerósł oczekiwania.',
      beforeTone: 'from-[#5D6682] to-[#8791B0]',
      afterTone: 'from-[#E3D3C5] to-[#F2E7DD]',
    },
  ];

  const list = cat === 'all' ? cases : cases.filter((c) => c.cat === cat);

  return (
    <MockupPageFrame activeNav="efekty">
      <section className="bg-[#111A22] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-8 flex items-end justify-between gap-6">
          <MockupSectionHeader
            eyebrow="Przypadki kliniczne"
            title="Efekty terapii i naturalne metamorfozy"
            subtitle="Dokumentacja kliniczna pacjentów BM Clinic za ich pisemną zgodą. Efekty terapii są indywidualne i zależą od kwalifikacji lekarskiej."
            dark
          />
          <div className="flex items-center gap-2">
            {[
              ['all', 'Wszystkie'],
              ['przebarwienia', 'Przebarwienia'],
              ['naczynka', 'Naczynka'],
              ['owal', 'Lifting RF'],
              ['flebologia', 'Flebologia'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                data-bm-no-3d="true"
                onClick={() => setCat(id)}
                className={`rounded-full px-4 py-2 text-[12px] font-semibold ${
                  cat === id ? 'bg-[#DFC6A7] text-[#111A22]' : 'border border-white/20 bg-white/5 text-[#CBD5E1]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-8 py-14 space-y-8">
        <div className="grid grid-cols-2 gap-6">
          {list.map((item) => (
            <div key={item.id} className="rounded-3xl border border-[#E5DFD5] bg-white overflow-hidden shadow-sm">
              {/* Styled Before / After split visual */}
              <div className="grid grid-cols-2 h-48 relative">
                <div className={`bg-gradient-to-br ${item.beforeTone} p-4 flex flex-col justify-between text-white`}>
                  <span className="self-start rounded-md bg-black/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
                    PRZED TERAPIĄ
                  </span>
                  <span className="text-[11px] opacity-85">Dokumentacja wyjściowa 3D</span>
                </div>
                <div className={`bg-gradient-to-br ${item.afterTone} p-4 flex flex-col justify-between text-[#1E293B]`}>
                  <span className="self-end rounded-md bg-[#111A22] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#DFC6A7]">
                    PO ZAKOŃCZENIU SERII
                  </span>
                  <span className="self-end text-[11px] font-medium text-[#334155]">Kontrola lekarska</span>
                </div>
                <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white/90" />
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-[family-name:var(--font-fraunces)] text-[22px] text-[#0F172A]">{item.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-2 text-[11.5px]">
                    <span className="rounded-full bg-[#F4F0E8] px-3 py-1 font-semibold text-[#8F724D]">
                      {item.protocol}
                    </span>
                    <span className="rounded-full bg-[#F1F5F9] px-3 py-1 font-medium text-[#334155]">
                      {item.sessions}
                    </span>
                  </div>
                </div>
                <p className="rounded-xl bg-[#FAF9F6] border border-[#EFECE6] p-4 text-[13px] italic text-[#334155]">
                  „{item.quote}”
                </p>
                <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                  <span>Prowadzący: <strong className="text-[#0F172A]">{item.doctor}</strong></span>
                  <span className="inline-flex items-center gap-0.5 text-[#C6A472]">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   9. /baza-wiedzy
   ============================================================================ */
export function BazaWiedzyArtboard() {
  const [topic, setTopic] = useState('all');

  const articles = [
    {
      cat: 'laser',
      tag: 'Laseroterapia',
      title: 'Jak przygotować skórę do serii zabiegów laserowych jesienią i zimą?',
      time: '5 min czytania',
      reviewer: 'dr n. med. Ewa Nowak',
    },
    {
      cat: 'flebologia',
      tag: 'Flebologia',
      title: 'Pajączki na nogach — kiedy to tylko estetyka, a kiedy objaw niewydolności żylnej?',
      time: '6 min czytania',
      reviewer: 'lek. Jan Bujok',
    },
    {
      cat: 'estetyka',
      tag: 'Medycyna estetyczna',
      title: 'Biostymulatory tkankowe vs wypełniacze — jak uzyskać naturalny efekt bez przerysowania',
      time: '7 min czytania',
      reviewer: 'lek. Karolina Zielińska',
    },
    {
      cat: 'proktologia',
      tag: 'Proktologia',
      title: 'Pierwsza wizyta u proktologa krok po kroku — dlaczego nie trzeba się jej obawiać',
      time: '4 min czytania',
      reviewer: 'lek. Jan Bujok',
    },
    {
      cat: 'laser',
      tag: 'Opieka Bezpieczne gojenie',
      title: 'Pierwsze 7 dni po laserze frakcyjnym lub RF — checklista pielęgnacji barierowej',
      time: '5 min czytania',
      reviewer: 'mgr Anna Wiśniewska',
    },
    {
      cat: 'flebologia',
      tag: 'Flebologia',
      title: 'EVLT i CLaCS — porównanie nowoczesnych metod leczenia żylaków i naczynek',
      time: '8 min czytania',
      reviewer: 'lek. Michał Kamiński',
    },
  ];

  const visible = topic === 'all' ? articles : articles.filter((a) => a.cat === topic);

  return (
    <MockupPageFrame activeNav="baza-wiedzy">
      <section className="bg-[#111A22] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-8 space-y-6">
          <MockupSectionHeader
            eyebrow="Baza wiedzy · Edukacja pacjenta"
            title="Rzetelne artykuły pisane i weryfikowane przez lekarzy"
            subtitle="Przewodniki przed zabiegiem, porównania technologii oraz sprawdzone zalecenia rekonwalescencji."
            dark
          />
          {/* FEATURED ARTICLE */}
          <div className="rounded-3xl border border-white/15 bg-white/6 p-7 grid grid-cols-12 gap-8 items-center">
            <div className="col-span-5 overflow-hidden rounded-2xl h-56">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/medycyna-estetyczna-waiting-room.webp?v=4"
                alt="Artykuł wyróżniony"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-7 space-y-3.5">
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC6A7]">
                <span>ARTYKUŁ WYRÓŻNIONY</span>
                <span>·</span>
                <span>7 MIN CZYTANIA</span>
              </div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-[30px] leading-tight text-white">
                Laser pikosekundowy czy tulowy? Jak lekarz dobiera technologię do przebarwień i melasmy
              </h2>
              <p className="text-[14px] leading-relaxed text-[#CBD5E1]">
                Różnice w głębokości działania fali, liczbie sesji oraz bezpieczeństwie dla skóry naczyniowej i
                wrażliwej — praktyczny przewodnik przed konsultacją kwalifikacyjną.
              </p>
              <div className="flex items-center justify-between pt-2">
                <span className="text-[12px] text-[#94A3B8]">Weryfikacja: dr n. med. Ewa Nowak · 12 grudzień 2026</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DFC6A7] px-5 py-2 text-[12.5px] font-bold text-[#111A22]">
                  Czytaj artykuł <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-8 py-12 space-y-8">
        <div className="flex flex-wrap items-center gap-2">
          {[
            ['all', 'Wszystkie tematy'],
            ['laser', 'Laseroterapia'],
            ['estetyka', 'Medycyna estetyczna'],
            ['flebologia', 'Flebologia'],
            ['proktologia', 'Proktologia'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              data-bm-no-3d="true"
              onClick={() => setTopic(id)}
              className={`rounded-full px-4 py-2 text-[12.5px] font-semibold ${
                topic === id
                  ? 'bg-[#111A22] text-[#DFC6A7]'
                  : 'border border-[#E2DDD5] bg-white text-[#334155]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {visible.map((art) => (
            <article
              key={art.title}
              className="rounded-2xl border border-[#E5DFD5] bg-white p-6 shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="rounded-full bg-[#F4F0E8] px-3 py-1 font-bold text-[#8F724D]">{art.tag}</span>
                  <span className="text-[#64748B]">{art.time}</span>
                </div>
                <h3 className="font-[family-name:var(--font-fraunces)] text-[21px] leading-snug text-[#0F172A]">
                  {art.title}
                </h3>
              </div>
              <div className="border-t border-[#F1EDE6] pt-3.5 flex items-center justify-between text-[12px]">
                <span className="text-[#64748B]">{art.reviewer}</span>
                <span className="font-bold text-[#111A22] inline-flex items-center gap-1">
                  Czytaj <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   10. /baza-wiedzy/{artykul}
   ============================================================================ */
export function BazaWiedzyArtykulArtboard() {
  return (
    <MockupPageFrame activeNav="baza-wiedzy">
      <section className="bg-[#111A22] text-white py-12">
        <div className="mx-auto max-w-[1200px] px-8 space-y-4">
          <div className="text-[11.5px] text-[#94A3B8]">
            Baza wiedzy / Laseroterapia / <span className="text-[#DFC6A7]">Laser pikosekundowy czy tulowy?</span>
          </div>
          <h1 className="max-w-4xl font-[family-name:var(--font-fraunces)] text-[42px] leading-[1.12]">
            Laser pikosekundowy czy tulowy? Jak lekarz dobiera technologię do przebarwień i melasmy
          </h1>
          <div className="flex items-center gap-6 text-[12.5px] text-[#CBD5E1] pt-1">
            <span className="inline-flex items-center gap-1.5">
              <UserCheck className="h-4 w-4 text-[#DFC6A7]" /> Weryfikacja: dr n. med. Ewa Nowak (PWZ 5291044)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#DFC6A7]" /> Czas czytania: 7 min
            </span>
            <span>Aktualizacja: grudzień 2026</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-8 py-12 grid grid-cols-12 gap-10 items-start">
        {/* SIDEBAR: TOC + RELATED PROCEDURES */}
        <aside className="col-span-4 space-y-6">
          <div className="rounded-2xl border border-[#E5DFD5] bg-white p-6 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F724D]">
              <BookOpen className="h-4 w-4" /> Spis treści
            </div>
            <ol className="space-y-2 text-[13px] font-medium text-[#334155]">
              <li className="text-[#0F172A] font-bold">1. Rodzaje przebarwień a dobór wiązki</li>
              <li>2. Mechanizm fotoakustyczny PicoKing</li>
              <li>3. Kiedy wygrywa laser tulowy 1927 nm?</li>
              <li>4. Porównanie rekonwalescencji i serii</li>
              <li>5. Ochrona barierowa w Bezpieczne gojenie</li>
            </ol>
          </div>

          <div className="rounded-2xl bg-[#111A22] p-6 text-white space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC6A7]">Powiązane zabiegi</div>
            <div className="space-y-2.5 text-[13px]">
              {[
                ['Laser pikosekundowy PicoKing', 'od 1 200 zł'],
                ['Laser Tulowy 1927 nm', 'od 1 100 zł'],
                ['Diagnostyka skóry 3D', '300 zł'],
              ].map(([name, price]) => (
                <div key={name} className="flex items-center justify-between rounded-xl bg-white/6 px-3.5 py-2.5">
                  <span className="font-medium">{name}</span>
                  <span className="text-[#DFC6A7] font-bold">{price}</span>
                </div>
              ))}
            </div>
            <span className="block text-center rounded-full bg-gradient-to-r from-[#E4C9A8] via-[#F2DEC6] to-[#D6B180] py-2.5 text-[12.5px] font-bold text-[#14100B]">
              Umów kwalifikację skóry ↗
            </span>
          </div>
        </aside>

        {/* LONG-FORM EDITORIAL BODY */}
        <article className="col-span-8 space-y-7 text-[15px] leading-[1.8] text-[#334155]">
          <p className="text-[17px] font-medium text-[#0F172A] leading-relaxed">
            Skuteczne usuwanie przebarwień nie polega na wyborze „najmocniejszego” lasera, lecz na dokładnym
            rozpoznaniu głębokości barwnika (naskórkowego, skórnego lub mieszanego) oraz reaktywności naczyniowej skóry.
          </p>

          <div className="space-y-2">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[28px] text-[#0F172A]">
              1. Mechanizm fotoakustyczny vs termiczny
            </h2>
            <p>
              Laser pikosekundowy PicoKing emituje impulsy trwające bilionowe części sekundy. Dzięki temu barwnik
              rozbijany jest falą fotoakustyczną bez nadmiernego nagrzewania okolicznych komórek — co ma kluczowe
              znaczenie u pacjentów z melasmą wrażliwą na ciepło.
            </p>
          </div>

          <div className="rounded-2xl border-l-4 border-[#C6A472] bg-white p-6 shadow-sm">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F724D] mb-1.5">
              Wskazówka kliniczna BM Clinic
            </div>
            <p className="text-[14px] text-[#1E293B]">
              U pacjentów ze skórą skłonną do przebarwień pozapalnych łączymy delikatną energię pikosekundową z
              wyciszającą Zimną Plazmą He-Tech oraz 15-dniowym protokołem pielęgnacji w aplikacji Bezpieczne gojenie.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#F4F1EA] text-[#0F172A]">
                <tr>
                  <th className="px-4 py-3 font-bold">Parametr</th>
                  <th className="px-4 py-3 font-bold">PicoKing (Pikosekundowy)</th>
                  <th className="px-4 py-3 font-bold">Laser Tulowy 1927 nm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE4]">
                <tr>
                  <td className="px-4 py-3 font-semibold">Główne wskazanie</td>
                  <td className="px-4 py-3">Melasma, głębszy pigment, blizny</td>
                  <td className="px-4 py-3">Przebarwienia powierzchowne, pory</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Rekonwalescencja</td>
                  <td className="px-4 py-3">0–24 h (lekki rumień)</td>
                  <td className="px-4 py-3">2–3 dni (drobne mikrozłuszczanie)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Zalecana seria</td>
                  <td className="px-4 py-3">2–3 zabiegi co 4 tyg.</td>
                  <td className="px-4 py-3">2–4 zabiegi co 4–6 tyg.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* MEDICAL REVIEWER AUTHOR BOX */}
          <div className="rounded-2xl border border-[#E5DFD5] bg-white p-6 flex items-center gap-5 shadow-sm">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#111A22] text-[18px] font-bold text-[#DFC6A7]">
              EN
            </div>
            <div className="space-y-1">
              <div className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0F766E]">
                Zweryfikowano merytorycznie przez lekarza
              </div>
              <div className="text-[16px] font-bold text-[#0F172A]">dr n. med. Ewa Nowak · PWZ 5291044</div>
              <p className="text-[12.5px] text-[#475569] leading-relaxed">
                Specjalista dermatologii i lekarz medycyny estetycznej w BM Clinic Warszawa. Prowadzi kompleksowe
                terapie przebarwień, rumienia oraz laserową odbudowę jakości skóry.
              </p>
            </div>
          </div>
        </article>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   11. /faq
   ============================================================================ */
export function FaqArtboard() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [openIdx, setOpenIdx] = useState<number>(0);

  const items = [
    {
      cat: 'przygotowanie',
      q: 'Jak przygotować się do pierwszej konsultacji medycyny estetycznej lub laseroterapii?',
      a: 'Warto przyjść bez ciężkiego makijażu (lub zmyjemy go na miejscu), zabrać listę przyjmowanych leków oraz informację o zabiegach wykonanych w ostatnich 6 miesiącach.',
    },
    {
      cat: 'przygotowanie',
      q: 'Czy przed wizytą proktologiczną wymagana jest lewatywa?',
      a: 'Nie. Standardowa konsultacja proktologiczna z delikatną anoskopią nie wymaga lewatywy ani specjalnej diety — wystarczy naturalne wypróżnienie i zwykła higiena.',
    },
    {
      cat: 'rezerwacje',
      q: 'Jak mogę zmienić lub odwołać umówiony termin wizyty?',
      a: 'Termin można bezpłatnie przełożyć najpóźniej 24 godziny przed wizytą przez link w wiadomości SMS/e-mail lub telefonicznie w recepcji pod numerem +48 510 432 361.',
    },
    {
      cat: 'bezpieczenstwo',
      q: 'Czy zabiegi laserowe są bolesne i czy stosowane jest znieczulenie?',
      a: 'Komfort pacjenta jest priorytetem. W zależności od procedury stosujemy chłodzenie kontaktowe, krem znieczulający EMLA lub znieczulenie miejscowe.',
    },
    {
      cat: 'bezpieczenstwo',
      q: 'Co zawiera opieka pozabiegowa w aplikacji Bezpieczne gojenie?',
      a: 'Harmonogram pielęgnacji dzień po dniu, instrukcje opatrunkowe, listę objawów prawidłowych i alarmowych oraz szybki kontakt z koordynatorem opieki BM Clinic.',
    },
    {
      cat: 'platnosci',
      q: 'Jakie formy płatności akceptuje klinika i czy dostępne są raty?',
      a: 'Akceptujemy karty płatnicze, BLIK, przelewy online Przelewy24, gotówkę oraz finansowanie ratalne MediRaty 0% i PayPo.',
    },
  ];

  const filtered = items.filter((item) => {
    const matchCat = cat === 'all' || item.cat === cat;
    const q = query.trim().toLowerCase();
    const matchQ = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <MockupPageFrame activeNav="faq">
      <section className="bg-[#111A22] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-8 space-y-6">
          <MockupSectionHeader
            eyebrow="Centrum pomocy pacjenta"
            title="Najczęściej zadawane pytania (FAQ)"
            subtitle="Szybkie, konkretne odpowiedzi na temat przygotowania do wizyty, bezpieczeństwa zabiegów, rezerwacji i płatności."
            dark
          />
          <div className="relative max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Wpisz frazę, np. przygotowanie, znieczulenie, raty, Bezpieczne gojenie..."
              className="w-full rounded-2xl border border-white/20 bg-white/10 py-3.5 pl-11 pr-4 text-[14px] text-white placeholder:text-[#94A3B8] focus:border-[#DFC6A7] focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-8 py-12 space-y-8">
        <div className="flex flex-wrap gap-2">
          {[
            ['all', 'Wszystkie kategorie'],
            ['przygotowanie', 'Przygotowanie do wizyty'],
            ['rezerwacje', 'Rezerwacje'],
            ['bezpieczenstwo', 'Bezpieczeństwo i zabiegi'],
            ['platnosci', 'Płatności i raty'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              data-bm-no-3d="true"
              onClick={() => setCat(id)}
              className={`rounded-full px-4 py-2 text-[12.5px] font-semibold ${
                cat === id ? 'bg-[#111A22] text-[#DFC6A7]' : 'border border-[#E2DDD5] bg-white text-[#334155]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="rounded-2xl border border-[#E5DFD5] bg-white overflow-hidden shadow-sm">
                <button
                  type="button"
                  data-bm-no-3d="true"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-[15px] font-semibold text-[#0F172A]"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-[#8F724D] transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="border-t border-[#F1EDE6] px-6 py-4 text-[14px] leading-relaxed text-[#475569]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-[#111A22] p-7 text-white flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC6A7]">Potrzebujesz pomocy?</div>
            <div className="text-[20px] font-semibold mt-1">Zadzwoń bezpośrednio do recepcji: +48 510 432 361</div>
          </div>
          <span className="rounded-full bg-[#DFC6A7] px-6 py-2.5 text-[13px] font-bold text-[#111A22]">
            Przejdź do kontaktu →
          </span>
        </div>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   12. /kontakt
   ============================================================================ */
export function KontaktArtboard() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [spec, setSpec] = useState('Medycyna Estetyczna & Lasery');
  const [slot, setSlot] = useState('Czwartek · 14:30');
  const [booked, setBooked] = useState(false);

  return (
    <MockupPageFrame activeNav="kontakt">
      <section className="bg-[#111A22] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-8">
          <MockupSectionHeader
            eyebrow="Kontakt i rezerwacja"
            title="Umów wizytę online lub odwiedź nas w Warszawie"
            subtitle="Szybka rezerwacja w 3 prostych krokach, bezpośredni telefon do recepcji oraz wygodny dojazd metrem i samochodem."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-8 py-14 grid grid-cols-12 gap-8 items-start">
        {/* INTERACTIVE 3-STEP BOOKING WIDGET */}
        <div className="col-span-7 rounded-3xl border border-[#E5DFD5] bg-white p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[#EFECE6] pb-4">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#8F724D]">
                Rezerwacja online 24/7
              </div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-[26px] text-[#0F172A]">
                Zarezerwuj termin krok po kroku
              </h2>
            </div>
            <div className="flex items-center gap-2 text-[11.5px] font-bold">
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  data-bm-no-3d="true"
                  onClick={() => {
                    setStep(n as 1 | 2 | 3);
                    setBooked(false);
                  }}
                  className={`h-8 w-8 rounded-full ${
                    step === n ? 'bg-[#111A22] text-[#DFC6A7]' : 'bg-[#F3EFE8] text-[#64748B]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <div className="text-[13px] font-bold text-[#334155]">Krok 1: Wybierz obszar konsultacji</div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Medycyna Estetyczna & Lasery',
                  'Dermatologia i Diagnostyka',
                  'Flebologia + USG Doppler',
                  'Proktologia / Chirurgia 1-Dnia',
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    data-bm-no-3d="true"
                    onClick={() => setSpec(s)}
                    className={`rounded-2xl border p-4 text-left text-[13.5px] font-semibold transition ${
                      spec === s
                        ? 'border-[#111A22] bg-[#111A22] text-[#DFC6A7]'
                        : 'border-[#E5DFD5] bg-[#FAF9F6] text-[#0F172A]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                type="button"
                data-bm-no-3d="true"
                onClick={() => setStep(2)}
                className="rounded-full bg-[#111A22] px-6 py-3 text-[13px] font-bold text-white"
              >
                Dalej: wybierz termin →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-[13px] font-bold text-[#334155]">
                Krok 2: Wybierz dogodną godzinę ({spec})
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  'Środa · 11:00',
                  'Środa · 16:30',
                  'Czwartek · 14:30',
                  'Czwartek · 18:00',
                  'Piątek · 10:15',
                  'Piątek · 15:00',
                ].map((t) => (
                  <button
                    key={t}
                    type="button"
                    data-bm-no-3d="true"
                    onClick={() => setSlot(t)}
                    className={`rounded-xl border px-3 py-3 text-[12.5px] font-semibold ${
                      slot === t
                        ? 'border-[#111A22] bg-[#111A22] text-[#DFC6A7]'
                        : 'border-[#E5DFD5] bg-[#FAF9F6] text-[#1E293B]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  data-bm-no-3d="true"
                  onClick={() => setStep(1)}
                  className="rounded-full border border-[#D8D2C8] px-5 py-2.5 text-[12.5px] font-semibold text-[#334155]"
                >
                  ← Wstecz
                </button>
                <button
                  type="button"
                  data-bm-no-3d="true"
                  onClick={() => setStep(3)}
                  className="rounded-full bg-[#111A22] px-6 py-2.5 text-[13px] font-bold text-white"
                >
                  Dalej: dane pacjenta →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#FAF9F6] border border-[#E5DFD5] p-3.5 text-[12.5px] text-[#334155]">
                Wybrano: <strong>{spec}</strong> · Termin: <strong>{slot}</strong>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Imię i nazwisko"
                  className="rounded-xl border border-[#DDD7CD] px-4 py-3 text-[13.5px]"
                />
                <input
                  type="tel"
                  placeholder="Telefon (+48 ...)"
                  className="rounded-xl border border-[#DDD7CD] px-4 py-3 text-[13.5px]"
                />
              </div>
              <input
                type="email"
                placeholder="Adres e-mail do potwierdzenia i zgód przed zabiegiem"
                className="w-full rounded-xl border border-[#DDD7CD] px-4 py-3 text-[13.5px]"
              />
              <button
                type="button"
                data-bm-no-3d="true"
                onClick={() => setBooked(true)}
                className="w-full rounded-full bg-gradient-to-r from-[#E4C9A8] via-[#F2DEC6] to-[#D6B180] py-3.5 text-[14px] font-bold text-[#14100B]"
              >
                {booked ? '✓ Rezerwacja potwierdzona! Wysłaliśmy SMS i e-mail.' : 'Potwierdź rezerwację wizyty ↗'}
              </button>
            </div>
          )}
        </div>

        {/* CONTACT DETAILS + MAP + PARKING */}
        <div className="col-span-5 space-y-5">
          <div className="rounded-3xl bg-[#111A22] p-7 text-white space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC6A7]">
              Dane kontaktowe kliniki
            </div>
            <div className="space-y-3 text-[13.5px]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#DFC6A7] shrink-0" />
                <div>
                  <div className="font-bold text-white">BM Clinic · ul. Targowa 44</div>
                  <div className="text-[#94A3B8]">03-733 Warszawa · Praga-Północ</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#DFC6A7] shrink-0" />
                <span className="font-bold text-white">+48 510 432 361</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#DFC6A7] shrink-0" />
                <span>kontakt@bujokmedical.pl</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#DFC6A7] shrink-0" />
                <span>Pn–Pt: 08:00 – 20:00 · Sobota: wg grafiku</span>
              </div>
            </div>
          </div>

          {/* STYLIZED WARSAW MAP + ARRIVAL */}
          <div className="rounded-3xl border border-[#E5DFD5] bg-white overflow-hidden shadow-sm">
            <div className="relative h-44 bg-[#172531] p-5 flex flex-col justify-between text-white">
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(#DFC6A7 1px, transparent 1px), linear-gradient(90deg, #DFC6A7 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <span className="relative z-10 self-start rounded-full bg-black/50 px-3 py-1 text-[10.5px] font-bold text-[#DFC6A7]">
                MAPA DOJAZDU · WARSZAWA
              </span>
              <div className="relative z-10 flex items-center gap-2.5 rounded-xl bg-[#111A22]/90 border border-[#DFC6A7]/40 px-4 py-2.5 self-start">
                <MapPin className="h-5 w-5 text-[#DFC6A7]" />
                <div>
                  <div className="text-[12.5px] font-bold">ul. Targowa 44</div>
                  <div className="text-[10.5px] text-[#94A3B8]">52.2512° N, 21.0369° E</div>
                </div>
              </div>
            </div>
            <div className="p-5 space-y-3 text-[12.5px] text-[#475569]">
              <div className="flex items-start gap-2.5">
                <Train className="mt-0.5 h-4 w-4 shrink-0 text-[#8F724D]" />
                <span>
                  <strong className="text-[#0F172A]">Metro M2 Dworzec Wileński</strong> — 2 minuty pieszo (tramwaje 3, 4, 6, 20, 23, 25, 26).
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <ParkingCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8F724D]" />
                <span>
                  <strong className="text-[#0F172A]">Parking dla pacjentów</strong> — strefa miejska przy ul. Targowej oraz podziemny parking Galerii Wileńskiej (180 m).
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MockupPageFrame>
  );
}
