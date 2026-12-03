// Response contracts retained from the existing Chronos module.
export const EXTRACTED_TASKS_SCHEMA = {
  type: 'OBJECT',
  properties: {
    transcript: {
      type: 'STRING',
      description: 'Dokładna transkrypcja nagrania głosowego lub odczytany tekst z pisma odręcznego.',
    },
    tasks: {
      type: 'ARRAY',
      description: 'Lista wyodrębnionych zadań do wykonania na podstawie tekstu.',
      items: {
        type: 'OBJECT',
        properties: {
          title: {
            type: 'STRING',
            description: 'Krótki, konkretny tytuł zadania (maks. 120 znaków).',
          },
          description: {
            type: 'STRING',
            description: 'Szczegółowy opis lub kontekst zadania.',
          },
          priority: {
            type: 'STRING',
            description: 'Priorytet zadania: low, medium, high lub urgent.',
          },
          dueDateOffsetDays: {
            type: 'INTEGER',
            description: 'Za ile dni od dzisiaj przypada termin wykonania (0 = dzisiaj, 1 = jutro, itp.).',
          },
          estimatedMinutes: {
            type: 'INTEGER',
            description: 'Szacowany czas wykonania w minutach (np. 15, 30, 45, 60, 120).',
          },
          tags: {
            type: 'ARRAY',
            items: { type: 'STRING' },
            description: 'Maksymalnie 4 krótkie tagi kategoryzujące zadanie.',
          },
        },
        required: ['title', 'description', 'priority', 'dueDateOffsetDays', 'estimatedMinutes', 'tags'],
      },
    },
  },
  required: ['transcript', 'tasks'],
};

export const WORK_OPTIMIZATION_SCHEMA = {
  type: 'OBJECT',
  properties: {
    executiveSummary: {
      type: 'STRING',
      description: 'Zwięzłe podsumowanie audytu jakości pracy, wąskich gardeł oraz równowagi obciążenia zespołu.',
    },
    bottleneckRiskLevel: {
      type: 'STRING',
      description: 'Poziom ryzyka opóźnień lub przeciążenia: low, medium lub high.',
    },
    estimatedTimeSavedMinutes: {
      type: 'INTEGER',
      description: 'Szacowana oszczędność czasu w minutach po wdrożeniu proponowanych usprawnień procesu.',
    },
    verificationFindings: {
      type: 'ARRAY',
      description: 'Wyniki sprawdzania poprawności i kompletności zadań (brakujące kryteria akceptacji, przeterminowane terminy, zatory w kolumnie review, brak szyfrowania wrażliwych danych).',
      items: {
        type: 'OBJECT',
        properties: {
          taskId: {
            type: 'STRING',
            description: 'ID sprawdzanego zadania lub "workspace" dla uwagi ogólnej.',
          },
          taskTitle: {
            type: 'STRING',
            description: 'Tytuł zadania, którego dotyczy uwaga.',
          },
          severity: {
            type: 'STRING',
            description: 'Waga problemu: critical, warning lub info.',
          },
          category: {
            type: 'STRING',
            description: 'Kategoria weryfikacji (np. Terminowość, Jakość opisu, Wąskie gardło, Bezpieczeństwo E2EE, Obciążenie).',
          },
          finding: {
            type: 'STRING',
            description: 'Konkretny opis wykrytej nieprawidłowości lub ryzyka.',
          },
          recommendation: {
            type: 'STRING',
            description: 'Zalecane działanie korygujące.',
          },
        },
        required: ['taskId', 'taskTitle', 'severity', 'category', 'finding', 'recommendation'],
      },
    },
    taskOptimizations: {
      type: 'ARRAY',
      description: 'Gotowe do wdrożenia jednym kliknięciem optymalizacje istniejących zadań (doprecyzowany opis z kryteriami akceptacji, urealniony czas i priorytet).',
      items: {
        type: 'OBJECT',
        properties: {
          taskId: {
            type: 'STRING',
            description: 'Dokładne ID istniejącego zadania z przesłanej listy.',
          },
          taskTitle: {
            type: 'STRING',
            description: 'Tytuł optymalizowanego zadania.',
          },
          suggestedPriority: {
            type: 'STRING',
            description: 'Zoptymalizowany priorytet: low, medium, high lub urgent.',
          },
          suggestedMinutes: {
            type: 'INTEGER',
            description: 'Urealniony czas realizacji w minutach.',
          },
          enhancedDescription: {
            type: 'STRING',
            description: 'Ulepszony, konkretny opis zadania z krótką listą kontrolną kryteriów ukończenia.',
          },
          recommendEncryption: {
            type: 'BOOLEAN',
            description: 'Czy zadanie powinno mieć włączone szyfrowanie E2EE ze względu na poufność.',
          },
          rationale: {
            type: 'STRING',
            description: 'Dlaczego ta zmiana przyspieszy lub poprawi jakość pracy.',
          },
        },
        required: [
          'taskId',
          'taskTitle',
          'suggestedPriority',
          'suggestedMinutes',
          'enhancedDescription',
          'recommendEncryption',
          'rationale',
        ],
      },
    },
    suggestedFollowUpTasks: {
      type: 'ARRAY',
      description: 'Maksymalnie 3 brakujące zadania kontrolne lub domykające luki w projekcie.',
      items: {
        type: 'OBJECT',
        properties: {
          title: { type: 'STRING' },
          description: { type: 'STRING' },
          priority: { type: 'STRING' },
          dueDateOffsetDays: { type: 'INTEGER' },
          estimatedMinutes: { type: 'INTEGER' },
          tags: {
            type: 'ARRAY',
            items: { type: 'STRING' },
          },
        },
        required: ['title', 'description', 'priority', 'dueDateOffsetDays', 'estimatedMinutes', 'tags'],
      },
    },
  },
  required: [
    'executiveSummary',
    'bottleneckRiskLevel',
    'estimatedTimeSavedMinutes',
    'verificationFindings',
    'taskOptimizations',
    'suggestedFollowUpTasks',
  ],
};

