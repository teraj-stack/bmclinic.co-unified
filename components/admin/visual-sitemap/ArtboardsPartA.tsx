'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { MockupPageFrame, MockupSectionHeader } from './MockupShell';

/* ============================================================================
   1. bmclinic.co (Home)
   ============================================================================ */
export function HomeArtboard() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  const faqs = [
    {
      q: 'Czy przed zabiegiem laserowym lub estetycznym odbywa się konsultacja lekarska?',
      a: 'Tak. Każdy plan terapii w BM Clinic rozpoczynamy od szczegółowej diagnostyki skóry i kwalifikacji lekarskiej, wykluczającej przeciwwskazania oraz dobierającej bezpieczne parametry urządzenia.',
    },
    {
      q: 'Ile trwa standardowa wizyta konsultacyjna i czy mogę wykonać zabieg tego samego dnia?',
      a: 'Konsultacja trwa 30–40 minut. W przypadku braku przeciwwskazań i dostępności urządzenia wiele procedur (np. zamykanie naczynek, biostymulatory, drobne zabiegi) można przeprowadzić podczas tej samej wizyty.',
    },
    {
      q: 'Jak wygląda opieka po zabiegu w BM Clinic?',
      a: 'Każdy pacjent otrzymuje pisemne zalecenia pozabiegowe oraz dostęp do dedykowanej aplikacji Bezpieczne gojenie z harmonogramem pielęgnacji i bezpośrednim kontaktem z zespołem kliniki.',
    },
  ];

  return (
    <MockupPageFrame activeNav="home">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/sky-lobby-hero.webp"
          alt="BM Clinic Warszawa — recepcja"
          className="absolute inset-0 h-full w-full object-cover opacity-42"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(11,18,27,0.95) 0%, rgba(15,23,42,0.82) 52%, rgba(15,23,42,0.35) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-12 items-center gap-8 px-8 py-20">
          <div className="col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DFC6A7]/40 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F1DEC4] backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              BM Clinic Warszawa · Medycyna Estetyczna i Zabiegowa
            </div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-[56px] font-medium leading-[1.06] tracking-tight text-white">
              Medycyna estetyczna
              <br />
              <span className="text-[#DFC6A7]">w nowej perspektywie.</span>
            </h1>
            <p className="max-w-xl text-[16px] leading-relaxed text-[#D8E1EC]">
              Łączymy wiedzę lekarzy specjalistów, 11 certyfikowanych systemów laserowych oraz spokojną,
              dyskretna opiekę pozabiegową Bezpieczne gojenie. Naturalne rezultaty oparte na diagnostyce, bez pośpiechu.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <span
                data-bm-no-3d="true"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E4C9A8] via-[#F2DEC6] to-[#D6B180] px-7 py-3.5 text-[14px] font-bold text-[#14100B] shadow-lg"
              >
                Umów konsultację lekarską
                <ArrowUpRight className="h-4 w-4" />
              </span>
              <span
                data-bm-no-3d="true"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[14px] font-semibold text-white backdrop-blur"
              >
                Poznaj ofertę zabiegów
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <div className="grid grid-cols-3 gap-6 border-t border-white/15 pt-6">
              <div>
                <div className="text-[26px] font-bold text-[#DFC6A7]">4.98 / 5</div>
                <div className="text-[12px] text-[#94A3B8]">Zweryfikowane opinie ZnanyLekarz</div>
              </div>
              <div>
                <div className="text-[26px] font-bold text-white">11 systemów</div>
                <div className="text-[12px] text-[#94A3B8]">Lasery medyczne FDA &amp; CE</div>
              </div>
              <div>
                <div className="text-[26px] font-bold text-white">100%</div>
                <div className="text-[12px] text-[#94A3B8]">Kwalifikacja i nadzór lekarski</div>
              </div>
            </div>
          </div>

          <div className="col-span-5">
            <div className="rounded-3xl border border-white/20 bg-[#111C26]/85 p-6 backdrop-blur-xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFC6A7]">
                  Szybka ścieżka pacjenta
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  Terminy w tym tygodniu
                </span>
              </div>
              <div className="space-y-2.5">
                {[
                  ['Diagnostyka skóry i plan terapii', '30 min · 300 zł'],
                  ['Laseroterapia (PicoKing / Tulowy / RF)', '35–50 min · od 950 zł'],
                  ['Flebologia z USG Doppler kończyn', '40 min · 400 zł'],
                  ['Konsultacja proktologiczna i chirurgia', '30 min · 350 zł'],
                ].map(([label, meta]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[13px]"
                  >
                    <span className="font-medium text-white">{label}</span>
                    <span className="text-[11.5px] font-semibold text-[#DFC6A7]">{meta}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[#DFC6A7]/30 bg-[#DFC6A7]/10 p-3.5 text-[12px] text-[#F1DEC4]">
                ul. Targowa 44, Warszawa · Recepcja bezpośrednia: <strong>+48 510 432 361</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALTIES */}
      <section className="mx-auto max-w-[1200px] px-8 py-16 space-y-10">
        <div className="flex items-end justify-between">
          <MockupSectionHeader
            eyebrow="01 / Przestrzenie kliniki"
            title="Cztery wyspecjalizowane filary opieki"
            subtitle="Każdy obszar kliniczny dysponuje własnym zapleczem diagnostycznym, salą zabiegową i dedykowanym zespołem."
          />
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8F724D]">
            Pełny katalog usług <ArrowRight className="h-4 w-4" />
          </span>
        </div>

        <div className="grid grid-cols-4 gap-5">
          {[
            {
              num: '01',
              title: 'Medycyna Estetyczna',
              desc: 'Biostymulatory, terapia owalu twarzy, mezoterapia lekarska i naturalna odnowa skóry.',
              img: '/assets/medycyna-estetyczna-waiting-room.webp?v=4',
            },
            {
              num: '02',
              title: 'Laseroterapia & RF',
              desc: 'PicoKing, laser tulowy 1927 nm, Virtue RF, redukcja przebarwień, naczynek i blizn.',
              img: '/assets/flebologia-waiting-room.webp?v=4',
            },
            {
              num: '03',
              title: 'Proktologia Laserowa',
              desc: 'Dyskretna diagnostyka anoskopowa oraz małoinwazyjne zabiegi LHP, FiLaC i SiLaC.',
              img: '/assets/proktologia-waiting-room.webp?v=4',
            },
            {
              num: '04',
              title: 'Chirurgia 1-Dnia',
              desc: 'Usuwanie znamion z histopatologią, tłuszczaki, wrastające paznokcie i leczenie ran.',
              img: '/assets/chirurgia-waiting-room.webp?v=4',
            },
          ].map((card) => (
            <div
              key={card.num}
              className="group relative h-[320px] overflow-hidden rounded-2xl bg-[#111922] text-white shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={card.img} alt={card.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081018] via-[#081018]/45 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 space-y-1.5">
                <div className="text-[10px] font-bold tracking-[0.2em] text-[#DFC6A7]">{card.num} / SPECJALIZACJA</div>
                <h3 className="font-[family-name:var(--font-fraunces)] text-[22px] font-medium leading-tight">
                  {card.title}
                </h3>
                <p className="text-[12px] leading-relaxed text-[#E2E8F0]">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DIFFERENTIATORS */}
      <section className="bg-white py-16 border-y border-[#E9E4DC]">
        <div className="mx-auto max-w-[1200px] px-8 space-y-10">
          <MockupSectionHeader
            eyebrow="02 / Standard BM Clinic"
            title="Dlaczego pacjenci wybierają naszą klinikę"
          />
          <div className="grid grid-cols-4 gap-5">
            {[
              {
                icon: Stethoscope,
                title: 'Wyłącznie kwalifikacja lekarska',
                desc: 'Każdą terapię poprzedza badanie, analiza wskazań oraz ocena bezpieczeństwa medycznego.',
              },
              {
                icon: Cpu,
                title: 'Certyfikowane technologie CE/FDA',
                desc: 'Pracujemy na oryginalnych platformach laserowych i diagnostycznych najnowszej generacji.',
              },
              {
                icon: HeartPulse,
                title: 'Aplikacja Bezpieczne gojenie',
                desc: 'Prowadzimy pacjenta dzień po dniu w okresie rekonwalescencji ze wsparciem kliniki.',
              },
              {
                icon: ShieldCheck,
                title: 'Tarcza Dobrego Wyniku',
                desc: 'Jeśli badanie jest prawidłowe, otwarcie informujemy, że zabieg nie jest potrzebny.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#EAE5DD] bg-[#FAF9F6] p-6 space-y-3"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#111A22] text-[#DFC6A7]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-[15.5px] font-bold text-[#0F172A]">{item.title}</h3>
                <p className="text-[13px] leading-relaxed text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST & REVIEWS + TEAM PREVIEW */}
      <section className="mx-auto max-w-[1200px] px-8 py-16 space-y-14">
        <div className="space-y-8">
          <MockupSectionHeader
            eyebrow="03 / Zaufanie pacjentów"
            title="Zweryfikowane opinie po leczeniu"
          />
          <div className="grid grid-cols-3 gap-5">
            {[
              {
                name: 'Katarzyna M.',
                proc: 'Laser tulowy · Przebarwienia',
                text: 'Niesamowity spokój od pierwszego kroku. Lekarz dokładnie omówił stan skóry, dobrał delikatną serię i już po 2 sesjach melasma jest praktycznie niewidoczna.',
              },
              {
                name: 'Tomasz W.',
                proc: 'Flebologia · USG Doppler & EVLT',
                text: 'Konkretne badanie bez naciągania na niepotrzebne procedury. Zabieg laserowy przebiegł komfortowo, a aplikacja Bezpieczne gojenie świetnie prowadziła mnie po wizycie.',
              },
              {
                name: 'Anna K.',
                proc: 'Virtue RF · Lifting twarzy',
                text: 'Efekt jest całkowicie naturalny — znajomi pytają, czy wróciłam z urlopu. Pełna dyskrecja, piękne wnętrza i świetny kontakt z rejestracją.',
              },
            ].map((rev) => (
              <div key={rev.name} className="rounded-2xl border border-[#E7E2D9] bg-white p-6 shadow-sm space-y-3">
                <div className="flex items-center gap-1 text-[#C6A472]">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-[13.5px] leading-relaxed text-[#334155]">„{rev.text}”</p>
                <div className="border-t border-[#F1EDE6] pt-3">
                  <div className="text-[13px] font-bold text-[#0F172A]">{rev.name}</div>
                  <div className="text-[11.5px] text-[#8F724D]">{rev.proc} · Zweryfikowano</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TEAM SHORTCUT */}
        <div className="rounded-3xl bg-[#111A22] p-10 text-white grid grid-cols-12 gap-8 items-center">
          <div className="col-span-5 space-y-4">
            <MockupSectionHeader
              eyebrow="04 / Zespół lekarski"
              title="Doświadczenie, które daje spokój"
              subtitle="Zespół prowadzony przez lek. Jana Bujoka — chirurga, flebologa i proktologa, we współpracy z lekarzami medycyny estetycznej i dermatologii."
              dark
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DFC6A7]/50 px-5 py-2.5 text-[13px] font-semibold text-[#F1DEC4]">
              Poznaj cały zespół (PWZ) <ArrowRight className="h-4 w-4" />
            </span>
          </div>
          <div className="col-span-7 grid grid-cols-3 gap-4">
            {[
              { name: 'lek. Jan Bujok', role: 'Chirurgia · Flebologia · Proktologia', pwz: 'PWZ 4182903' },
              { name: 'dr n. med. Ewa Nowak', role: 'Dermatologia · Laseroterapia', pwz: 'PWZ 5291044' },
              { name: 'lek. Karolina Zielińska', role: 'Medycyna Estetyczna · Biostymulacja', pwz: 'PWZ 6048219' },
            ].map((doc) => (
              <div key={doc.name} className="rounded-2xl border border-white/15 bg-white/5 p-5 space-y-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#DFC6A7]/30 to-[#8F724D]/20 text-[18px] font-bold text-[#F1DEC4] border border-[#DFC6A7]/40">
                  {doc.name
                    .split(' ')
                    .slice(-2)
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <div className="text-[14px] font-bold text-white">{doc.name}</div>
                  <div className="text-[11.5px] text-[#CBD5E1] mt-0.5">{doc.role}</div>
                  <div className="text-[10.5px] font-mono text-[#DFC6A7] mt-1">{doc.pwz}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ PREVIEW */}
        <div className="grid grid-cols-12 gap-10 items-start">
          <div className="col-span-4 space-y-4">
            <MockupSectionHeader
              eyebrow="05 / Najczęstsze pytania"
              title="Spokojne odpowiedzi przed wizytą"
              subtitle="Zebraliśmy najważniejsze pytania dotyczące przygotowania, komfortu badania oraz rezerwacji."
            />
          </div>
          <div className="col-span-8 space-y-3">
            {faqs.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="rounded-2xl border border-[#E5DFD5] bg-white overflow-hidden">
                  <button
                    type="button"
                    data-bm-no-3d="true"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-[14.5px] font-semibold text-[#0F172A]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-[#8F724D] transition ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && (
                    <div className="border-t border-[#F1EDE6] px-6 py-4 text-[13.5px] leading-relaxed text-[#475569]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   2. /o-klinice
   ============================================================================ */
export function OKliniceArtboard() {
  return (
    <MockupPageFrame activeNav="o-klinice">
      {/* HERO */}
      <section className="bg-[#111A22] text-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-12 items-center gap-10 px-8 py-16">
          <div className="col-span-6 space-y-5">
            <MockupSectionHeader
              eyebrow="O klinice · BM Clinic Warszawa"
              title="Medycyna oparta na spokoju, dowodach i precyzji"
              subtitle="Stworzyliśmy miejsce, w którym nowoczesna technologia laserowa i chirurgia ambulatoryjna spotykają się z butikowym komfortem oraz rzetelną rozmową lekarską."
              dark
            />
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <div className="text-[22px] font-bold text-[#DFC6A7]">2014</div>
                <div className="text-[12px] text-[#CBD5E1]">Początek praktyki klinicznej założyciela</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <div className="text-[22px] font-bold text-[#DFC6A7]">14 000+</div>
                <div className="text-[12px] text-[#CBD5E1]">Przeprowadzonych konsultacji i procedur</div>
              </div>
            </div>
          </div>
          <div className="col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl h-[340px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/sky-lobby-hero.webp"
                alt="Recepcja BM Clinic Warszawa"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STANDARDS */}
      <section className="mx-auto max-w-[1200px] px-8 py-16 space-y-10">
        <MockupSectionHeader
          eyebrow="Standardy medyczne"
          title="Bezpieczeństwo potwierdzone procedurami"
          subtitle="Działamy jako zarejestrowany podmiot leczniczy zgodnie z polskimi i europejskimi wymogami sanitarno-epidemiologicznymi."
        />
        <div className="grid grid-cols-3 gap-6">
          {[
            {
              title: 'Sterylność klasy szpitalnej',
              desc: 'Autoklawy klasy B, jednorazowe narzędzia zabiegowe i pełna kontrola biologiczna każdego cyklu.',
            },
            {
              title: 'EBM — Medycyna oparta na faktach',
              desc: 'Stosujemy wyłącznie protokoły potwierdzone badaniami klinicznymi i rekomendacjami towarzystw lekarskich.',
            },
            {
              title: 'Ciągłość opieki Bezpieczne gojenie',
              desc: 'Po zabiegu pacjent nie zostaje sam — prowadzi go dedykowany harmonogram gojenia i opieka zespołu.',
            },
          ].map((s, idx) => (
            <div key={s.title} className="rounded-2xl border border-[#E6E0D6] bg-white p-6 space-y-3 shadow-sm">
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#8F724D]">STANDARD 0{idx + 1}</div>
              <h3 className="text-[18px] font-bold text-[#0F172A]">{s.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-[#475569]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="bg-white border-y border-[#E8E2D9] py-16">
        <div className="mx-auto max-w-[1200px] px-8 space-y-10">
          <MockupSectionHeader
            eyebrow="Park technologiczny"
            title="Nowoczesny sprzęt i certyfikowane lasery"
          />
          <div className="grid grid-cols-3 gap-5">
            {[
              ['PicoKing 755 / 1064 nm', 'Laser pikosekundowy', 'Przebarwienia, melasma, blizny potrądzikowe, odmładzanie bez rekonwalescencji.'],
              ['Laser Tulowy 1927 nm', 'Odbudowa naskórka', 'Wyrównanie kolorytu, redukcja porów i fotouszkodzeń posłonecznych.'],
              ['Virtue RF', 'Radiofrekwencja mikroigłowa', 'Precyzyjne zagęszczanie skóry, lifting owalu twarzy i okolicy oka.'],
              ['Laser Diodowy 1470 nm', 'Flebologia & Proktologia', 'Małoinwazyjne zabiegi EVLT, LHP, FiLaC i SiLaC z minimalnym bólem.'],
              ['Zimna Plazma He-Tech', 'Regeneracja & Akceleracja', 'Sterylizacja, wyciszenie stanów zapalnych i przyspieszenie gojenia tkanek.'],
              ['USG Doppler wysokiej rozdzielczości', 'Diagnostyka naczyń', 'Mapowanie układu żylnego i kwalifikacja do zabiegów naczyniowych.'],
            ].map(([name, tag, desc]) => (
              <div key={name} className="rounded-2xl border border-[#EAE4DB] bg-[#FAF9F6] p-5 space-y-2">
                <span className="inline-block rounded-full bg-[#111A22] px-3 py-1 text-[10.5px] font-semibold text-[#DFC6A7]">
                  {tag}
                </span>
                <h3 className="text-[16px] font-bold text-[#0F172A]">{name}</h3>
                <p className="text-[13px] leading-relaxed text-[#475569]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERIOR GALLERY & CERTIFICATES */}
      <section className="mx-auto max-w-[1200px] px-8 py-16 space-y-12">
        <MockupSectionHeader
          eyebrow="Wnętrza kliniki"
          title="Cztery wyciszone strefy zaprojektowane dla komfortu"
        />
        <div className="grid grid-cols-4 gap-4">
          {[
            ['Recepcja główna', '/assets/sky-lobby-hero.webp'],
            ['Strefa Estetyki', '/assets/medycyna-estetyczna-waiting-room.webp?v=4'],
            ['Strefa Flebologii', '/assets/flebologia-waiting-room.webp?v=4'],
            ['Strefa Proktologii', '/assets/proktologia-waiting-room.webp?v=4'],
          ].map(([caption, src]) => (
            <div key={caption} className="overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={caption} className="h-48 w-full object-cover" />
              <div className="px-4 py-3 text-[13px] font-semibold text-[#0F172A]">{caption}</div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#DFC6A7]/50 bg-[#111A22] p-8 text-white flex items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC6A7]">
              <Award className="h-4 w-4" /> Certyfikaty i akredytacje
            </div>
            <div className="text-[20px] font-semibold">
              Certyfikowane urządzenia medyczne FDA / CE · Polskie Towarzystwo Flebologiczne · Polskie Towarzystwo Chirurgii
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-[#DFC6A7]/50 px-5 py-2.5 text-[12.5px] font-semibold text-[#F1DEC4]">
            Zobacz dokumenty kliniki
          </span>
        </div>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   3. /oferta
   ============================================================================ */
export function OfertaArtboard() {
  const categories = [
    {
      num: '01',
      title: 'Medycyna estetyczna',
      count: '14 procedur',
      from: 'od 700 zł',
      desc: 'Biostymulatory tkankowe, toksyna botulinowa, mezoterapia lekarska, odbudowa okolicy oka i naturalna wolumetria.',
      items: ['Stymulatory tkankowe (polinukleotydy)', 'Redukcja zmarszczek mimicznych', 'Rewitalizacja okolicy oka', 'Lifting bez skalpela'],
    },
    {
      num: '02',
      title: 'Laseroterapia i technologie RF',
      count: '11 systemów',
      from: 'od 650 zł',
      desc: 'Precyzyjne usuwanie przebarwień, melasmy, rumienia, blizn potrądzikowych oraz niechirurgiczne zagęszczanie skóry.',
      items: ['Laser pikosekundowy PicoKing', 'Laser tulowy 1927 nm', 'Radiofrekwencja Virtue RF', 'Zimna Plazma He-Tech'],
    },
    {
      num: '03',
      title: 'Dermatologia i diagnostyka skóry',
      count: '9 procedur',
      from: 'od 300 zł',
      desc: 'Wideodermatoskopia znamion, diagnostyka fototypu i barierowości skóry, leczenie trądziku, rumienia i łysienia.',
      items: ['Komputerowa analiza skóry 3D', 'Wideodermatoskopia znamion', 'Leczenie trądziku różowatego', 'Terapia skóry głowy'],
    },
    {
      num: '04',
      title: 'Kosmetologia lekarska',
      count: '8 procedur',
      from: 'od 420 zł',
      desc: 'Zabiegi wspierające bariery naskórkowe, peelingi medyczne, protokoły przygotowujące i regenerujące po laseroterapii.',
      items: ['Peelingi medyczne celowane', 'Protokół akceleracji gojenia', 'Oczyszczanie wodorowe medyczne', 'Terapia nawilżająco-kojąca'],
    },
    {
      num: '05',
      title: 'Flebologia · Proktologia · Chirurgia 1-Dnia',
      count: '16 procedur',
      from: 'od 350 zł',
      desc: 'USG Doppler żył, EVLT, CLaCS, laserowe leczenie hemoroidów (LHP) i przetok (FiLaC) oraz drobna chirurgia ambulatoryjna.',
      items: ['USG Doppler & leczenie żylaków EVLT', 'CLaCS — zamykanie pajączków', 'Proktologia laserowa LHP / FiLaC', 'Usuwanie znamion i tłuszczaków'],
    },
  ];

  return (
    <MockupPageFrame activeNav="oferta">
      <section className="bg-[#111A22] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-8 flex items-end justify-between gap-8">
          <MockupSectionHeader
            eyebrow="Katalog usług · BM Clinic"
            title="Kompleksowa oferta zabiegów medycznych i estetycznych"
            subtitle="Wybierz kategorię, aby zapoznać się ze szczegółowymi procedurami, czasem trwania, przygotowaniem oraz przejrzystym cennikiem."
            dark
          />
          <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-right shrink-0">
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#DFC6A7]">Pełna diagnostyka</div>
            <div className="text-[22px] font-bold text-white">58 procedur lekarskich</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-8 py-14 space-y-6">
        <div className="grid grid-cols-2 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={cat.num}
              className={`rounded-3xl border border-[#E5DFD5] bg-white p-7 shadow-sm flex flex-col justify-between gap-5 ${
                idx === 4 ? 'col-span-2 bg-gradient-to-r from-[#FFFFFF] to-[#F5F2EB]' : ''
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#F3EFE8] px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#8F724D]">
                    {cat.num} / KATEGORIA · {cat.count.toUpperCase()}
                  </span>
                  <span className="text-[14px] font-bold text-[#0F172A]">{cat.from}</span>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-fraunces)] text-[28px] font-medium text-[#0F172A]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#475569]">{cat.desc}</p>
                </div>
                <div className={`grid ${idx === 4 ? 'grid-cols-4' : 'grid-cols-2'} gap-2.5 pt-1`}>
                  {cat.items.map((it) => (
                    <div
                      key={it}
                      className="flex items-center gap-2 rounded-xl border border-[#ECE7DF] bg-[#FAF9F6] px-3.5 py-2.5 text-[12.5px] font-medium text-[#1E293B]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                      <span>{it}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[#F0ECE4] pt-4">
                <span className="text-[12.5px] text-[#64748B]">Kwalifikacja lekarska przed każdym zabiegiem</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111A22] px-5 py-2.5 text-[12.5px] font-semibold text-white">
                  Przejdź do kategorii <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Diagnostic Banner */}
        <div className="rounded-3xl bg-[#111A22] p-8 text-white flex items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC6A7]">
              Nie wiesz, jaki zabieg wybrać?
            </div>
            <h3 className="font-[family-name:var(--font-fraunces)] text-[26px]">
              Zacznij od konsultacji diagnostycznej z planem terapii
            </h3>
            <p className="text-[13.5px] text-[#CBD5E1]">
              Lekarz oceni wskazania, dobierze technologię oraz przedstawi harmonogram i dokładny kosztorys.
            </p>
          </div>
          <span
            data-bm-no-3d="true"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E4C9A8] via-[#F2DEC6] to-[#D6B180] px-7 py-3.5 text-[13.5px] font-bold text-[#14100B]"
          >
            Umów konsultację <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   4. /zabiegi/{kategoria}
   ============================================================================ */
export function ZabiegiKategoriaArtboard() {
  const [filter, setFilter] = useState<string>('all');

  const filters = [
    { id: 'all', label: 'Wszystkie potrzeby (6)' },
    { id: 'przebarwienia', label: 'Przebarwienia i melasma' },
    { id: 'naczynka', label: 'Naczynka i rumień' },
    { id: 'owal', label: 'Owal i wiotkość skóry' },
    { id: 'blizny', label: 'Blizny i pory' },
  ];

  const procedures = [
    {
      name: 'Laser pikosekundowy PicoKing',
      need: 'przebarwienia',
      tag: 'Przebarwienia · Melasma',
      time: '35 min',
      price: 'od 1 200 zł',
      downtime: '0–1 dzień',
      desc: 'Ultr krótki impuls pikosekundowy rozbijający skupiska melaniny bez przegrzewania otaczających tkanek.',
    },
    {
      name: 'Laser Tulowy 1927 nm',
      need: 'przebarwienia',
      tag: 'Koloryt · Fotoodmładzanie',
      time: '40 min',
      price: 'od 1 100 zł',
      downtime: '2–3 dni',
      desc: 'Celowana przebudowa powierzchownych warstw skóry, rozjaśnienie przebarwień i wygładzenie tekstury.',
    },
    {
      name: 'Virtue RF — Radiofrekwencja mikroigłowa',
      need: 'owal',
      tag: 'Lifting · Zagęszczenie',
      time: '50 min',
      price: 'od 1 600 zł',
      downtime: '1–2 dni',
      desc: 'Głęboka stymulacja kolagenu poprawiająca napięcie owalu twarzy, szyi oraz delikatnej okolicy powiek.',
    },
    {
      name: 'Laserowe zamykanie naczynek i rumienia',
      need: 'naczynka',
      tag: 'Naczynka · Rumień',
      time: '30 min',
      price: 'od 650 zł',
      downtime: '0–1 dzień',
      desc: 'Selektywna fototermoliza poszerzonych naczynek krwionośnych na policzkach, skrzydełkach nosa i brodzie.',
    },
    {
      name: 'Zimna Plazma He-Tech + przebudowa blizn',
      need: 'blizny',
      tag: 'Blizny · Gojenie',
      time: '30 min',
      price: 'od 550 zł',
      downtime: '0 dni',
      desc: 'Wyciszenie stanów zapalnych, zwężenie porów oraz przyspieszenie regeneracji po zabiegach laserowych.',
    },
    {
      name: 'Biostymulacja kolagenowa twarzy i szyi',
      need: 'owal',
      tag: 'Biostymulacja · Owal',
      time: '40 min',
      price: 'od 1 350 zł',
      downtime: '1 dzień',
      desc: 'Fizjologiczne zagęszczenie skóry bez efektu przerysowania i sztucznej objętości.',
    },
  ];

  const visible = filter === 'all' ? procedures : procedures.filter((p) => p.need === filter);

  return (
    <MockupPageFrame activeNav="oferta">
      <section className="bg-[#111A22] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-8 space-y-4">
          <div className="text-[11px] font-semibold text-[#94A3B8]">
            Strona główna / Oferta / <span className="text-[#DFC6A7]">Laseroterapia i Medycyna Estetyczna</span>
          </div>
          <MockupSectionHeader
            eyebrow="Kategoria zabiegowa"
            title="Laseroterapia i Medycyna Estetyczna"
            subtitle="Zabiegi ukierunkowane na konkretną potrzebę skóry — dobierane po diagnostyce lekarskiej z minimalnym okresem wyłączenia."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-8 py-12 space-y-8">
        {/* INTERACTIVE NEED FILTER */}
        <div className="rounded-2xl border border-[#E5DFD5] bg-white p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
            Filtruj wg potrzeby pacjenta:
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  data-bm-no-3d="true"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                    active
                      ? 'bg-[#111A22] text-[#DFC6A7]'
                      : 'border border-[#E2DDD5] bg-[#FAF9F6] text-[#334155] hover:border-[#C6A472]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* PROCEDURE CARDS */}
        <div className="grid grid-cols-2 gap-6">
          {visible.map((proc) => (
            <div
              key={proc.name}
              className="rounded-2xl border border-[#E6E0D6] bg-white p-6 shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#F4F0E8] px-3 py-1 text-[11px] font-bold text-[#8F724D]">
                    {proc.tag}
                  </span>
                  <span className="text-[16px] font-bold text-[#0F172A]">{proc.price}</span>
                </div>
                <h3 className="font-[family-name:var(--font-fraunces)] text-[23px] font-medium text-[#0F172A]">
                  {proc.name}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#475569]">{proc.desc}</p>
              </div>
              <div className="flex items-center justify-between border-t border-[#F1EDE6] pt-4">
                <div className="flex items-center gap-4 text-[12px] text-[#64748B]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#8F724D]" /> {proc.time}
                  </span>
                  <span>Rekonwalescencja: {proc.downtime}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#111A22]">
                  Szczegóły zabiegu <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   5. /zabieg/{szczegoly}
   ============================================================================ */
export function ZabiegSzczegolyArtboard() {
  const [selectedArea, setSelectedArea] = useState('Twarz');
  const [submitted, setSubmitted] = useState(false);

  return (
    <MockupPageFrame activeNav="oferta">
      {/* HERO */}
      <section className="bg-[#111A22] text-white py-14">
        <div className="mx-auto grid max-w-[1200px] grid-cols-12 gap-10 px-8 items-center">
          <div className="col-span-7 space-y-5">
            <div className="text-[11px] text-[#94A3B8]">
              Oferta / Laseroterapia / <span className="text-[#DFC6A7]">Laser pikosekundowy PicoKing</span>
            </div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-[44px] font-medium leading-[1.1]">
              Laser pikosekundowy PicoKing — redukcja przebarwień i odmładzanie
            </h1>
            <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
              Nowoczesna terapia fotoakustyczna rozbijająca przebarwienia posłoneczne, melasmę oraz stymulująca
              przebudowę kolagenu przy zachowaniu ciągłości naskórka.
            </p>
            <div className="grid grid-cols-4 gap-3 pt-2">
              {[
                ['Czas zabiegu', '35 min'],
                ['Znieczulenie', 'Krem EMLA'],
                ['Zalecana seria', '2–3 sesje'],
                ['Cena zabiegu', 'od 1 200 zł'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                  <div className="text-[10.5px] uppercase tracking-wider text-[#94A3B8]">{k}</div>
                  <div className="mt-1 text-[15px] font-bold text-[#DFC6A7]">{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 h-[290px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/medycyna-estetyczna-waiting-room.webp?v=4"
                alt="Gabinet laseroterapii BM Clinic"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* INDICATIONS & CONTRAINDICATIONS */}
      <section className="mx-auto max-w-[1200px] px-8 py-14 space-y-12">
        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-2xl border border-emerald-200 bg-white p-7 space-y-4">
            <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-emerald-700">
              <CheckCircle2 className="h-5 w-5" /> Wskazania do zabiegu
            </div>
            <ul className="space-y-2.5 text-[13.5px] text-[#334155]">
              <li>• Przebarwienia posłoneczne, pozapalne oraz melasma</li>
              <li>• Nierówny koloryt, ziemistość i utrata jędrności skóry</li>
              <li>• Rozszerzone pory oraz drobne blizny potrądzikowe</li>
              <li>• Pierwsze oznaki fotostarzenia twarzy, szyi, dekoltu i dłoni</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-white p-7 space-y-4">
            <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-rose-700">
              <XCircle className="h-5 w-5" /> Przeciwwskazania
            </div>
            <ul className="space-y-2.5 text-[13.5px] text-[#334155]">
              <li>• Świeża opalenizna (do 4 tygodni przed zabiegiem) i samoopalacze</li>
              <li>• Ciąża oraz okres karmienia piersią</li>
              <li>• Aktywne infekcje skórne (np. opryszczka) w miejscu zabiegu</li>
              <li>• Przyjmowanie leków i ziół fotouczulających (m.in. retinoidy doustne)</li>
            </ul>
          </div>
        </div>

        {/* STEP BY STEP */}
        <div className="space-y-6">
          <MockupSectionHeader eyebrow="Przebieg wizyty" title="Krok po kroku w gabinecie" />
          <div className="grid grid-cols-4 gap-4">
            {[
              ['01', 'Diagnostyka i fototyp', 'Lekarz ocenia głębokość pigmentu i dobiera długość fali.'],
              ['02', 'Przygotowanie skóry', 'Oczyszczenie, dokumentacja zdjęciowa oraz opcjonalny krem znieczulający.'],
              ['03', 'Sesja PicoKing', 'Precyzyjne skanowanie obszaru z chłodzeniem komfortowym (ok. 20 min).'],
              ['04', 'Kojenie & Bezpieczne gojenie', 'Maska regenerująca, filtr SPF 50+ oraz plan opieki w aplikacji Bezpieczne gojenie.'],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-2xl border border-[#E5DFD5] bg-white p-5 space-y-2">
                <div className="text-[12px] font-bold text-[#8F724D]">KROK {n}</div>
                <div className="text-[15px] font-bold text-[#0F172A]">{t}</div>
                <p className="text-[12.5px] leading-relaxed text-[#475569]">{d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* PRICING + QUICK BOOKING FORM */}
        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#E5DFD5] bg-white p-6 space-y-4">
              <h3 className="font-[family-name:var(--font-fraunces)] text-[24px] text-[#0F172A]">
                Cennik zabiegu PicoKing
              </h3>
              <div className="divide-y divide-[#F0ECE4] text-[13.5px]">
                {[
                  ['Twarz (cała)', '35 min', '1 200 zł'],
                  ['Twarz + szyja', '45 min', '1 650 zł'],
                  ['Twarz + szyja + dekolt', '55 min', '2 100 zł'],
                  ['Pakiet 3 zabiegów — Twarz (-15%)', '3 × 35 min', '3 060 zł'],
                ].map(([area, time, price]) => (
                  <div key={area} className="flex items-center justify-between py-3">
                    <span className="font-semibold text-[#0F172A]">{area}</span>
                    <div className="flex items-center gap-6">
                      <span className="text-[12px] text-[#64748B]">{time}</span>
                      <span className="font-bold text-[#8F724D]">{price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5DFD5] bg-[#FAF9F6] p-6 grid grid-cols-2 gap-6 text-[13px]">
              <div>
                <div className="font-bold text-[#0F172A] mb-2">Zalecenia przed zabiegiem</div>
                <p className="text-[#475569] leading-relaxed">
                  Unikaj słońca przez 4 tyg., odstaw kremy z retinolem i kwasami na 7 dni przed wizytą, nawilżaj skórę.
                </p>
              </div>
              <div>
                <div className="font-bold text-[#0F172A] mb-2">Zalecenia po zabiegu</div>
                <p className="text-[#475569] leading-relaxed">
                  Stosuj codziennie krem SPF 50+, delikatne mycie bez alkoholu, unikaj sauny i basenu przez 5 dni.
                </p>
              </div>
            </div>
          </div>

          {/* QUICK BOOKING FORM */}
          <div className="col-span-5 rounded-3xl bg-[#111A22] p-7 text-white space-y-4 shadow-xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC6A7]">
              Szybki zapis na kwalifikację
            </div>
            <h3 className="font-[family-name:var(--font-fraunces)] text-[24px]">
              Zarezerwuj zabieg PicoKing
            </h3>
            <div className="space-y-3 text-[13px]">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#94A3B8] mb-1">Obszar</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Twarz', 'Twarz + szyja', 'Pakiet 3×'].map((a) => (
                    <button
                      key={a}
                      type="button"
                      data-bm-no-3d="true"
                      onClick={() => setSelectedArea(a)}
                      className={`rounded-lg border px-2.5 py-2 text-[11.5px] font-semibold ${
                        selectedArea === a
                          ? 'border-[#DFC6A7] bg-[#DFC6A7]/20 text-[#F4E3C9]'
                          : 'border-white/15 bg-white/5 text-[#CBD5E1]'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="text"
                placeholder="Imię i nazwisko"
                className="w-full rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-white placeholder:text-[#94A3B8]"
              />
              <input
                type="tel"
                placeholder="Telefon kontaktowy (+48 ...)"
                className="w-full rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-white placeholder:text-[#94A3B8]"
              />
              <button
                type="button"
                data-bm-no-3d="true"
                onClick={() => setSubmitted(true)}
                className="w-full rounded-full bg-gradient-to-r from-[#E4C9A8] via-[#F2DEC6] to-[#D6B180] py-3 text-[13.5px] font-bold text-[#14100B]"
              >
                {submitted ? '✓ Zgłoszenie przyjęte — oddzwonimy' : `Poproś o termin (${selectedArea}) ↗`}
              </button>
            </div>
          </div>
        </div>
      </section>
    </MockupPageFrame>
  );
}

/* ============================================================================
   6. /zespol
   ============================================================================ */
export function ZespolArtboard() {
  const [roleFilter, setRoleFilter] = useState('all');

  const team = [
    {
      name: 'lek. Jan Bujok',
      cat: 'chirurgia',
      spec: 'Chirurg ogólny · Flebolog · Proktolog',
      pwz: 'PWZ 4182903',
      bio: 'Założyciel BM Clinic. Specjalizuje się w małoinwazyjnych zabiegach laserowych (EVLT, LHP, FiLaC) oraz chirurgii jednego dnia.',
      initials: 'JB',
    },
    {
      name: 'dr n. med. Ewa Nowak',
      cat: 'estetyka',
      spec: 'Dermatolog · Lekarz medycyny estetycznej',
      pwz: 'PWZ 5291044',
      bio: 'Ekspertka terapii przebarwień, melasmy i laseroterapii pikosekundowej oraz tulowej. Absolwentka WUM.',
      initials: 'EN',
    },
    {
      name: 'lek. Karolina Zielińska',
      cat: 'estetyka',
      spec: 'Lekarz medycyny estetycznej',
      pwz: 'PWZ 6048219',
      bio: 'Specjalizuje się w naturalnej biostymulacji tkankowej, odmładzaniu okolicy oka oraz terapiach łączonych Virtue RF.',
      initials: 'KZ',
    },
    {
      name: 'lek. Michał Kamiński',
      cat: 'chirurgia',
      spec: 'Flebolog · Diagnostyka USG Doppler',
      pwz: 'PWZ 4930211',
      bio: 'Wykonuje pełne mapowanie układu żylnego, skleroterapię piankową pod kontrolą USG oraz zabiegi CLaCS.',
      initials: 'MK',
    },
    {
      name: 'mgr Anna Wiśniewska',
      cat: 'kosmetologia',
      spec: 'Kosmetolog kliniczny · Terapie barierowe',
      pwz: 'Certyfikat PTK',
      bio: 'Prowadzi diagnostykę skóry, terapie trądzikowe oraz protokoły regeneracyjne wspierające zabiegi laserowe.',
      initials: 'AW',
    },
    {
      name: 'Milenka Kowalska',
      cat: 'opieka',
      spec: 'Koordynator opieki pozabiegowej Bezpieczne gojenie',
      pwz: 'Opieka pacjenta',
      bio: 'Dba o komfort pacjenta przed i po zabiegu, harmonogram kontroli oraz wsparcie w aplikacji Bezpieczne gojenie.',
      initials: 'MK',
    },
  ];

  const shown = roleFilter === 'all' ? team : team.filter((t) => t.cat === roleFilter);

  return (
    <MockupPageFrame activeNav="zespol">
      <section className="bg-[#111A22] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-8 flex items-end justify-between gap-6">
          <MockupSectionHeader
            eyebrow="Nasi specjaliści"
            title="Zespół lekarzy i ekspertów BM Clinic"
            subtitle="Każdy specjalista posiada udokumentowane kwalifikacje, numer Prawa Wykonywania Zawodu (PWZ) oraz wieloletnią praktykę kliniczną."
            dark
          />
          <div className="flex items-center gap-2">
            {[
              ['all', 'Cały zespół'],
              ['estetyka', 'Medycyna estetyczna'],
              ['chirurgia', 'Chirurgia i Flebologia'],
              ['kosmetologia', 'Kosmetologia'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                data-bm-no-3d="true"
                onClick={() => setRoleFilter(id)}
                className={`rounded-full px-4 py-2 text-[12px] font-semibold ${
                  roleFilter === id
                    ? 'bg-[#DFC6A7] text-[#111A22]'
                    : 'border border-white/20 bg-white/5 text-[#CBD5E1]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-8 py-14">
        <div className="grid grid-cols-3 gap-6">
          {shown.map((person) => (
            <div
              key={person.name}
              className="rounded-3xl border border-[#E6E0D6] bg-white p-6 shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#111A22] to-[#243647] text-[20px] font-bold text-[#DFC6A7] shadow-md">
                    {person.initials}
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-fraunces)] text-[21px] font-medium text-[#0F172A]">
                      {person.name}
                    </h3>
                    <div className="text-[12px] font-semibold text-[#8F724D]">{person.spec}</div>
                    <div className="mt-1 inline-flex items-center gap-1 rounded-md bg-[#F4F1EA] px-2 py-0.5 text-[10.5px] font-mono font-semibold text-[#334155]">
                      <UserCheck className="h-3 w-3 text-[#0F766E]" />
                      {person.pwz}
                    </div>
                  </div>
                </div>
                <p className="text-[13px] leading-relaxed text-[#475569]">{person.bio}</p>
              </div>
              <div className="border-t border-[#F1EDE6] pt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[11.5px] text-emerald-700 font-semibold">
                  <Calendar className="h-3.5 w-3.5" /> Najbliższy termin: jutro
                </span>
                <span
                  data-bm-no-3d="true"
                  className="inline-flex items-center gap-1 rounded-full bg-[#111A22] px-4 py-2 text-[12px] font-semibold text-[#DFC6A7]"
                >
                  Umów wizytę ↗
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MockupPageFrame>
  );
}
