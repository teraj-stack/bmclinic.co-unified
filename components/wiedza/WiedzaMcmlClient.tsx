'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileText,
  HeartPulse,
  HelpCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

type WiedzaZone = 'all' | 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';
type WiedzaType = 'all' | 'edukacja' | 'przygotowanie' | 'zalecenia' | 'pdf';

interface KnowledgeItem {
  id: string;
  zone: Exclude<WiedzaZone, 'all'>;
  type: Exclude<WiedzaType, 'all' | 'pdf'>;
  badge: string;
  title: string;
  desc: string;
  href: string;
  externalMcml?: boolean;
  specialtyHref: string;
  specialtyLabel: string;
}

const THEMATIC_ZONES: Array<{
  id: Exclude<WiedzaZone, 'all'>;
  number: string;
  title: string;
  subtitle: string;
  href: string;
}> = [
  {
    id: 'proktologia',
    number: '01',
    title: 'Proktologia',
    subtitle: 'Hemoroidy, szczelina, FiLaC, SiLaC, mikrobiom jelit',
    href: '/uslugi/proktologia',
  },
  {
    id: 'flebologia',
    number: '02',
    title: 'Flebologia',
    subtitle: 'Żylaki EVLT, pajączki CLaCS, USG Doppler, skleroterapia',
    href: '/uslugi/zylaki-naczynka',
  },
  {
    id: 'chirurgia',
    number: '03',
    title: 'Chirurgia Ogólna',
    subtitle: 'Ginekomastia, znamiona, chirurgia jednego dnia',
    href: '/uslugi/chirurgia-ogolna',
  },
  {
    id: 'estetyka',
    number: '04',
    title: 'Laseroterapia & Gojenie',
    subtitle: 'Akceleracja gojenia 15 dni, bezpieczne lasery, artykuły i FAQ',
    href: '/akceleracja-gojenia',
  },
];

const KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  // Strefa 1: Proktologia
  {
    id: 'quiz-hemoroidy',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · Quiz 9 pytań',
    title: 'Test ryzyka hemoroidów',
    desc: 'Prosty test objawów w minutę — sprawdź, na co zwrócić uwagę przed wizytą.',
    href: '/mcml/dla-pacjenta/quiz-hemoroidy?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'szczelina-odbytu',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · Artykuł',
    title: 'Szczelina odbytu — ostra i przewlekła',
    desc: 'Przyczyny bólu przy wypróżnieniu i ścieżka leczenia od farmakoterapii po metody małoinwazyjne.',
    href: '/mcml/leczenie/szczelina?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'przetoka-okoloodbytnicza-nowy',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · Przetoki okołoodbytnicze',
    title: 'Przetoka okołoodbytnicza — objawy, laser, gojenie i koszt',
    desc: 'Bolesny guzek, sączenie śluzu, brudzenie bielizny, ryzyko dla mięśnia zwieracza, kwalifikacja do zabiegu laserowego (7–8 tys. zł) i 4–6 tygodni gojenia.',
    href: '/blog/proktologia-przetoka-okoloodbytnicza-objawy-laser-gojenie-koszt',
    externalMcml: false,
    specialtyHref: '/lp/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'proktologia-mikrobiota-pelny',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · Edukacja Pacjenta',
    title: 'Czy można dobrze się odżywiać, a niedostatecznie odżywiać jelito?',
    desc: 'Rola bakterii jelitowych, maślanu, błonnika i przygotowania jelita przed zabiegiem proktologicznym.',
    href: '/blog/proktologia-odzywianie-jelita-mikrobiota-blonnik-zaparcia',
    externalMcml: false,
    specialtyHref: '/lp/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'proktologia-zaparcia-woda-ruch',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · Zaparcia i Ruch',
    title: 'Zaparcia, woda i ruch – o czym zapominamy przy wypróżnieniach?',
    desc: 'Ile wody naprawdę potrzebujesz, dlaczego spacer wygrywa z garścią błonnika i jak przerwać błędne koło bólu przy szczelinie odbytu.',
    href: '/blog/proktologia-zaparcia-woda-ruch-wyproznienia',
    externalMcml: false,
    specialtyHref: '/lp/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'proktologia-kogo-karmisz',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · Bakterie Jelitowe',
    title: 'Kogo naprawdę karmisz przy obiedzie? Lokatorzy z jelita',
    desc: 'Jak bakterie Firmicutes i Clostridium butyricum wytwarzają kwas masłowy i dlaczego urozmaicona dieta wygrywa z przypadkowym probiotykiem.',
    href: '/blog/proktologia-kogo-karmisz-przy-obiedzie-bakterie-jelitowe',
    externalMcml: false,
    specialtyHref: '/lp/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'anusitis-faldy-spazm',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · Diagnostyka',
    title: 'Anusitis, Fałdy odbytu i Spazm m. łonowo-odbytniczego',
    desc: 'Diagnostyka świądu i pieczenia, kwalifikacja fałdów brzeżnych oraz przewlekły ból dna miednicy.',
    href: '/mcml/leczenie/anusitis?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'ebm-hemoroidy',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · Profilaktyka',
    title: 'Hemoroidy — jak zapobiegać nawrotom na co dzień',
    desc: 'Proste zasady dotyczące diety, błonnika i nawyków w toalecie, które chronią przed nawrotem.',
    href: '/mcml/dla-pacjenta/ebm-hemoroidy?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'dziennik-hemoroidy',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · Narzędzie',
    title: 'Dziennik objawów przed konsultacją',
    desc: 'Uporządkuj obserwacje dolegliwości przed wizytą u specjalisty — bez zgadywania rozpoznania.',
    href: '/mcml/dla-pacjenta/dziennik-hemoroidy?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'proktolog-faq',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · FAQ',
    title: 'Hemoroidy i wizyta u proktologa — FAQ',
    desc: 'Najczęstsze pytania o przebieg badania, komfort, prywatność oraz nowoczesne zabiegi.',
    href: '/mcml/dla-pacjenta/proktolog-faq?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'przyg-lhp',
    zone: 'proktologia',
    type: 'przygotowanie',
    badge: 'Proktologia · Checklista',
    title: 'Przygotowanie do zabiegów LHP, FiLaC i SiLaC',
    desc: 'Praktyczna lista wskazówek przed laserowym leczeniem proktologicznym: leki, dieta i powrót do domu.',
    href: '/mcml/dla-pacjenta/przygotowanie-lhp?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'zal-lhp',
    zone: 'proktologia',
    type: 'zalecenia',
    badge: 'Proktologia · Po zabiegu',
    title: 'Zalecenia po zabiegach LHP, FiLaC i SiLaC',
    desc: 'Higiena po zabiegu, dieta bogata w błonnik, bezpieczny ruch oraz objawy wymagające kontaktu z lekarzem.',
    href: '/mcml/dla-pacjenta/zalecenia-po-lhp?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },

  // Strefa 2: Flebologia
  {
    id: 'pajaczki-przewodnik',
    zone: 'flebologia',
    type: 'edukacja',
    badge: 'Flebologia · Przewodnik',
    title: 'Pajączki naczyniowe i naczynka',
    desc: 'Skąd biorą się pajączki na nogach i jak działa metoda CLaCS łącząca kriochłodzenie, laser i skleroterapię.',
    href: '/mcml/dla-pacjenta/pajaczki?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'ebook-pajaczki',
    zone: 'flebologia',
    type: 'edukacja',
    badge: 'Flebologia · Interaktywny E-book',
    title: 'Pajączki naczyniowe — Przewodnik dla Pacjentki',
    desc: 'Kompletna publikacja o przyczynach niewydolności powierzchownej, USG Doppler i trwałych efektach CLaCS.',
    href: '/mcml/dla-pacjenta/ebook-pajaczki?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'pielegnacja-nog',
    zone: 'flebologia',
    type: 'zalecenia',
    badge: 'Flebologia · Rekonwalescencja',
    title: 'Pielęgnacja nóg i ćwiczenia po zabiegu laserowym',
    desc: 'Zalecenia krok po kroku po zabiegach EVLT i CLaCS: pompa kostki, spacery, ochrona skóry przed słońcem.',
    href: '/mcml/dla-pacjenta/pielegnacja-nog?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'profilaktyka-zylakow',
    zone: 'flebologia',
    type: 'edukacja',
    badge: 'Flebologia · Test 5 pytań',
    title: 'Profilaktyka żylaków — jak dbać o nogi',
    desc: 'Szybki test ryzyka żylaków, sygnały ostrzegawcze oraz codzienny program aktywujący pompę łydkową.',
    href: '/mcml/dla-pacjenta/profilaktyka-zylakow?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'przyg-evlt',
    zone: 'flebologia',
    type: 'przygotowanie',
    badge: 'Flebologia · Checklista',
    title: 'Przygotowanie do zabiegu EVLT (laser na żylaki)',
    desc: 'Nawodnienie, dokumentacja USG Doppler, wywiad lekowy i zalecenia ubioru przed zamknięciem żylaków.',
    href: '/mcml/dla-pacjenta/przygotowanie-evlt?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'przyg-clacs',
    zone: 'flebologia',
    type: 'przygotowanie',
    badge: 'Flebologia · Checklista',
    title: 'Przygotowanie do zabiegu CLaCS (pajączki)',
    desc: 'Zasady przed hybrydowym zabiegiem CLaCS: rezygnacja z balsamów i opalania przed wizytą.',
    href: '/mcml/dla-pacjenta/przygotowanie-clacs?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'przyg-sklero',
    zone: 'flebologia',
    type: 'przygotowanie',
    badge: 'Flebologia · Checklista',
    title: 'Przygotowanie do skleroterapii i mikroflebektomii',
    desc: 'Co zabrać na zabieg, kiedy przygotować wyrób uciskowy i jak zaplanować spacer zaraz po wyjściu.',
    href: '/mcml/dla-pacjenta/przygotowanie-skleroterapia?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'zal-evlt',
    zone: 'flebologia',
    type: 'zalecenia',
    badge: 'Flebologia · Po zabiegu',
    title: 'Zalecenia po zabiegach EVLT, CLaCS i skleroterapii',
    desc: 'Spacery, zasady noszenia pończochy uciskowej, unikanie gorąca i termin kontrolnego USG.',
    href: '/mcml/dla-pacjenta/zalecenia-po-evlt?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },

  // Strefa 3: Chirurgia Ogólna
  {
    id: 'przyg-ginekomastia',
    zone: 'chirurgia',
    type: 'przygotowanie',
    badge: 'Chirurgia · Checklista',
    title: 'Przygotowanie do plastyki i ginekomastii',
    desc: 'Badania laboratoryjne, USG piersi, leki przeciwpłytkowe oraz przygotowanie przed zabiegiem chirurgicznym.',
    href: '/mcml/dla-pacjenta/przygotowanie-ginekomastii?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
  {
    id: 'zal-ginekomastia',
    zone: 'chirurgia',
    type: 'zalecenia',
    badge: 'Chirurgia · Po zabiegu',
    title: 'Zalecenia po plastyce i ginekomastii',
    desc: 'Noszenie kamizelki uciskowej, pielęgnacja blizny, powrót do sportu i kontrole pooperacyjne.',
    href: '/mcml/dla-pacjenta/zalecenia-po-ginekomastii?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
  {
    id: 'blog-przygotowanie',
    zone: 'chirurgia',
    type: 'przygotowanie',
    badge: 'Chirurgia · Artykuł',
    title: 'Jak przygotować się do zabiegu w znieczuleniu miejscowym',
    desc: 'Praktyczny poradnik przed zabiegiem ambulatoryjnym w BM Clinics: badania, dokumenty i dzień zabiegu.',
    href: '/blog/jak-przygotowac-sie-do-zabiegu',
    externalMcml: false,
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },

  // Strefa 4: Laseroterapia, Gojenie i Ogólne Materiały Pacjenta
  {
    id: 'akceleracja-gojenia',
    zone: 'estetyka',
    type: 'zalecenia',
    badge: 'Laseroterapia · Protokół 15 dni',
    title: 'Protokół Akceleracji Gojenia (LED, HBOT, HOCl)',
    desc: 'Interaktywna checklista pacjenta dzień po dniu od doby zero do czternastej doby po laseroterapii.',
    href: '/akceleracja-gojenia',
    externalMcml: false,
    specialtyHref: '/akceleracja-gojenia',
    specialtyLabel: 'Checklista Gojenia',
  },
  {
    id: 'edukacja-wizyta',
    zone: 'estetyka',
    type: 'edukacja',
    badge: 'Edukacja · Infografika',
    title: 'Dlaczego edukacja przed wizytą jest kluczowa?',
    desc: 'Jak rzetelne materiały zmniejszają stres i pozwalają skupić rozmowę na konkretnych rozwiązaniach.',
    href: '/mcml/dla-pacjenta/edukacja?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/rezerwacja',
    specialtyLabel: 'Umów wizytę',
  },
  {
    id: 'faq-pacjenta-estetyka',
    zone: 'estetyka',
    type: 'edukacja',
    badge: 'Medycyna estetyczna · FAQ',
    title: 'Najczęstsze pytania: Medycyna estetyczna (FAQ)',
    desc: 'Kwalifikacja laserowa, fotoprotekcja SPF 50+ i gojenie skóry — pytania wyłącznie z gabinetu estetyki.',
    href: '/faq?dziedzina=medycyna-estetyczna',
    externalMcml: false,
    specialtyHref: '/faq?dziedzina=medycyna-estetyczna',
    specialtyLabel: 'FAQ Estetyki',
  },
];

const PDF_MATERIALS: Array<{
  zone: Exclude<WiedzaZone, 'all'>;
  title: string;
  tag: string;
  href: string;
}> = [
  {
    zone: 'proktologia',
    title: 'Powrót do Komfortu — Kompleksowy Przewodnik PDF',
    tag: 'Proktologia · E-book PDF',
    href: '/mcml/ebooks/Powrot-do-Komfortu-Przewodnik.pdf',
  },
  {
    zone: 'flebologia',
    title: 'CLaCS i Pajączki Naczyniowe — Przewodnik PDF',
    tag: 'Flebologia · PDF',
    href: '/mcml/ebooks/CLaCS-Pajaczki-Przewodnik.pdf',
  },
  {
    zone: 'flebologia',
    title: 'EVLT — Infografika Laserowego Leczenia Żylaków',
    tag: 'Flebologia · PDF',
    href: '/mcml/ebooks/EVLT-Infografika.pdf',
  },
  {
    zone: 'flebologia',
    title: 'Ćwiczenia i Profilaktyka Żylaków — Karta PDF',
    tag: 'Flebologia · Profilaktyka',
    href: '/mcml/cwiczenia-profilaktyka-zylakow.pdf',
  },
  {
    zone: 'proktologia',
    title: 'FiLaC — Infografika Laserowego Zamykania Przetok',
    tag: 'Proktologia · PDF',
    href: '/mcml/ebooks/FiLaC-Infografika.pdf',
  },
  {
    zone: 'proktologia',
    title: 'Hemoroidy — Lekarz Odpowiada (PDF)',
    tag: 'Proktologia · FAQ PDF',
    href: '/mcml/ebooks/Hemoroidy-Lekarz-Odpowiada.pdf',
  },
  {
    zone: 'proktologia',
    title: 'Hemoroidy od A do Z — Infografika Wizualna',
    tag: 'Proktologia · Infografika',
    href: '/mcml/ebooks/Hemoroidy-od-A-do-Z-Infografika.pdf',
  },
  {
    zone: 'proktologia',
    title: 'Checklista Profilaktyki Hemoroidów CML',
    tag: 'Proktologia · Checklista EBM',
    href: '/mcml/downloads/checklista-profilaktyka-hemoroidow-CML.pdf',
  },
  {
    zone: 'proktologia',
    title: 'Źródła Naukowe EBM — Profilaktyka Hemoroidów',
    tag: 'Proktologia · Bibliografia EBM',
    href: '/mcml/downloads/zrodla-EBM-profilaktyka-hemoroidow-CML.pdf',
  },
];

const CONSENT_FORMS: Array<{
  zone: Exclude<WiedzaZone, 'all'>;
  code: string;
  title: string;
  href: string;
}> = [
  { zone: 'proktologia', code: 'P01', title: 'Badanie proktologiczne i anoskopia', href: '/dokumenty/zgody/P01_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P02', title: 'Podwiązanie hemoroidów opaskami (RBL)', href: '/dokumenty/zgody/P02_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P03', title: 'Laserowe leczenie hemoroidów (LHP)', href: '/dokumenty/zgody/P03_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P04', title: 'Laserowe leczenie przetoki okołoodbytniczej (FiLaC)', href: '/dokumenty/zgody/P04_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P05', title: 'Leczenie szczeliny odbytu toksyną botulinową', href: '/dokumenty/zgody/P05_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P06', title: 'Usunięcie fałdów okołoodbytniczych', href: '/dokumenty/zgody/P06_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P07', title: 'Skleroterapia guzków krwawniczych (hemoroidów)', href: '/dokumenty/zgody/P07_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P08', title: 'Laserowe leczenie szczeliny odbytu', href: '/dokumenty/zgody/P08_zgoda_BM_Clinic.docx' },
  { zone: 'flebologia', code: 'F01', title: 'Endowenozna ablacja laserowa żyły (EVLA / EVLT)', href: '/dokumenty/zgody/F01_zgoda_BM_Clinic.docx' },
  { zone: 'flebologia', code: 'F02', title: 'Skleroterapia żylaków i naczynek', href: '/dokumenty/zgody/F02_zgoda_BM_Clinic.docx' },
  { zone: 'flebologia', code: 'F03', title: 'Laserowe zamykanie pajączków i naczynek', href: '/dokumenty/zgody/F03_zgoda_BM_Clinic.docx' },
  { zone: 'flebologia', code: 'Z01', title: 'Obliteracja — technika i obszar określane przez lekarza', href: '/dokumenty/zgody/Z01_zgoda_BM_Clinic.docx' },
  { zone: 'chirurgia', code: 'C01', title: 'Usunięcie zmiany skórnej lub podskórnej', href: '/dokumenty/zgody/C01_zgoda_BM_Clinic.docx' },
  { zone: 'chirurgia', code: 'C02', title: 'Leczenie wrastającego paznokcia', href: '/dokumenty/zgody/C02_zgoda_BM_Clinic.docx' },
  { zone: 'chirurgia', code: 'C03', title: 'Chirurgiczne opracowanie rany', href: '/dokumenty/zgody/C03_zgoda_BM_Clinic.docx' },
  { zone: 'chirurgia', code: 'C04', title: 'Zabieg chirurgiczny w znieczuleniu miejscowym — zakres indywidualny', href: '/dokumenty/zgody/C04_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E01', title: 'Laseroterapia skóry (Tulowy 1927 nm / Er:Glass / PicoKing / Nd:YAG / Carbon Peel)', href: '/dokumenty/zgody/E01_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E02', title: 'Radiofrekwencja mikroigłowa (Virtue RF) i lifting HIFU (SMAS)', href: '/dokumenty/zgody/E02_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E03', title: 'Terapia IPL, fotobiomodulacja LED i Zimna Plazma Atmosferyczna (CAP)', href: '/dokumenty/zgody/E03_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E04', title: 'Neuromodulacja toksyną botulinową (estetyka / bruksizm / nadpotliwość)', href: '/dokumenty/zgody/E04_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E05', title: 'Mezoterapia igłowa, biostymulatory tkankowe i wypełniacze (kwas hialuronowy)', href: '/dokumenty/zgody/E05_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E06', title: 'Modelowanie sylwetki i stymulacja HIFEM + EMS + RF (RenaSculpt)', href: '/dokumenty/zgody/E06_zgoda_BM_Clinic.docx' },
];

const TYPE_TABS: Array<{ id: WiedzaType; label: string }> = [
  { id: 'all', label: 'Wszystkie typy' },
  { id: 'edukacja', label: 'Edukacja & Quizy' },
  { id: 'przygotowanie', label: 'Przygotowanie przed zabiegiem' },
  { id: 'zalecenia', label: 'Zalecenia po zabiegu' },
  { id: 'pdf', label: 'E-booki & Checklisty PDF' },
];

export default function WiedzaMcmlClient() {
  const [zone, setZone] = useState<WiedzaZone>('all');
  const [tab, setTab] = useState<WiedzaType>('all');
  const [query, setQuery] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>('');

  const filteredItems = useMemo(() => {
    if (tab === 'pdf') return [];
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ITEMS.filter((item) => {
      const zoneOk = zone === 'all' || item.zone === zone;
      const typeOk = tab === 'all' || item.type === tab;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return zoneOk && typeOk && qOk;
    });
  }, [zone, tab, query]);

  const filteredPdfs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PDF_MATERIALS.filter((p) => {
      const zoneOk = zone === 'all' || p.zone === zone;
      const qOk = !q || p.title.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q);
      return zoneOk && qOk;
    });
  }, [zone, query]);

  const filteredConsents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONSENT_FORMS.filter((c) => {
      if (zone !== 'all' && c.zone !== zone) return false;
      if (!q) return true;
      return c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);
    });
  }, [zone, query]);

  return (
    <div className="space-y-8">
      {/* Header Hero — Pearl-Ice Neumorphism & Cobalt Tactile UI */}
      <section className="strefa-pearl-card rounded-[28px] p-7 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BujokMonogramLogo variant="light" size="md" showWordmark={false} />
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
                Strefa Pacjenta · 4 Strefy Tematyczne · Baza Wiedzy
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link href="/blog" className="strefa-pearl-pill rounded-[15px] px-5 py-3 font-semibold">
              Artykuły i Blog Medyczny →
            </Link>
            <Link href={zone === 'all' ? '/faq' : `/faq?dziedzina=${zone === 'estetyka' ? 'medycyna-estetyczna' : zone}`} className="strefa-pearl-pill rounded-[15px] px-5 py-3 font-semibold">
              <HelpCircle className="inline h-3.5 w-3.5 mr-1 text-[#2563eb]" />
              FAQ Pacjenta
            </Link>
            <Link
              href="/akceleracja-gojenia"
              className="strefa-pearl-pill rounded-[15px] px-5 py-3 font-semibold"
            >
              <ShieldCheck className="inline h-3.5 w-3.5 mr-1 text-[#2563eb]" />
              Checklista Gojenia 15 dni
            </Link>
          </div>
        </div>

        <div className="max-w-3xl space-y-2.5">
          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold text-[#0c1324] leading-tight tracking-tight">
            Wiedza, Edukacja i Materiały dla Pacjenta
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#46536e]">
            Wybierz jedną z czterech wydzielonych stref tematycznych — Proktologię, Flebologię, Chirurgię Ogólną lub Laseroterapię i Gojenie — aby szybko przejść do materiałów, artykułów, testów oraz dokumentów PDF dopasowanych do Twojego leczenia.
          </p>
        </div>

        {/* 4 Thematic Zone Hub Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-1">
          {THEMATIC_ZONES.map((z) => {
            const isSelected = zone === z.id;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => setZone((prev) => (prev === z.id ? 'all' : z.id))}
                className={`text-left rounded-[16px] p-5 min-h-[104px] flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'strefa-cobalt-cta'
                    : 'strefa-pearl-pill'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                      isSelected ? 'text-blue-100' : 'text-[#2563eb]'
                    }`}
                  >
                    Strefa {z.number}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 ${
                      isSelected ? 'text-white' : 'text-[#2563eb]'
                    }`}
                  />
                </div>
                <div>
                  <div className="text-sm font-bold leading-snug">{z.title}</div>
                  <div
                    className={`mt-1 text-[11px] leading-snug ${
                      isSelected ? 'text-blue-50/90' : 'text-[#46536e]'
                    }`}
                  >
                    {z.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Search + Blog CTA */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Szukaj w strefie pacjenta (np. EVLT, CLaCS, pajączki, hemoroidy, przygotowanie, gojenie)..."
              className="strefa-pearl-input w-full rounded-2xl py-3 pl-11 pr-4 text-sm placeholder:text-[#64748b] focus:outline-none"
            />
          </label>
          <Link
            href="/blog"
            className="strefa-cobalt-cta inline-flex rounded-[15px] items-center justify-center gap-2.5 rounded-full px-5 py-3 text-xs font-bold shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Wszystkie Artykuły Medyczne</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* Grafika Mikrobiomu Jelita — spójna perłowa karta */}
      {(zone === 'all' || zone === 'proktologia') && (
        <section className="strefa-pearl-card overflow-hidden rounded-[26px] p-6 sm:p-7">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-4 strefa-pearl-subcard flex items-center justify-center rounded-2xl p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/mikrobiom-jelito.jpg"
                alt="Przekrój jelita grubego z mikrobiomem jelitowym — BM Clinic Wiedza"
                className="max-h-56 w-auto rounded-xl object-contain"
              />
            </div>
            <div className="md:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">
                Strefa 01 · Proktologia &amp; Mikrobiom
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-[#0c1324]">
                Mikrobiom jelita grubego a przewlekłe dolegliwości proktologiczne
              </h2>
              <p className="text-sm leading-relaxed text-[#46536e]">
                Przekrój anatomiczny okrężnicy z florą bakteryjną przygotowany jako ilustracja przewodnia działu edukacyjnego w Strefie Proktologii (wpływ mikrobioty na barierę śluzówkową, rytm wypróżnień i gojenie).
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/uslugi/proktologia"
                  className="strefa-cobalt-cta inline-flex rounded-[15px] items-center gap-2 rounded-full px-4 py-2 text-xs font-bold"
                >
                  <span>Strefa Proktologii</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/blog/proktologia-odzywianie-jelita-mikrobiota-blonnik-zaparcia"
                  className="strefa-pearl-pill inline-flex rounded-[15px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  Czytaj artykuł o mikrobiomie →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Thematic Zone + Material Type Filter Pills */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setZone('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold ${
              zone === 'all' ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
            }`}
          >
            Wszystkie 4 strefy
          </button>
          {THEMATIC_ZONES.map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setZone(z.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                zone === z.id ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
              }`}
            >
              {z.number}. {z.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {TYPE_TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-full px-5 py-3 text-xs font-semibold ${
                  active ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inline Live Reader Drawer */}
      {previewUrl && (
        <section className="strefa-pearl-card rounded-[24px] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c5d4ee]/60 px-5 py-3.5 bg-white/60">
            <div className="text-xs font-bold text-[#1d4ed8]">
              Czytnik Strefy Pacjenta · <span className="text-[#0c1324]">{previewTitle}</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="strefa-pearl-pill inline-flex rounded-[15px] items-center gap-1 rounded-full px-5 py-3 text-xs font-semibold"
              >
                Otwórz na pełnym ekranie <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => setPreviewUrl(null)}
                className="strefa-cobalt-cta rounded-full px-5 py-3 text-xs font-bold"
              >
                Zamknij ✕
              </button>
            </div>
          </div>
          <iframe
            src={previewUrl}
            title={previewTitle}
            className="w-full h-[70vh] min-h-[540px] border-0 bg-white"
          />
        </section>
      )}

      {/* Knowledge Cards */}
      {filteredItems.length > 0 && (
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="strefa-pearl-card rounded-[24px] p-5 flex flex-col justify-between gap-4 transition hover:-translate-y-0.5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                    {item.zone === 'proktologia' && <Activity className="h-3 w-3" />}
                    {item.zone === 'flebologia' && <HeartPulse className="h-3 w-3" />}
                    {item.zone === 'chirurgia' && <Stethoscope className="h-3 w-3" />}
                    {item.zone === 'estetyka' && <ClipboardCheck className="h-3 w-3" />}
                    {item.badge}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-[#0c1324] leading-snug">{item.title}</h2>
                <p className="text-xs leading-relaxed text-[#46536e]">{item.desc}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#c5d4ee]/60">
                {item.externalMcml ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewUrl(item.href);
                        setPreviewTitle(item.title);
                      }}
                      className="strefa-cobalt-cta inline-flex rounded-[15px] items-center gap-1.5 rounded-full px-5 py-3 text-[11px] font-bold"
                    >
                      <span>Otwórz tutaj</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                    <a
                      href={item.href}
                      className="strefa-pearl-pill inline-flex rounded-[15px] items-center gap-1 rounded-full px-5 py-3 text-[11px] font-semibold"
                    >
                      Pełny widok ↗
                    </a>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="strefa-cobalt-cta inline-flex rounded-[15px] items-center gap-1.5 rounded-full px-5 py-3 text-[11px] font-bold"
                  >
                    <span>Czytaj artykuł</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
                <Link
                  href={item.specialtyHref}
                  className="strefa-pearl-pill ml-auto rounded-full px-5 py-3 text-[11px] font-semibold"
                >
                  {item.specialtyLabel}
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* PDF Downloads Section */}
      {(tab === 'all' || tab === 'pdf') && filteredPdfs.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="strefa-pearl-emblem flex h-9 w-9 items-center justify-center rounded-xl">
                <FileText className="h-4 w-4 text-[#2563eb]" />
              </div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                E-booki, Infografiki i Checklisty PDF do Pobrania
              </h2>
            </div>
            <Link
              href="/blog"
              className="strefa-pearl-pill rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              Wszystkie artykuły Bloga Medycznego →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPdfs.map((pdf) => (
              <a
                key={pdf.href}
                href={pdf.href}
                target="_blank"
                rel="noopener noreferrer"
                className="strefa-pearl-subcard group rounded-2xl p-4 flex items-center justify-between gap-3 transition hover:-translate-y-0.5"
              >
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563eb]">
                    {pdf.tag}
                  </div>
                  <div className="text-sm font-semibold text-[#0c1324] group-hover:text-[#1d4ed8] transition">
                    {pdf.title}
                  </div>
                </div>
                <span className="strefa-pearl-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                  <Download className="h-4 w-4 text-[#2563eb]" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Consent DOCX Downloads (P01-P08, F01-F03, Z01, C01-C04, E01-E06) */}
      {(tab === 'all' || tab === 'przygotowanie' || tab === 'pdf') && filteredConsents.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="strefa-pearl-emblem flex h-9 w-9 items-center justify-center rounded-xl">
                <ClipboardCheck className="h-4 w-4 text-[#2563eb]" />
              </div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                Świadome zgody przedzabiegowe (DOCX)
              </h2>
            </div>
            <a
              href="/dokumenty/zgody/BM_Clinic_Zgody_komplet.docx"
              download="BM_Clinic_Zgody_komplet.docx"
              className="strefa-pearl-pill rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              Pobierz pełny pakiet zgód ↓
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredConsents.map((c) => (
              <a
                key={c.code}
                href={c.href}
                download
                className="strefa-pearl-subcard group rounded-2xl p-4 flex items-center justify-between gap-3 transition hover:-translate-y-0.5"
              >
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563eb]">
                    {c.code} · Świadoma zgoda
                  </div>
                  <div className="text-sm font-semibold text-[#0c1324] group-hover:text-[#1d4ed8] transition">
                    {c.title}
                  </div>
                </div>
                <span className="strefa-pearl-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                  <Download className="h-4 w-4 text-[#2563eb]" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}