export const MALWARE_SCAN_REMEDIATION_SCHEMA = {
  type: 'OBJECT',
  properties: {
    verdict: {
      type: 'STRING',
      description: 'Werdykt skanowania kodu: clean (czysty), suspicious (podejrzany) lub malicious (wykryto złośliwy kod / krytyczne zagrożenie).',
    },
    summary: {
      type: 'STRING',
      description: 'Techniczne podsumowanie badania kodu oraz przeprowadzonego procesu neutralizacji zagrożeń.',
    },
    threats: {
      type: 'ARRAY',
      description: 'Lista wykrytych fragmentów złośliwego oprogramowania, backdoorów, obfuskacji, eksfiltracji danych lub luk RCE/Injection.',
      items: {
        type: 'OBJECT',
        properties: {
          lineNumber: {
            type: 'INTEGER',
            description: 'Przybliżony numer linii w badanym kodzie (1-indeksowany).',
          },
          threatType: {
            type: 'STRING',
            description: 'Typ zagrożenia (np. Backdoor / RCE, Eksfiltracja sekretów, Obfuskowany payload Base64, Złośliwy skrypt powłoki, Wstrzyknięcie poleceń).',
          },
          severity: {
            type: 'STRING',
            description: 'Poziom zagrożenia: critical, high, medium lub low.',
          },
          maliciousSnippet: {
            type: 'STRING',
            description: 'Krótki cytat złośliwego lub niebezpiecznego fragmentu kodu.',
          },
          analysis: {
            type: 'STRING',
            description: 'Wyjaśnienie działania szkodliwego kodu i potencjalnych skutków jego uruchomienia.',
          },
          remediationAction: {
            type: 'STRING',
            description: 'Opis sposobu wyeliminowania lub zastąpienia złośliwego fragmentu w oczyszczonym kodzie.',
          },
        },
        required: [
          'lineNumber',
          'threatType',
          'severity',
          'maliciousSnippet',
          'analysis',
          'remediationAction',
        ],
      },
    },
    remediatedCode: {
      type: 'STRING',
      description: 'Pełny, kompletny kod źródłowy po całkowitym wyeliminowaniu złośliwego oprogramowania, backdoorów i luk bezpieczeństwa, zachowujący bezpieczną logikę biznesową.',
    },
    eliminatedConstructsCount: {
      type: 'INTEGER',
      description: 'Liczba usuniętych lub zneutralizowanych niebezpiecznych konstrukcji w kodzie.',
    },
  },
  required: ['verdict', 'summary', 'threats', 'remediatedCode', 'eliminatedConstructsCount'],
};

export const SEO_AEO_OPTIMIZATION_SCHEMA = {
  type: 'OBJECT',
  properties: {
    optimizedKeyword: {
      type: 'STRING',
      description: 'Zoptymalizowana w czasie główna fraza kluczowa dopasowana do aktualnej intencji wyszukiwania i silników AEO.',
    },
    secondaryKeywords: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'Maksymalnie 5 semantycznych fraz wspierających długiego ogona.',
    },
    seoScore: {
      type: 'INTEGER',
      description: 'Ocena techniczna i treściowa SEO w skali 0-100.',
    },
    aeoScore: {
      type: 'INTEGER',
      description: 'Ocena gotowości pod silniki odpowiedzi AEO (AI Overviews / Perplexity / ChatGPT) w skali 0-100.',
    },
    projectedReachLiftPct: {
      type: 'INTEGER',
      description: 'Szacowany procentowy wzrost zasięgu organicznego i społecznościowego po wdrożeniu zmian.',
    },
    anomalyClassification: {
      type: 'STRING',
      description: 'Wykryty stan: none, reach_drop, keyword_decay, aeo_gap lub viral_spike.',
    },
    optimizedContentExcerpt: {
      type: 'STRING',
      description: 'Zoptymalizowana treść posta/sekcji zawierająca zwięzły blok bezpośredniej odpowiedzi AEO (40-60 słów) i naturalne nasycenie nową frazą.',
    },
    socialMediaAdaptation: {
      type: 'STRING',
      description: 'Gotowa adaptacja posta do mediów społecznościowych (LinkedIn / Instagram / X) ukierunkowana na maksymalizację zasięgu.',
    },
    reachAndStrategyInsights: {
      type: 'STRING',
      description: 'Konkretne wnioski dotyczące zasięgu organicznego, zasięgu społecznościowego oraz uzasadnienie ewolucji frazy w czasie.',
    },
    schemaJsonLdSnippet: {
      type: 'STRING',
      description: 'Fragment JSON-LD (FAQPage lub Article) zwiększający widoczność w AEO i Rich Results.',
    },
  },
  required: [
    'optimizedKeyword',
    'secondaryKeywords',
    'seoScore',
    'aeoScore',
    'projectedReachLiftPct',
    'anomalyClassification',
    'optimizedContentExcerpt',
    'socialMediaAdaptation',
    'reachAndStrategyInsights',
    'schemaJsonLdSnippet',
  ],
};
