# Huby CL300 w kreatorze briefów

## Zakres
- Dodać do `/content-brief` trzy gotowe presety: depilacja fototypów IV–VI, ustawienia parametrów oraz CL300 vs GentleMax Pro.
- Pobrać przez Firecrawl aktualne wyniki i treści konkurencji dla tych trzech klastrów, zachowując adresy źródeł.
- Na podstawie zebranych wyników zaktualizować w publicznych hubach H1, meta title/description, strukturę H2/H3 oraz FAQ, bez zmiany zakresu medycznego ani parametrów urządzenia.
- Dodać krótkie informacje źródłowe i linkowanie między kreatorem a hubami tam, gdzie poprawia to przepływ pracy.

## Technicznie
- Wspólna, typowana konfiguracja presetów CL300 z frazami i docelowym adresem huba.
- Istniejący, chroniony dla administratora `buildContentBriefFn` pozostaje mechanizmem generowania briefu; Firecrawl pozostaje wyłącznie po stronie serwera.
- Dodać testy obejmujące kompletność trzech presetów, poprawne frazy/adresy oraz wymagane metadane i FAQ hubów.
- Sprawdzić typy, testy oraz działanie trzech stron i kreatora w podglądzie.