import type { CampaignSpecialty } from '@/lib/campaignTracker';

export type SocialChannel = 'facebook' | 'instagram' | 'tiktok';

export interface SocialCampaignBlueprint {
  id: string;
  specialty: CampaignSpecialty;
  specialtyLabel: string;
  channel: SocialChannel;
  channelLabel: string;
  campaignName: string;
  adSetName: string;
  objective: string;
  finalPath: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  fullUrl: string;
  dailyBudgetPln: number;
  targetAudience: string;
  format: string;
  hook3s: string;
  headline: string;
  primaryText: string;
  ctaButton: string;
  complianceNote: string;
  status: 'ready_for_launch';
}

const BASE_URL = 'https://www.bmclinic.co';

function buildUtmUrl(
  path: string,
  source: string,
  medium: string,
  campaign: string,
  content: string,
): string {
  const qs = new URLSearchParams({
    utm_source: source,
    utm_medium: medium,
    utm_campaign: campaign,
    utm_content: content,
  }).toString();
  return `${BASE_URL}${path}?${qs}`;
}

export const SOCIAL_CAMPAIGNS_12: SocialCampaignBlueprint[] = [
  // =========================================================================
  // 01–03 · PROKTOLOGIA (/lp/proktologia)
  // =========================================================================
  {
    id: 'BM-SOC-01',
    specialty: 'proktologia',
    specialtyLabel: 'Proktologia Laserowa',
    channel: 'facebook',
    channelLabel: 'Facebook (Meta)',
    campaignName: '[BM-FB-01] Proktologia Laserowa · Warszawa (Konwersje LP)',
    adSetName: 'WAW +25km · 30–65 lat · Konsultacja & Laser LHP/FiLaC',
    objective: 'Sprzedaż / Kontakty (Konwersja na /lp/proktologia)',
    finalPath: '/lp/proktologia',
    utmSource: 'facebook',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_proktologia_fb_waw',
    utmContent: 'karuzela_dyskrecja_lhp',
    fullUrl: buildUtmUrl('/lp/proktologia', 'facebook', 'paid_social', 'bm_proktologia_fb_waw', 'karuzela_dyskrecja_lhp'),
    dailyBudgetPln: 50,
    targetAudience: 'Warszawa + 25 km, kobiety i mężczyźni 30–65 lat, szerokie + zainteresowania: zdrowie, medycyna, kierowcy zawodowi / praca siedząca',
    format: 'Karuzela 4 karty (1:1 / 4:5): 1) Dyskretna wizyta · 2) Badanie bez pośpiechu · 3) Laser LHP/FiLaC 1-dnia · 4) BM Clinic Targowa 44',
    hook3s: 'Pierwsza wizyta proktologiczna nie musi wiązać się ze stresem ani szpitalem.',
    headline: 'Proktologia Laserowa · BM Clinic Warszawa',
    primaryText:
      'W BM Clinic (ul. Targowa 44, Warszawa) stawiamy na spokój, dyskrecję i nowoczesne metody laserowe 1-dnia (LHP, FiLaC, SiLaC).\n\n• Delikatna konsultacja z jasnym planem leczenia\n• Małoinwazyjne zabiegi bez pobytu w szpitalu\n• Możliwość rozpoczęcia od rozmowy lub e-wizyty telefonicznej\n\nSprawdź, jak wygląda pierwsza wizyta i wybierz dogodny termin online.',
    ctaButton: 'Dowiedz się więcej',
    complianceNote: 'Zgodne z Meta Health Policy: brak pytań o cechy osobiste („Masz hemoroidy?”), neutralny język kliniczny, brak przed/po.',
    status: 'ready_for_launch',
  },
  {
    id: 'BM-SOC-02',
    specialty: 'proktologia',
    specialtyLabel: 'Proktologia Laserowa',
    channel: 'instagram',
    channelLabel: 'Instagram (Reels + Stories)',
    campaignName: '[BM-IG-02] Proktologia · Reels Edukacja & Dyskrecja',
    adSetName: 'WAW +25km · 28–55 lat · Reels/Stories (Edukacja)',
    objective: 'Kontakty / Ruch na /lp/proktologia',
    finalPath: '/lp/proktologia',
    utmSource: 'instagram',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_proktologia_ig_waw',
    utmContent: 'reels_3_mity_wizyta',
    fullUrl: buildUtmUrl('/lp/proktologia', 'instagram', 'paid_social', 'bm_proktologia_ig_waw', 'reels_3_mity_wizyta'),
    dailyBudgetPln: 45,
    targetAudience: 'Warszawa + 25 km, 28–55 lat, placementy wyłącznie Instagram Reels & Stories',
    format: 'Pionowe wideo 9:16 (20–30 s) z dr. Janem Bujokiem + czyste napisy w stylu Obsidian Gold',
    hook3s: '3 rzeczy, które uspokajają pacjentów przed pierwszą wizytą proktologiczną.',
    headline: 'Spokojna konsultacja · Warszawa Targowa 44',
    primaryText:
      'Najtrudniejszy jest pierwszy krok — dlatego w BM Clinic dokładnie wyjaśniamy każdy etap badania, jeszcze zanim usiądziesz w gabinecie.\n\nKonsultacja proktologiczna i kwalifikacja do zabiegów laserowych LHP / FiLaC w Warszawie (ul. Targowa 44). Kliknij i sprawdź prosty przewodnik pacjenta.',
    ctaButton: 'Zarezerwuj teraz',
    complianceNote: 'Brak terminologii niezgodnej ze standardem kliniki (używamy wyłącznie „okolica odbytu / przetoka okołoodbytnicza”).',
    status: 'ready_for_launch',
  },
  {
    id: 'BM-SOC-03',
    specialty: 'proktologia',
    specialtyLabel: 'Proktologia Laserowa',
    channel: 'tiktok',
    channelLabel: 'TikTok Ads',
    campaignName: '[BM-TT-03] Proktologia · Edukacja Lekarza (Spark/In-Feed)',
    adSetName: 'Warszawa & Mazowsze · 25–54 lat · Edukacja medyczna',
    objective: 'Konwersje WWW (/lp/proktologia)',
    finalPath: '/lp/proktologia',
    utmSource: 'tiktok',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_proktologia_tt_waw',
    utmContent: 'video_jak_dziala_laser_lhp',
    fullUrl: buildUtmUrl('/lp/proktologia', 'tiktok', 'paid_social', 'bm_proktologia_tt_waw', 'video_jak_dziala_laser_lhp'),
    dailyBudgetPln: 40,
    targetAudience: 'Warszawa + województwo mazowieckie, 25–54 lat, szerokie targetowanie pod algorytm TikTok',
    format: 'Krótkie wideo eksperckie 9:16 (18–25 s) — lekarz obala mit „bolesnej operacji” na przykładzie lasera LHP',
    hook3s: 'Nowoczesne leczenie hemoroidów to już nie tygodniowy pobyt w szpitalu.',
    headline: 'Proktologia laserowa 1-dnia · BM Clinic',
    primaryText:
      'Jak działa laserowe leczenie hemoroidów (LHP) i przetoki okołoodbytniczej (FiLaC)? Krótkie wyjaśnienie lekarza BM Clinic w Warszawie. Zobacz szczegóły i terminy konsultacji.',
    ctaButton: 'Dowiedz się więcej',
    complianceNote: 'Zgodne z TikTok Healthcare Policy: ton informacyjno-edukacyjny, bez grafik anatomicznych i bez obietnic 100% skuteczności.',
    status: 'ready_for_launch',
  },

  // =========================================================================
  // 04–06 · FLEBOLOGIA (/lp/flebologia)
  // =========================================================================
  {
    id: 'BM-SOC-04',
    specialty: 'flebologia',
    specialtyLabel: 'Flebologia & USG Doppler',
    channel: 'facebook',
    channelLabel: 'Facebook (Meta)',
    campaignName: '[BM-FB-04] Flebologia & USG Doppler · Warszawa',
    adSetName: 'WAW +30km · 30–65 lat · USG Doppler + EVLT / CLaCS',
    objective: 'Sprzedaż / Kontakty (Konwersja na /lp/flebologia)',
    finalPath: '/lp/flebologia',
    utmSource: 'facebook',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_flebologia_fb_waw',
    utmContent: 'statyka_usg_doppler_1_wizyta',
    fullUrl: buildUtmUrl('/lp/flebologia', 'facebook', 'paid_social', 'bm_flebologia_fb_waw', 'statyka_usg_doppler_1_wizyta'),
    dailyBudgetPln: 50,
    targetAudience: 'Warszawa + 30 km, głównie kobiety 30–65 lat (oraz mężczyźni w pracy stojącej), zainteresowania: zdrowie, aktywność, wellness',
    format: 'Grafika premium 4:5 (wnętrze gabinetu + USG Doppler) z wyraźnym komunikatem „Konsultacja + USG Doppler na 1 wizycie”',
    hook3s: 'Diagnostyka żył zaczyna się od dokładnego USG Doppler — bez zgadywania.',
    headline: 'Flebolog + USG Doppler na 1 Wizycie · Warszawa',
    primaryText:
      'Uczucie ciężkich nóg pod koniec dnia, pajączki naczyniowe lub widoczne żyły warto zbadać u źródła.\n\nW BM Clinic (ul. Targowa 44, Warszawa) wykonujesz pełną konsultację flebologiczną wraz z badaniem USG Duplex Doppler podczas jednej wizyty (450 zł), a na miejscu otrzymujesz indywidualny plan: skleroterapia, CLaCS lub laser EVLT.\n\nSprawdź wolne terminy online.',
    ctaButton: 'Zarezerwuj teraz',
    complianceNote: 'Zgodne z Meta Policy: brak zdjęć przed/po, konkretna ścieżka diagnostyczna USG Doppler.',
    status: 'ready_for_launch',
  },
  {
    id: 'BM-SOC-05',
    specialty: 'flebologia',
    specialtyLabel: 'Flebologia & USG Doppler',
    channel: 'instagram',
    channelLabel: 'Instagram (Reels + Stories)',
    campaignName: '[BM-IG-05] Flebologia · Lekkość Nóg & CLaCS / EVLT',
    adSetName: 'WAW +25km · Kobiety 28–55 lat · Reels & Stories',
    objective: 'Kontakty / Ruch na /lp/flebologia',
    finalPath: '/lp/flebologia',
    utmSource: 'instagram',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_flebologia_ig_waw',
    utmContent: 'reels_usg_doppler_clacs',
    fullUrl: buildUtmUrl('/lp/flebologia', 'instagram', 'paid_social', 'bm_flebologia_ig_waw', 'reels_usg_doppler_clacs'),
    dailyBudgetPln: 45,
    targetAudience: 'Warszawa + 25 km, kobiety 28–55 lat, Reels + Stories',
    format: 'Reels 9:16 (15–20 s): gabinet w perłowym świetle, krótkie ujęcie badania USG Doppler + 3 kroki do lekkich nóg',
    hook3s: 'Dlaczego nie wolno zamykać pajączków na nogach bez wcześniejszego USG Doppler?',
    headline: 'USG Doppler & Laserowe Zamykanie Naczynek',
    primaryText:
      'Pajączki na nogach to często tylko wierzchołek góry lodowej. W BM Clinic zawsze zaczynamy od precyzyjnego USG Doppler żył, żeby leczenie (CLaCS, skleroterapia lub laser EVLT) było skuteczne i trwałe.\n\nBM Clinic · ul. Targowa 44, Warszawa.',
    ctaButton: 'Dowiedz się więcej',
    complianceNote: 'Edukacyjny hook + jasne CTA do /lp/flebologia (gdzie działa też opcja E-Wizyty z omówieniem USG Doppler).',
    status: 'ready_for_launch',
  },
  {
    id: 'BM-SOC-06',
    specialty: 'flebologia',
    specialtyLabel: 'Flebologia & USG Doppler',
    channel: 'tiktok',
    channelLabel: 'TikTok Ads',
    campaignName: '[BM-TT-06] Flebologia · Spacer Zaraz Po Zabiegu EVLT',
    adSetName: 'Warszawa & Mazowsze · 25–55 lat · In-Feed Video',
    objective: 'Konwersje WWW (/lp/flebologia)',
    finalPath: '/lp/flebologia',
    utmSource: 'tiktok',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_flebologia_tt_waw',
    utmContent: 'video_evlt_spacer_po_zabiegu',
    fullUrl: buildUtmUrl('/lp/flebologia', 'tiktok', 'paid_social', 'bm_flebologia_tt_waw', 'video_evlt_spacer_po_zabiegu'),
    dailyBudgetPln: 40,
    targetAudience: 'Warszawa + Mazowsze, 25–55 lat, szerokie targetowanie',
    format: 'Dynamiczne wideo 9:16 (20 s): mit vs fakt o laserowym leczeniu żylaków EVLT (znieczulenie miejscowe, spacer tego samego dnia)',
    hook3s: 'Po laserowym leczeniu żylaków EVLT wychodzisz z kliniki o własnych siłach.',
    headline: 'Flebologia Warszawa · USG Doppler & EVLT',
    primaryText:
      'Bez narkozy i bez wielotygodniowego leżenia w domu — zobacz, jak przebiega nowoczesna diagnostyka USG Doppler i zabiegi naczyniowe 1-dnia w BM Clinic (Warszawa, ul. Targowa 44).',
    ctaButton: 'Sprawdź terminy',
    complianceNote: 'Neutralny komunikat medyczny, zgodny z wytycznymi TikTok Ads.',
    status: 'ready_for_launch',
  },

  // =========================================================================
  // 07–09 · CHIRURGIA OGÓLNA (/lp/chirurgia-ogolna)
  // =========================================================================
  {
    id: 'BM-SOC-07',
    specialty: 'chirurgia',
    specialtyLabel: 'Chirurgia Ogólna 1-Dnia',
    channel: 'facebook',
    channelLabel: 'Facebook (Meta)',
    campaignName: '[BM-FB-07] Chirurgia 1-Dnia · Paznokieć, Znamiona, Kaszaki',
    adSetName: 'WAW +25km · 25–65 lat · Zabiegi w Znieczuleniu Miejscowym',
    objective: 'Sprzedaż / Kontakty (Konwersja na /lp/chirurgia-ogolna)',
    finalPath: '/lp/chirurgia-ogolna',
    utmSource: 'facebook',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_chirurgia_fb_waw',
    utmContent: 'karuzela_4_zabiegi_1_dnia',
    fullUrl: buildUtmUrl('/lp/chirurgia-ogolna', 'facebook', 'paid_social', 'bm_chirurgia_fb_waw', 'karuzela_4_zabiegi_1_dnia'),
    dailyBudgetPln: 45,
    targetAudience: 'Warszawa + 25 km, 25–65 lat, szerokie lokalne (Praga-Północ, Praga-Południe, Śródmieście, Mokotów, Targówek)',
    format: 'Karuzela 4 karty 4:5: 1) Laserowe opracowanie wrastającego paznokcia · 2) Znamiona z histopatologią · 3) Kaszak i tłuszczak · 4) Szybki powrót do domu',
    hook3s: 'Drobny zabieg chirurgiczny nie musi oznaczać długich kolejek ani szpitala.',
    headline: 'Chirurgia 1-Dnia Warszawa · ul. Targowa 44',
    primaryText:
      'W BM Clinic wykonujemy małoinwazyjne zabiegi chirurgiczne w znieczuleniu miejscowym podczas jednej wizyty:\n\n• Laserowe opracowanie wrastającego paznokcia z ablacją macierzy\n• Laserowe i chirurgiczne usuwanie znamion skórnych\n• Usuwanie kaszaków i tłuszczaków wraz z torebką\n• Opieka nad ranami i kontrole gojenia\n\nSprawdź ofertę i umów konsultację online.',
    ctaButton: 'Dowiedz się więcej',
    complianceNote: 'Zgodne z Meta Policy: brak drastycznych zdjęć ran/zabiegów, czyste karty tekstowo-gabinetowe.',
    status: 'ready_for_launch',
  },
  {
    id: 'BM-SOC-08',
    specialty: 'chirurgia',
    specialtyLabel: 'Chirurgia Ogólna 1-Dnia',
    channel: 'instagram',
    channelLabel: 'Instagram (Reels + Stories)',
    campaignName: '[BM-IG-08] Chirurgia · Laserowy Paznokieć & Znamiona',
    adSetName: 'WAW +20km · 22–50 lat · Reels & Stories',
    objective: 'Kontakty / Ruch na /lp/chirurgia-ogolna',
    finalPath: '/lp/chirurgia-ogolna',
    utmSource: 'instagram',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_chirurgia_ig_waw',
    utmContent: 'reels_wrastajacy_paznokiec_laser',
    fullUrl: buildUtmUrl('/lp/chirurgia-ogolna', 'instagram', 'paid_social', 'bm_chirurgia_ig_waw', 'reels_wrastajacy_paznokiec_laser'),
    dailyBudgetPln: 40,
    targetAudience: 'Warszawa + 20 km, 22–50 lat, aktywni zawodowo i sportowo (biegacze, fitness)',
    format: 'Reels 9:16 (15–20 s): porównanie metody laserowej wrastającego paznokcia (mniejszy ból, szybszy powrót do chodzenia) + CTA',
    hook3s: 'Wrastający paznokieć? Zobacz, czym różni się opracowanie laserowe od klasycznego wycinania.',
    headline: 'Chirurgia 1-Dnia · BM Clinic Warszawa',
    primaryText:
      'Laserowe opracowanie wrastającego paznokcia z ablacją macierzy ogranicza uraz tkanek i pozwala szybciej wrócić do chodzenia.\n\nKonsultacje i zabiegi 1-dnia w BM Clinic · ul. Targowa 44, Warszawa.',
    ctaButton: 'Zarezerwuj teraz',
    complianceNote: 'Bez zbliżeń medycznych/krwi (Meta/IG ogranicza zasięg takich ujęć) — używamy plansz edukacyjnych i ujęć lekarza.',
    status: 'ready_for_launch',
  },
  {
    id: 'BM-SOC-09',
    specialty: 'chirurgia',
    specialtyLabel: 'Chirurgia Ogólna 1-Dnia',
    channel: 'tiktok',
    channelLabel: 'TikTok Ads',
    campaignName: '[BM-TT-09] Chirurgia · Znamiona & Kaszaki — Kiedy do Chirurga?',
    adSetName: 'Warszawa & Mazowsze · 22–50 lat · In-Feed Video',
    objective: 'Konwersje WWW (/lp/chirurgia-ogolna)',
    finalPath: '/lp/chirurgia-ogolna',
    utmSource: 'tiktok',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_chirurgia_tt_waw',
    utmContent: 'video_znamiona_histopatologia',
    fullUrl: buildUtmUrl('/lp/chirurgia-ogolna', 'tiktok', 'paid_social', 'bm_chirurgia_tt_waw', 'video_znamiona_histopatologia'),
    dailyBudgetPln: 35,
    targetAudience: 'Warszawa + Mazowsze, 22–50 lat, szerokie targetowanie',
    format: 'Krótkie wideo Q&A 9:16 (20 s): „Czy znamię lepiej usunąć laserem czy chirurgicznie? Odpowiada chirurg.”',
    hook3s: 'Nie każde znamię usuwa się laserem — oto kiedy potrzebne jest badanie histopatologiczne.',
    headline: 'Usuwanie Znamion i Zmian · BM Clinic',
    primaryText:
      'Bezpieczna diagnostyka i usuwanie znamion, kaszaków oraz tłuszczaków w znieczuleniu miejscowym w Warszawie (ul. Targowa 44). Zobacz cennik i umów wizytę.',
    ctaButton: 'Dowiedz się więcej',
    complianceNote: 'Wysoka wartość edukacyjna (niski CPM na TikToku), pełna zgodność medyczna.',
    status: 'ready_for_launch',
  },

  // =========================================================================
  // 10–12 · MEDYCYNA ESTETYCZNA (/lp/medycyna-estetyczna)
  // =========================================================================
  {
    id: 'BM-SOC-10',
    specialty: 'estetyka',
    specialtyLabel: 'Medycyna Estetyczna & Lasery',
    channel: 'facebook',
    channelLabel: 'Facebook (Meta)',
    campaignName: '[BM-FB-10] Medycyna Estetyczna · 11 Technologii Laserowych',
    adSetName: 'WAW +25km · Kobiety 30–60 lat · Premium Anti-Aging & Lasery',
    objective: 'Sprzedaż / Kontakty (Konwersja na /lp/medycyna-estetyczna)',
    finalPath: '/lp/medycyna-estetyczna',
    utmSource: 'facebook',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_estetyka_fb_waw',
    utmContent: 'karuzela_obszary_skory_lasery',
    fullUrl: buildUtmUrl('/lp/medycyna-estetyczna', 'facebook', 'paid_social', 'bm_estetyka_fb_waw', 'karuzela_obszary_skory_lasery'),
    dailyBudgetPln: 55,
    targetAudience: 'Warszawa + 25 km, kobiety 30–60 lat, zainteresowania: pielęgnacja skóry, medycyna estetyczna, kliniki premium, wellness',
    format: 'Karuzela premium 4:5 (Obsidian Gold): 1) Jędrność i owal · 2) Przebarwienia i naczynka · 3) Zimna plazma i regeneracja · 4) Plan u lekarza',
    hook3s: 'Naturalny efekt zaczyna się od dobrania technologii do Twojej skóry, nie od przypadku.',
    headline: 'Medycyna Estetyczna · 11 Technologii w BM Clinic',
    primaryText:
      'Nowoczesna laseroterapia i regeneracja skóry pod opieką lekarza w BM Clinic (ul. Targowa 44, Warszawa).\n\n• Indywidualny plan terapii dopasowany do fototypu i kalendarza\n• 11 zaawansowanych technologii laserowych i zimna plazma\n• Możliwość wstępnej e-wizyty telefonicznej przed zabiegiem\n\nWybierz obszar, od którego chcesz zacząć, i sprawdź dostępne zabiegi.',
    ctaButton: 'Sprawdź ofertę',
    complianceNote: 'Zgodne z Meta Ads: brak zdjęć „przed i po”, brak nierealistycznych obietnic, nacisk na bezpieczeństwo lekarskie.',
    status: 'ready_for_launch',
  },
  {
    id: 'BM-SOC-11',
    specialty: 'estetyka',
    specialtyLabel: 'Medycyna Estetyczna & Lasery',
    channel: 'instagram',
    channelLabel: 'Instagram (Reels + Stories)',
    campaignName: '[BM-IG-11] Medycyna Estetyczna · Quiet Luxury & Smart Skin',
    adSetName: 'WAW +20km · Kobiety 26–52 lat · Reels & Stories',
    objective: 'Kontakty / Ruch na /lp/medycyna-estetyczna',
    finalPath: '/lp/medycyna-estetyczna',
    utmSource: 'instagram',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_estetyka_ig_waw',
    utmContent: 'reels_plan_skory_obsidian_gold',
    fullUrl: buildUtmUrl('/lp/medycyna-estetyczna', 'instagram', 'paid_social', 'bm_estetyka_ig_waw', 'reels_plan_skory_obsidian_gold'),
    dailyBudgetPln: 55,
    targetAudience: 'Warszawa + 20 km, kobiety 26–52 lat, Reels + Stories (główny kanał konwersji dla estetyki)',
    format: 'Estetyczny Reels 9:16 (12–18 s): wnętrze BM Clinic, światło gabinetu, subtelna prezentacja technologii + napis „Od czego chcesz zacząć?”',
    hook3s: 'Quiet luxury w medycynie estetycznej: mniej ingerencji, więcej jakości skóry.',
    headline: 'Laseroterapia & Jakość Skóry · BM Clinic',
    primaryText:
      'Zamiast pojedynczych przypadkowych zabiegów — spokojny, przemyślany plan regeneracji skóry dopasowany do Twojego trybu życia.\n\nOdkryj 11 technologii w BM Clinic (ul. Targowa 44, Warszawa) i umów konsultację.',
    ctaButton: 'Zarezerwuj teraz',
    complianceNote: 'Spójne z estetyką Obsidian Gold strony /medycyna-estetyczna.',
    status: 'ready_for_launch',
  },
  {
    id: 'BM-SOC-12',
    specialty: 'estetyka',
    specialtyLabel: 'Medycyna Estetyczna & Lasery',
    channel: 'tiktok',
    channelLabel: 'TikTok Ads',
    campaignName: '[BM-TT-12] Medycyna Estetyczna · Jak Przygotować Skórę Do Lasera',
    adSetName: 'Warszawa & Mazowsze · Kobiety 24–48 lat · In-Feed Video',
    objective: 'Konwersje WWW (/lp/medycyna-estetyczna)',
    finalPath: '/lp/medycyna-estetyczna',
    utmSource: 'tiktok',
    utmMedium: 'paid_social',
    utmCampaign: 'bm_estetyka_tt_waw',
    utmContent: 'video_przygotowanie_do_lasera',
    fullUrl: buildUtmUrl('/lp/medycyna-estetyczna', 'tiktok', 'paid_social', 'bm_estetyka_tt_waw', 'video_przygotowanie_do_lasera'),
    dailyBudgetPln: 45,
    targetAudience: 'Warszawa + Mazowsze, kobiety 24–48 lat, zainteresowania: skincare, beauty, medycyna estetyczna',
    format: 'TikTok 9:16 (18–25 s): „3 rzeczy, o które zawsze pytamy przed zabiegiem laserowym (żeby skóra wyglądała świeżo, a nie była podrażniona)”',
    hook3s: 'Planujesz zabieg laserowy przed ważnym wyjściem? Zobacz, z jakim wyprzedzeniem go umówić.',
    headline: 'Plan Zabiegów Laserowych · BM Clinic',
    primaryText:
      'Dobrze dobrany laser nie wymaga ukrywania się w domu. Sprawdź na naszej stronie, od jakiego obszaru skóry zacząć i umów konsultację w BM Clinic w Warszawie.',
    ctaButton: 'Dowiedz się więcej',
    complianceNote: 'Zgodne z TikTok Beauty/Health policy — edukacja o przygotowaniu skóry zamiast zakazanych porównań przed/po.',
    status: 'ready_for_launch',
  },
];

export const SOCIAL_CAMPAIGNS_SUMMARY = {
  totalCampaigns: SOCIAL_CAMPAIGNS_12.length,
  specialties: 4,
  channels: 3,
  totalDailyBudgetPln: SOCIAL_CAMPAIGNS_12.reduce((sum, c) => sum + c.dailyBudgetPln, 0),
  estimatedMonthlyBudgetPln: SOCIAL_CAMPAIGNS_12.reduce((sum, c) => sum + c.dailyBudgetPln, 0) * 30,
};
