/**
 * Podstawowy mechanizm działania SEO / AEO BM Clinic:
 * 4 profile pacjentów z podziałem na 2 dominujące mechanizmy decyzyjne.
 *
 * Ustalenia strategiczne (dr Jan Bujok & Milenka, 2026-12-08).
 * Dokumentacja: docs/STRATEGIA_SEO_4_PROFILE_PACJENTOW.md
 */

export type SeoPatientMacroProfile =
  | 'pain-trigger-procedural'
  | 'aesthetic-aspirational-occasion';

export type SeoSpecialtyId =
  | 'proktologia'
  | 'chirurgia'
  | 'flebologia'
  | 'medycyna-estetyczna';

export interface SeoPatientProfileSpec {
  id: SeoSpecialtyId;
  label: string;
  macroProfile: SeoPatientMacroProfile;
  secondaryMacroProfile?: SeoPatientMacroProfile;
  primarySuccessMetric: string;
  targetQualificationRatePct?: number;
  decisionPsychology: string;
  coreTriggers: string[];
  seoIntentGuidelines: string[];
}

export const SEO_CORE_PATIENT_PROFILES: Record<SeoSpecialtyId, SeoPatientProfileSpec> = {
  proktologia: {
    id: 'proktologia',
    label: 'Proktologia (profil bólowo-triggerowy i zabiegowy)',
    macroProfile: 'pain-trigger-procedural',
    primarySuccessMetric: 'Pacjent zakwalifikowany do zabiegu (spełniający kryteria diagnostyczne)',
    targetQualificationRatePct: 50,
    decisionPsychology:
      'Pacjent nie przychodzi z przyjemności — zabieg kojarzy się z bólem i skaleczeniem. Decyzję uruchamia silny trigger (ból lub strach wywołany krwawieniem), gdy pacjent wie, że potrzebuje zabiegu i szuka najlepszego specjalisty.',
    coreTriggers: [
      'silny ból okolicy odbytu',
      'krwawienie (strach, potrzeba pilnej diagnostyki i zabiegu)',
      'ostry ból przy wypróżnieniu (szczelina, zakrzep brzeżny)',
      'zaawansowane hemoroidy wymagające leczenia zabiegowego',
      'przetoka okołoodbytnicza i ropień wymagające zaopatrzenia',
    ],
    seoIntentGuidelines: [
      'Celuj w frazy wyłuskujące pacjentów zdecydowanych na zabieg lub świadomych jego konieczności.',
      'Akcentuj wysoką jakość, profesjonalną opiekę i doświadczenie specjalisty.',
      'Mierz sukces kampanii odsetkiem kwalifikacji do zabiegu (cel do 50%).',
    ],
  },
  chirurgia: {
    id: 'chirurgia',
    label: 'Chirurgia ogólna (profil bólowo-triggerowy i pilnego zaopatrzenia)',
    macroProfile: 'pain-trigger-procedural',
    primarySuccessMetric: 'Pacjent zakwalifikowany do zabiegu ambulatoryjnego',
    targetQualificationRatePct: 50,
    decisionPsychology:
      'Pacjent zgłasza się dopiero wtedy, gdy ból lub stan zapalny wymusza pilną interwencję zabiegową — szuka szybkiego, pewnego i bezpiecznego zaopatrzenia u najlepszego chirurga.',
    coreTriggers: [
      'ból spowodowany ropniem (pilne nacięcie i drenaż)',
      'ból spowodowany zapaleniem kaszaka (konieczność nacięcia/usunięcia)',
      'ból wrastającego paznokcia uniemożliwiający chodzenie',
      'zmiany skórne wymagające precyzyjnego wycięcia chirurgicznego',
    ],
    seoIntentGuidelines: [
      'Buduj frazy wokół konkretnego bólu i dysfunkcji (np. niemożność chodzenia, stan zapalny kaszaka, ropień).',
      'Podkreślaj szybkie zaopatrzenie ambulatoryjne i kwalifikację zabiegową.',
      'Mierz sukces kampanii odsetkiem kwalifikacji do zabiegu (cel do 50%).',
    ],
  },
  flebologia: {
    id: 'flebologia',
    label: 'Flebologia (profil estetyczno-okolicznościowy + objawowy)',
    macroProfile: 'aesthetic-aspirational-occasion',
    secondaryMacroProfile: 'pain-trigger-procedural',
    primarySuccessMetric: 'Kwalifikacja do leczenia żylaków / pajączków (EVLT, CLaCS, skleroterapia)',
    decisionPsychology:
      'Ponad połowa decyzji wynika z chęci uporządkowania problemu estetycznego nóg przed ważnym wydarzeniem (np. ślub syna, uroczystość, lato) lub dla poprawy samopoczucia; równolegle część pacjentów motywuje ból, obrzęk i lęk przed zakrzepicą.',
    coreTriggers: [
      'chęć poprawy wyglądu nóg i samopoczucia',
      'wydarzenia okolicznościowe (np. ślub syna, wesele, wakacje)',
      'pajączki i widoczne żylaki przed ważnym wyjściem',
      'ból, ciężkość nóg, obrzęk wieczorny i obawa przed zakrzepicą',
    ],
    seoIntentGuidelines: [
      'Łącz frazy okolicznościowo-estetyczne z wyraźną ścieżką lekarskiego USG Doppler i nowoczesnych metod (EVLT/CLaCS).',
      'Uwzględniaj także trigery bólowe/krążeniowe dla pacjentów zdecydowanych na leczenie zabiegowe.',
    ],
  },
  'medycyna-estetyczna': {
    id: 'medycyna-estetyczna',
    label: 'Medycyna estetyczna (profil aspiracyjno-okolicznościowy)',
    macroProfile: 'aesthetic-aspirational-occasion',
    primarySuccessMetric: 'Konsultacja estetyczna i realizacja spersonalizowanego planu zabiegowego',
    decisionPsychology:
      'Pacjentki kierują się chęcią poprawy nastroju, wyglądu i pewności siebie, impulsem/chwilową chęcią wypróbowania zabiegu, potrzebą prywatną lub zawodową albo ważnymi wydarzeniami okolicznościowymi (np. ślub syna).',
    coreTriggers: [
      'chęć poprawy nastroju i poczucia się lepiej ze sobą',
      'impuls / chwilowa chęć wykonania lub wypróbowania zabiegu',
      'potrzeba prywatna lub zawodowa (wizerunek)',
      'wydarzenia okolicznościowe (np. ślub syna, ważne uroczystości)',
    ],
    seoIntentGuidelines: [
      'Twórz treści wokół naturalnego efektu, poprawy samopoczucia i przygotowania do ważnych okazji.',
      'Unikaj języka strachu i bólu; akcentuj bezpieczeństwo lekarskie, nowoczesne technologie i komfort.',
    ],
  },
};

