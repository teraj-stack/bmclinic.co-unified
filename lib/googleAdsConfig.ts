import type { CampaignSpecialty } from '@/lib/campaignTracker';

export interface GoogleAdsCampaignBlueprint {
  id: string;
  specialty: CampaignSpecialty;
  campaignName: string;
  adGroupName: string;
  finalPath: string;
  utmCampaign: string;
  defaultValuePln: number;
  conversionEnvKey: string;
  rsaHeadlines: string[];
  rsaDescriptions: string[];
  keywordsPhrase: string[];
  negativeKeywords: string[];
  healthcarePolicyNote: string;
}

export const GOOGLE_ADS_CONFIG = {
  adsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '',
  ga4Id: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || '',
  labels: {
    proktologia: process.env.NEXT_PUBLIC_GADS_LABEL_PROKTOLOGIA || '',
    flebologia: process.env.NEXT_PUBLIC_GADS_LABEL_FLEBOLOGIA || '',
    chirurgia: process.env.NEXT_PUBLIC_GADS_LABEL_CHIRURGIA || '',
    estetyka: process.env.NEXT_PUBLIC_GADS_LABEL_ESTETYKA || '',
    purchase: process.env.NEXT_PUBLIC_GADS_LABEL_PURCHASE || '',
    phone: process.env.NEXT_PUBLIC_GADS_LABEL_PHONE || '',
  },
};