export const SEO_STRATEGY_VERSION = '2026-12-08-dual-profile-aeo-telemetry';

export const AEO_AND_ENGAGEMENT_SPEC = {
  aeoConversationalQueryWordRange: { min: 30, max: 40 },
  priorityAiEngines: ['ChatGPT', 'Gemini', 'Perplexity', 'Claude', 'Grok', 'Microsoft Copilot', 'Meta AI', 'DeepSeek'] as const,
  mindmapFlowMetricsToVisualize: [
    'path_ctr',
    'page_dwell_time_seconds',
    'article_attention_read_seconds',
    'click_count_per_session',
    'ignored_elements',
    'exit_drop_off_seconds',
  ] as const,
  dailyGeminiReportSchedule: {
    timezone: 'Europe/Warsaw',
    hour: 7,
    minute: 0,
    cronEndpoint: '/api/cron/gsc-daily-report',
    requiredSections: [
      'daily_visits_and_growth_from_zero',
      'path_ctr_and_top_clicks',
      'high_interest_topics_and_articles',
      'ignored_or_low_engagement_paths',
      'dwell_time_attention_and_exit_points',
      'actionable_optimization_recommendations',
    ] as const,
  },
  seasonalityAndMetricPriorities: {
    searchPeakMonths: ['kwiecień', 'maj', 'październik', 'listopad'] as const,
    procedureQualificationPeakMonths: ['czerwiec', 'lipiec'] as const,
    highPriorityWidgets: [
      'devices_by_subspecialty',
      'warsaw_districts_vs_suburbs',
      'top_seo_queries',
      'daily_trend_28d',
    ] as const,
    lowPriorityWidgets: ['seo_opportunity_matrix', 'top_pages_raw_views'] as const,
  },
  localGeoSegmentation: {
    mode: 'local_warsaw_and_suburbs' as const,
    groups: ['dzielnice_warszawy', 'pod_warszawa_spoza_warszawy'] as const,
    planningHorizons: ['weekly', 'monthly'] as const,
    operationalGoal: 'Planowanie godzin przyjęć w kilku lokalizacjach i skupianie pacjentów do docelowej placówki',
  },
  occupationalRiskGroups: [
    {
      id: 'kierowcy-zawodowi',
      specialty: 'proktologia' as const,
      label: 'Kierowcy zawodowi (TIR, busy, taxi, transport)',
      riskFactors: ['długotrwałe siedzenie', 'brak czasu', 'wysokie ryzyko choroby hemoroidalnej i zakrzepu'],
      valueProposition: 'Szybki, profesjonalny zabieg LHP i błyskawiczny powrót do pracy zarobkowej',
      landingRoute: '/proktologia/dla-kierowcow',
    },
    {
      id: 'zawody-stojace',
      specialty: 'flebologia' as const,
      label: 'Zawody stojące (fryzjerki, handel, nauczyciele, medycy, gastronomia)',
      riskFactors: ['wielogodzinna praca na stojąco', 'obrzęki kostek wieczorem', 'żylaki i pajączki'],
      valueProposition: 'Krótkie USG Doppler i nowoczesne leczenie EVLT / CLaCS przywracające lekkość nóg',
      landingRoute: '/lp/flebologia',
    },
    {
      id: 'praca-fizyczna-i-ruch',
      specialty: 'chirurgia' as const,
      label: 'Praca fizyczna, kurierzy, sport i obuwie robocze',
      riskFactors: ['wrastający paznokieć uniemożliwiający chodzenie', 'stany zapalne kaszaka i ropnie'],
      valueProposition: 'Pilne zaopatrzenie ambulatoryjne w znieczuleniu miejscowym i szybki powrót do sprawności',
      landingRoute: '/lp/chirurgia-ogolna',
    },
    {
      id: 'zawody-wizerunkowe-i-okazje',
      specialty: 'medycyna-estetyczna' as const,
      label: 'Zawody wizerunkowe, menedżerki, praca z klientem i okazje rodzinne',
      riskFactors: ['zmęczony wygląd przed kamerą lub ważnym wydarzeniem', 'utrata jędrności, przebarwienia'],
      valueProposition: 'Naturalne, lekarskie odświeżenie laserowe i RF bez wyłączenia z aktywności zawodowej',
      landingRoute: '/lp/medycyna-estetyczna',
    },
  ] as const,
} as const;

export function getSeoMacroProfileForCluster(
  cluster: 'twarz-skora-msc' | 'sylwetka-cialo' | 'flebologia-nogi' | 'blizny-chirurgia' | 'proktologia-jelita'
): SeoPatientMacroProfile {
  if (cluster === 'proktologia-jelita' || cluster === 'blizny-chirurgia') {
    return 'pain-trigger-procedural';
  }
  return 'aesthetic-aspirational-occasion';
}