export const GOOGLE_ADS_CAMPAIGNS: GoogleAdsCampaignBlueprint[] = [
  {
    id: 'BM-GADS-01',
    specialty: 'proktologia',
    campaignName: '[BM-01] Search · Proktologia Laserowa Warszawa',
    adGroupName: 'Konsultacja Proktologiczna & Laser LHP/FiLaC',
    finalPath: '/lp/proktologia',
    utmCampaign: 'bm_proktologia_search_waw',
    defaultValuePln: 400,
    conversionEnvKey: 'NEXT_PUBLIC_GADS_LABEL_PROKTOLOGIA',
    rsaHeadlines: [
      'Proktolog Warszawa — BM Clinic',
      'Konsultacja Bez Skierowania',
      'Małoinwazyjne Metody Laserowe',
      'Dyskretna Wizyta u Lekarza',
      'Krótkie Terminy · Warszawa',
      'Diagnostyka i Plan na 1 Wizycie',
    ],
    rsaDescriptions: [
      'Spokojna konsultacja proktologiczna w BM Clinic (ul. Targowa 44, Warszawa). Delikatne badanie i jasny plan leczenia.',
      'Małoinwazyjna proktologia 1-dnia: kwalifikacja do zabiegów laserowych LHP, FiLaC i SiLaC bez pobytu w szpitalu.',
    ],
    keywordsPhrase: [
      '"proktolog warszawa"',
      '"konsultacja proktologiczna warszawa"',
      '"laserowe leczenie hemoroidów warszawa"',
      '"szczelina odbytu leczenie warszawa"',
      '"przetoka okołoodbytnicza laser warszawa"',
      '"proktolog prywatnie warszawa"',
    ],
    negativeKeywords: [
      'nfz',
      'za darmo',
      'bezpłatnie',
      'forum',
      'zdjęcia',
      'domowe sposoby',
      'maść bez recepty',
      'szpital państwowy',
    ],
    healthcarePolicyNote:
      'Zgodne z Google Ads Healthcare Policy (EEA): brak personalizacji wrażliwych stanów zdrowotnych w nagłówkach („Masz hemoroidy?” zastąpione neutralnym językiem klinicznym) oraz brak obietnic 100% gwarancji.',
  },
  {
    id: 'BM-GADS-02',
    specialty: 'flebologia',
    campaignName: '[BM-02] Search · Flebologia & USG Doppler Warszawa',
    adGroupName: 'Flebolog z USG Doppler & Laser EVLT / CLaCS',
    finalPath: '/lp/flebologia',
    utmCampaign: 'bm_flebologia_search_waw',
    defaultValuePln: 400,
    conversionEnvKey: 'NEXT_PUBLIC_GADS_LABEL_FLEBOLOGIA',
    rsaHeadlines: [
      'Flebolog Warszawa + USG Doppler',
      'Badanie Żył na Pierwszej Wizycie',
      'Laserowe Leczenie Żylaków EVLT',
      'Zamykanie Naczynek CLaCS',
      'Zabiegi 1-Dnia · BM Clinic',
      'Umów Konsultację Online',
    ],
    rsaDescriptions: [
      'Konsultacja flebologiczna z badaniem USG Doppler żył kończyn dolnych w Warszawie (ul. Targowa 44). Umów termin online.',
      'Nowoczesna diagnostyka niewydolności żylnej, skleroterapia oraz laserowe zamykanie żylaków i pajączków w trybie 1-dnia.',
    ],
    keywordsPhrase: [
      '"flebolog warszawa"',
      '"usg doppler żył nóg warszawa"',
      '"laserowe usuwanie żylaków warszawa"',
      '"zamykanie naczynek na nogach warszawa"',
      '"skleroterapia żylaków warszawa"',
      '"lekarz od żył warszawa"',
    ],
    negativeKeywords: [
      'nfz',
      'skierowanie nfz',
      'rajstopy uciskowe allegro',
      'żel z kasztanowca',
      'darmowe badania',
    ],
    healthcarePolicyNote:
      'Zgodne z Google Ads Healthcare Policy: nacisk na diagnostykę USG Doppler i kwalifikację lekarską bez zakazanych haseł lekowych.',
  },
  {
    id: 'BM-GADS-03',
    specialty: 'chirurgia',
    campaignName: '[BM-03] Search · Chirurgia Ogólna 1-Dnia Warszawa',
    adGroupName: 'Znamiona, Kaszaki, Paznokcie i Leczenie Ran',
    finalPath: '/lp/chirurgia-ogolna',
    utmCampaign: 'bm_chirurgia_search_waw',
    defaultValuePln: 400,
    conversionEnvKey: 'NEXT_PUBLIC_GADS_LABEL_CHIRURGIA',
    rsaHeadlines: [
      'Chirurg Ogólny Warszawa',
      'Drobne Zabiegi w 1 Dzień',
      'Usuwanie Znamion i Kaszaków',
      'Wrastający Paznokieć · Zabieg',
      'Znieczulenie Miejscowe',
      'Badanie Histopatologiczne',
    ],
    rsaDescriptions: [
      'Ambulatoryjna chirurgia ogólna w BM Clinic (ul. Targowa 44, Warszawa): wycinanie znamion, kaszaków, tłuszczaków i leczenie ran.',
      'Zabiegi w znieczuleniu miejscowym bez hospitalizacji. Rutynowe badanie histopatologiczne wycinków i opieka pozabiegowa.',
    ],
    keywordsPhrase: [
      '"chirurg ogólny warszawa prywatnie"',
      '"chirurgiczne usuwanie znamion warszawa"',
      '"wrastający paznokieć chirurg warszawa"',
      '"usunięcie kaszaka warszawa"',
      '"usunięcie tłuszczaka warszawa"',
      '"leczenie ran warszawa prywatnie"',
    ],
    negativeKeywords: [
      'nfz',
      'sor',
      'izba przyjęć',
      'kosmetyczka',
      'wymrażanie z apteki',
      'operacja bariatryczna',
    ],
    healthcarePolicyNote:
      'Zgodne z Google Ads Healthcare Policy: precyzyjne wskazanie trybu ambulatoryjnego i badania histopatologicznego.',
  },
  {
    id: 'BM-GADS-04',
    specialty: 'estetyka',
    campaignName: '[BM-04] Search · Medycyna Estetyczna & Lasery Warszawa',
    adGroupName: 'Diagnostyka Skóry 3D, Przebarwienia, Rumień i RF',
    finalPath: '/lp/medycyna-estetyczna',
    utmCampaign: 'bm_estetyka_search_waw',
    defaultValuePln: 300,
    conversionEnvKey: 'NEXT_PUBLIC_GADS_LABEL_ESTETYKA',
    rsaHeadlines: [
      'Medycyna Estetyczna Warszawa',
      'Kwalifikacja i Opieka Lekarza',
      'Diagnostyka Skóry 3D · Lasery',
      'Redukcja Przebarwień i Rumienia',
      'Radiofrekwencja Mikroigłowa RF',
      'Naturalne Efekty · BM Clinic',
    ],
    rsaDescriptions: [
      'Medycyna estetyczna i laseroterapia pod opieką lekarza w BM Clinic (ul. Targowa 44, Warszawa). Indywidualny plan po diagnostyce 3D.',
      'Celowane protokoły na okolicę oka, przebarwienia, naczynka, blizny i wiotkość skóry. Sprawdź systematyczną mapę rozwiązań.',
    ],
    keywordsPhrase: [
      '"medycyna estetyczna lekarz warszawa"',
      '"laser na przebarwienia warszawa"',
      '"zamykanie naczynek twarz warszawa"',
      '"radiofrekwencja mikroigłowa warszawa"',
      '"blizny potrądzikowe laser warszawa"',
      '"diagnostyka skóry warszawa"',
    ],
    negativeKeywords: [
      'groupon',
      'modelka za darmo',
      'szkolenia medycyna estetyczna',
      'kursy dla kosmetologów',
      'tanio',
    ],
    healthcarePolicyNote:
      'UWAGA POLITYKA LEKÓW RX GOOGLE ADS: w tekstach reklam RSA celowo pominięto zastrzeżone nazwy leków na receptę (np. „Botox” / „toksyna botulinowa”), co chroni konto przed automatyczną blokadą apteczną w UE.',
  },
  {
    id: 'BM-GADS-05',
    specialty: 'proktologia',
    campaignName: '[BM-05] Search · E-Wizyty i Teleporady Telefoniczne BM Clinic',
    adGroupName: 'Teleporada Proktolog / Flebolog Doppler / Chirurg Online',
    finalPath: '/e-wizyty',
    utmCampaign: 'bm_ewizyty_teleporada_pl',
    defaultValuePln: 250,
    conversionEnvKey: 'NEXT_PUBLIC_GADS_LABEL_PROKTOLOGIA',
    rsaHeadlines: [
      'E-Wizyta Telefoniczna · BM Clinic',
      'Teleporada Proktolog i Flebolog',
      'Omówienie USG Doppler · 300 zł',
      'Lekarz Dzwoni o Wybranej Godzinie',
      'Bez Aplikacji · Cała Polska',
      'Kwalifikacja do Zabiegu Online',
    ],
    rsaDescriptions: [
      'Umów dyskretną teleporadę telefoniczną w BM Clinic (Proktologia 250 zł, Flebologia z USG Doppler 300 zł, Chirurgia 220 zł).',
      'Wywiad lekarski, omówienie wyników badań oraz e-recepta lub kwalifikacja do zabiegu laserowego wg wskazań bez wychodzenia z domu.',
    ],
    keywordsPhrase: [
      '"teleporada proktolog"',
      '"e-wizyta proktologiczna"',
      '"flebolog konsultacja online doppler"',
      '"chirurg teleporada kwalifikacja"',
      '"lekarz proktolog online polska"',
    ],
    negativeKeywords: [
      'nfz',
      'za darmo',
      'receptomat',
      'l4 na życzenie',
      'bez rozmowy',
    ],
    healthcarePolicyNote:
      'Zgodne z Google Ads Healthcare Policy i polskim prawem telemedycznym: wyraźna informacja, że e-recepta i e-zwolnienie są wystawiane wyłącznie po wywiadzie i przy wskazaniach medycznych.',
  },
  {
    id: 'BM-GADS-06',
    specialty: 'proktologia',
    campaignName: '[BM-06] Search · Proktologia dla Kierowców Zawodowych (Warszawa + 20 km)',
    adGroupName: 'Szybka Kwalifikacja i Laser LHP dla Kierowców',
    finalPath: '/proktologia/dla-kierowcow',
    utmCampaign: 'bm_proktologia_kierowcy_waw',
    defaultValuePln: 400,
    conversionEnvKey: 'NEXT_PUBLIC_GADS_LABEL_PROKTOLOGIA',
    rsaHeadlines: [
      'Proktolog dla Kierowców · Warszawa',
      'Szybki Zabieg Laserowy LHP',
      'Bez Pobytu w Szpitalu · 1 Dzień',
      'Krótki Powrót do Pracy za Kółkiem',
      'BM Clinic · ul. Targowa 44',
      'Umów Pilną Konsultację Online',
    ],
    rsaDescriptions: [
      'Szybka kwalifikacja i laserowe leczenie hemoroidów (LHP) w BM Clinic Warszawa (ul. Targowa 44) dla kierowców zawodowych i osób w trasie.',
      'Małoinwazyjna procedura ambulatoryjna 30–45 min bez hospitalizacji, z szybkim powrotem do codziennej aktywności i opieki w Bezpieczne gojenie.',
    ],
    keywordsPhrase: [
      '"proktolog dla kierowców warszawa"',
      '"hemoroidy u kierowcy leczenie laserowe"',
      '"szybki zabieg na hemoroidy bez szpitala warszawa"',
      '"laser lhp hemoroidy warszawa"',
    ],
    negativeKeywords: [
      'nfz',
      'domowe sposoby',
      'maść z apteki',
      'za darmo',
    ],
    healthcarePolicyNote:
      'Zgodne z Google Ads Healthcare Policy: neutralny opis procedury LHP i kwalifikacji lekarskiej bez obietnicy gwarantowanego terminu powrotu do pracy.',
  },
];

export const GOOGLE_ADS_TRACKING_TEMPLATE =
  '{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={_campaign}&utm_content={creative}&utm_term={keyword}';
