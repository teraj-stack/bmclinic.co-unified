(function () {
  var STORAGE_KEY = 'bmclinic:lang';
  var EVENT_NAME = 'bm-lang-change';

  // Complete clinical & UI phrase dictionary (Polish -> International Clinical English)
  var EXACT_MAP = {
    // Global Navigation & Header / Footer
    '← Menu': '← Menu',
    'Strona główna': 'Home',
    'Proktologia': 'Proctology',
    'Żylaki i naczynka': 'Varicose & Spider Veins',
    'Żylaki i naczynka (Flebologia)': 'Phlebology & Vein Care',
    'Flebologia': 'Phlebology',
    'Chirurgia Ogólna': 'General Surgery',
    'Chirurgia ogólna': 'General Surgery',
    'Chirurgia Ogólna 1-Dnia': 'Day-Case General Surgery',
    'Chirurgia 1-Dnia': 'Day-Case Surgery',
    'Medycyna Estetyczna': 'Aesthetic Medicine',
    'Medycyna Estetyczna & 3D': 'Aesthetic Medicine & 3D',
    'Zapłać online': 'Pay Online',
    'Zapisz się': 'Book Now',
    'Zapis online': 'Online Booking',
    'Kontakt': 'Contact',
    'Kontakt i dojazd': 'Contact & Directions',
    'SafeHeal · Gojenie': 'SafeHeal · Recovery',
    'Spokojne Gojenie': 'SafeHeal · Calm Recovery',
    'Aplikacja Spokojne Gojenie →': 'SafeHeal Recovery App →',
    'Aplikacja SafeHeal · Spokojne Gojenie →': 'Open SafeHeal Recovery App →',
    'SafeHeal · Spokojne Gojenie →': 'SafeHeal · Calm Recovery →',
    'Strefa Pacjenta': 'Patient Zone',
    'Strefa': 'Patient Zone',
    'Strefa Pacjenta & 22 Zgody': 'Patient Zone & 22 Consents',
    'Wizyta': 'Book',
    'Umów wizytę': 'Book Appointment',
    'Umów wizytę online': 'Book Online',
    'Zarezerwuj wizytę online': 'Book Appointment Online',
    'Umów konsultację': 'Book Consultation',
    'Umów konsultację online': 'Book Consultation Online',
    'Umów ocenę chirurgiczną': 'Book Surgical Assessment',
    'Cennik': 'Pricing',
    'Cennik & Płatność online': 'Pricing & Online Payment',
    'Pełny cennik online →': 'Full Online Price List →',
    'Zobacz cały cennik': 'View Full Price List',
    'Zabiegi': 'Procedures',
    'Specjalizacje': 'Specialties',
    'O klinice': 'About Clinic',
    'Dla pacjenta': 'For Patients',
    'Dla Pacjenta': 'For Patients',
    'Opinie': 'Reviews',
    'Dr Jan Bujok': 'Dr Jan Bujok, MD',
    'Jak wygląda wizyta': 'Your Visit Step by Step',
    'Gabinety i Kampanie': 'Departments & Campaigns',
    'Zabiegi 1-Dnia': 'Same-Day Procedures',
    'Szybki powrót do domu po procedurach ambulatoryjnych': 'Walk-in, walk-out ambulatory procedures without hospital stay',
    'Jan Bujok · Zespół': 'Jan Bujok, MD · Medical Team',
    'Chirurg, flebolog, proktolog · poznaj lekarzy': 'Surgeon, phlebologist, proctologist · meet our specialists',
    'Rezerwacja 24/7': '24/7 Online Booking',
    'Terminy online synchronizowane z kalendarzem': 'Real-time appointment slots synced with clinic calendar',
    'Kontakt & Godziny': 'Contact & Opening Hours',
    'Godziny przyjęć': 'Opening Hours',
    'Godziny Przyjęć': 'Opening Hours',
    'Poniedziałek – Piątek: 08:00 – 20:00': 'Monday – Friday: 08:00 – 20:00',
    'Sobota – Niedziela: Zamknięte': 'Saturday – Sunday: Closed',
    'Pon - Pt: 08:00 - 20:00': 'Mon – Fri: 08:00 – 20:00',
    'Pon – Pt · 8:00 – 20:00': 'Mon – Fri · 08:00 – 20:00',
    'Sobota: Zamknięte': 'Saturday: Closed',
    'Niedziela: Zamknięte': 'Sunday: Closed',
    'Prywatny Parking': 'Private Patient Parking',
    'Bezpłatny parking': 'Free Parking',
    'Bezpłatny parking P': 'Free Parking P',
    'Bezpłatny parking dla pacjentów': 'Free private parking for patients',
    'Metro Dworzec Wileński (4 min)': 'Dworzec Wileński Metro (4 min walk)',
    'Metro Dworzec Wileński — 4 min pieszo': 'Dworzec Wileński Metro — 4 min walk',
    'Nawiguj do kliniki ↗': 'Navigate to Clinic ↗',
    'Otwórz czarno-złotą mapę dojazdu ↗': 'Open Obsidian-Gold Directions Map ↗',
    'Kanały i aplikacje BM Clinic': 'BM Clinic Channels & Apps',
    'Prywatność & RODO': 'Privacy & GDPR',
    'Polityka prywatności': 'Privacy Policy',
    'Polityką prywatności': 'Privacy Policy',
    'Regulamin': 'Terms of Service',
    'Szablony E-mail': 'Email Templates',
    'Ikony & Kanały': 'Icons & Channels',
    'Mapa strony': 'Sitemap',
    'Mapa strony ↗': 'Sitemap ↗',
    'Logowanie personelu': 'Staff Login',
    'FAQ — Pytania pacjentów': 'FAQ — Patient Questions',
    'Blog i wiedza medyczna': 'Medical Blog & Guides',
    'Technologie i lasery': 'Technologies & Lasers',

    // Contact Page
    'Skontaktuj się z Nami': 'Contact BM Clinic',
    'Dane Kontaktowe Kliniki': 'Clinic Contact Details',
    'Telefon rejestracji:': 'Reception Phone:',
    'Adres e-mail:': 'Email Address:',
    'Lokalizacja gabinetów:': 'Clinic Address:',
    'Napisz do nas': 'Send Us a Message',

    // Homepage (bmclinic-home.html)
    'WARSZAWA · WIRTUALNA KLINIKA': 'WARSAW · VIRTUAL CLINIC',
    'Wybierz przestrzeń, w której porozmawiamy o tym, w czym możemy pomóc. Spokojnie, dyskretnie, bez zbędnych formalności.':
      'Choose the clinical space where we can calmly address your health needs — discreetly, unhurriedly, and without referral.',
    'Zarezerwuj termin': 'Book Appointment',
    'Sklep & Pakiety': 'Shop & Packages',

    // === CHIRURGIA OGÓLNA — SECTION 1 (Hero, 6 Tiles, Details, Comfort Banner) ===
    'CHIRURGIA OGÓLNA · W CZYM MOGĘ DZIŚ POMÓC?': 'GENERAL SURGERY · HOW CAN WE HELP YOU TODAY?',
    'Małoinwazyjne leczenie dolegliwości, które utrudniają codzienne funkcjonowanie.':
      'Minimally invasive ambulatory treatment for everyday surgical conditions — without hospital stay.',
    'Zobacz zabiegi': 'Explore Procedures',
    'Wrastający paznokieć': 'Ingrown Toenail',
    'Laserowa ablacja macierzy — dużo mniejszy ból': 'Laser matrix ablation — significantly less post-op pain',
    'Skuteczne i komfortowe leczenie': 'Effective, comfortable outpatient treatment',
    'Laserowe opracowanie wrastającego paznokcia z laserową ablacją macierzy — precyzyjnie usuwa przyczynę wrastania i przewlekłego stanu zapalnego, wiążąc się ze znacznie mniejszym bólem po zabiegu i szybkim gojeniem.':
      'Laser ingrown toenail treatment with laser matrix ablation precisely resolves the cause of ingrowth and chronic inflammation, with significantly less post-operative pain and rapid healing.',
    'Znieczulenie przewodowe palca · czas trwania ok. 20–30 minut.':
      'Digital nerve block local anaesthesia · duration approx. 20–30 minutes.',
    'Jałowy opatrunek, odciążenie obuwia przez pierwsze dni i kontrola gojenia.':
      'Sterile dressing, comfortable footwear for the first few days, and follow-up healing check.',
    'Leczenie ran': 'Wound Care Clinic',
    'Oczyszczanie, zaopatrzenie i kontrola gojenia': 'Debridement, active dressings & healing follow-up',
    'Chirurgiczne opracowanie ran ostrych i trudno gojących się, dobór nowoczesnych opatrunków aktywnych oraz prowadzenie aż do pełnego wygojenia naskórka.':
      'Surgical debridement of acute and hard-to-heal wounds, selection of modern active dressings, and full follow-up until complete epithelialisation.',
    'Żel / znieczulenie miejscowe · indywidualny plan wizyt opatrunkowych.':
      'Topical gel / local anaesthesia · personalised dressing-change schedule.',
    'Czytelna instrukcja domowej zmiany opatrunków i bezpośredni kontakt w razie pytań.':
      'Clear home dressing instructions and direct clinic contact whenever you have questions.',
    'Zmiany skórne (znamię, kaszak)': 'Skin Lesions (Moles, Cysts, Lipomas)',
    'Bezpieczne usunięcie w warunkach ambulatoryjnych': 'Safe excision under local anaesthesia with histopathology',
    'Wycięcie znamion barwnikowych, włókniaków, kaszaków (wraz z torebką, aby zapobiec nawrotom) i tłuszczaków z założeniem delikatnego szwu kosmetycznego.':
      'Excision of melanocytic naevi, fibromas, epidermoid cysts (complete with capsule to prevent recurrence), and lipomas closed with delicate cosmetic sutures.',
    'Znieczulenie miejscowe nasiękowe · zabieg trwa ok. 15–30 minut.':
      'Local infiltration anaesthesia · procedure takes approx. 15–30 minutes.',
    'Każda wycięta zmiana skórna trafia rutynowo do badania histopatologicznego (wynik w 2–3 tyg.).':
      'Every excised skin lesion is routinely sent for histopathology analysis (results in 2–3 weeks).',
    'Drobne zabiegi chirurgiczne': 'Minor Outpatient Surgery',
    'Szybko, bez hospitalizacji': 'Fast walk-in, walk-out day-case procedures',
    'Usuwanie ciał obcych, korekta nieestetycznych blizn, szycie świeżych skaleczeń oraz wycinanie zmian tkanki podskórnej bez konieczności pobytu w szpitalu.':
      'Foreign-body removal, scar revision, suturing of fresh lacerations, and subcutaneous lesion excision without hospital admission.',
    'Tryb ambulatoryjny 1-dnia · powrót do domu bezpośrednio po zabiegu.':
      'Same-day outpatient setting · return home immediately after the procedure.',
    'Zdjęcie szwów po 5–14 dniach w zależności od okolicy anatomicznej.':
      'Suture removal after 5–14 days depending on the anatomical area.',
    'Ropnie i stany zapalne': 'Abscesses & Acute Inflammation',
    'Leczenie i drenaż': 'Immediate incision, drainage & relief',
    'Szybkie nacięcie, ewakuacja treści zapalnej i płukanie jamy ropnia, zastrzału lub zakażonego kaszaka — przynoszące natychmiastową ulgę w pulsującym bólu.':
      'Prompt incision, evacuation of inflammatory exudate, and irrigation of an abscess, felon, or infected cyst — bringing immediate relief from throbbing pain.',
    'Znieczulenie miejscowe · pilna pomoc ambulatoryjna bez zbędnego oczekiwania.':
      'Local anaesthesia · prompt outpatient care without unnecessary waiting.',
    'Kontrola sączka/opatrunku oraz w razie wskazań celowana farmakoterapia.':
      'Drain/dressing follow-up and targeted pharmacotherapy when clinically indicated.',
    'Kontrola i opieka po zabiegu': 'Post-Op Check-Up & SafeHeal Care',
    'Spokojny powrót do aktywności': 'Guided recovery with stitch removal & histopathology review',
    'Zmiana opatrunków, zdjęcie szwów, ocena blizny oraz codzienne wsparcie w aplikacji opieki pozabiegowej z wykresem gojenia i przypomnieniami.':
      'Dressing changes, suture removal, scar evaluation, and daily support in the post-op recovery app with healing progress chart and reminders.',
    'Kontrola lekarska + Aplikacja SafeHeal · Spokojne Gojenie (Chirurgia Ogólna).':
      'Physician review + SafeHeal · Calm Recovery App (General Surgery).',
    'Możliwość bezpiecznego przesłania zdjęcia gojącej się rany do oceny zespołu.':
      'Option to securely share a photo of your healing wound for clinical review.',
    'Szczegóły zabiegu i cena →': 'Procedure Details & Pricing →',
    'Bez hospitalizacji': 'No hospital stay',
    'Nowoczesne techniki': 'Modern minimally invasive techniques',
    'Szybki powrót do codzienności': 'Fast return to daily life',

    // === SECTION 2 — DR JAN BUJOK HOST WELCOME ===
    '02 · PRZYWITANIE GOSPODARZA · TWÓRCA CENTRUM MEDYCYNY LASEROWEJ':
      '02 · YOUR PHYSICIAN · FOUNDER OF THE LASER MEDICINE CENTRE',
    'Specjalista chirurgii ogólnej · Proktolog · Flebolog':
      'General Surgery Specialist · Proctologist · Phlebologist',
    'Dzień dobry — witam w gabinecie chirurgii jednego dnia. Drobne zmiany skórne, tłuszczaki czy wrastający paznokieć leczymy sprawnie w znieczuleniu miejscowym, z powrotem do domu tego samego dnia.':
      'Welcome to our day-case general surgery clinic. Minor skin lesions, lipomas, cysts, and ingrown toenails are treated gently under local anaesthesia, so you return home the very same day.',
    'Dzień dobry — witam w moim gabinecie. Wiem, że decyzja o konsultacji proktologicznej wymaga przełamania stresu, dlatego zaczynamy od spokojnej rozmowy i delikatnego badania w pełnej dyskrecji.':
      'Welcome to my practice. I understand how stressful a proctology visit can feel, so we always begin with an unhurried, discreet conversation and a gentle examination.',
    'Dzień dobry — witam w strefie flebologii BM Clinic. Każdą ocenę nóg zaczynam od dokładnego badania USG Doppler żył, aby wspólnie i bez pośpiechu ustalić przyczynę dolegliwości.':
      'Welcome to the BM Clinic Phlebology Centre. Every leg assessment starts with a thorough Duplex Doppler ultrasound so we can calmly identify the exact cause together.',
    'Dzień dobry — witam w strefie medycyny estetycznej i laseroterapii BM Clinic. Każdy plan zabiegowy opieram na cyfrowej diagnostyce skóry, bezpieczeństwie medycznym i naturalnych proporcjach.':
      'Welcome to BM Clinic Aesthetic Medicine & Laser Therapy. Every treatment plan is grounded in 3D digital skin diagnostics, clinical safety, and natural proportions.',
    'Twórca Centrum Medycyny Laserowej i modelu opieki': 'Founder of the Laser Medicine Centre and the',
    '— łączy nowoczesne technologie małoinwazyjne z empatią, dyskrecją i partnerską rozmową. Prowadzi autorskie szkolenia dla lekarzy z całego kraju.':
      'care model — combining modern minimally invasive laser technology with empathy, discretion, and open partnership. He also leads specialist training courses for physicians nationwide.',
    'lat doświadczenia': 'years of experience',
    'zabiegów laserowych': 'laser procedures',
    'przeszkolonych lekarzy': 'physicians trained',
    'Zobacz, jak wygląda wizyta': 'See How Your Visit Works',
    'Czym się zajmujemy': 'What We Treat',

    // === SECTION 3 — HOW YOUR VISIT WORKS ===
    '03 · JAK WYGLĄDA WIZYTA KROK PO KROKU': '03 · YOUR VISIT STEP BY STEP',
    'Jak wygląda wizyta i zabieg 1-dnia?': 'How Does a Same-Day Surgical Visit Work?',
    'Sprawna ścieżka ambulatoryjna bez pobytu w szpitalu. Kliknij etap, aby zobaczyć przebieg krok po kroku.':
      'A streamlined outpatient pathway without hospital admission. Tap any step to see what to expect.',
    '01 · Ocena zmiany': '01 · Lesion Assessment',
    'Kwalifikacja chirurgiczna i plan cięcia': 'Surgical Qualification & Incision Plan',
    'Chirurg bada znamię, tłuszczaka, kaszaka lub wał paznokciowy i dokładnie wyjaśnia przebieg usunięcia oraz przewidywany wygląd blizny.':
      'Your surgeon examines the mole, lipoma, cyst, or nail fold and clearly explains the removal technique and expected scar appearance.',
    'Możliwość wykonania drobnego zabiegu już podczas pierwszej wizyty.':
      'Minor outpatient procedures can often be performed during the very first visit.',
    '02 · Znieczulenie': '02 · Local Anaesthesia',
    'Komfortowe znieczulenie miejscowe': 'Gentle Local Anaesthesia',
    'Podajemy nowoczesne znieczulenie miejscowe cienką igłą — sam zabieg przebiega bezboleśnie i w spokojnej atmosferze.':
      'Modern local anaesthesia is administered with a fine needle so the procedure itself is painless and calm.',
    'Nie wymaga narkozy ogólnej ani bycia na czczo.':
      'No general anaesthesia and no fasting required.',
    '03 · Krótki zabieg': '03 · Short Procedure',
    'Precyzyjne usunięcie i szwy kosmetyczne': 'Precise Removal & Cosmetic Sutures',
    'Procedura trwa zazwyczaj 20–40 minut. Stosujemy delikatne szwy zbliżające brzegi skóry bez nadmiernego napięcia.':
      'The procedure typically takes 20–40 minutes using fine cosmetic sutures to minimise tension and support clean healing.',
    'Wycięte zmiany skórne rutynowo kierujemy do badania histopatologicznego.':
      'Excised skin lesions are routinely sent for histopathological evaluation.',
    '04 · Powrót do domu': '04 · Return Home',
    'Jasne zalecenia opatrunkowe i kontrola': 'Clear Dressing Plan & Follow-Up',
    'Bezpośrednio po zabiegu wracasz do domu z instrukcją pielęgnacji rany, aplikacją Spokojne Gojenie i terminem zdjęcia szwów.':
      'You return home right after the procedure with written wound-care instructions, SafeHeal app access, and your suture-removal date.',
    'Stały kontakt z kliniką przez cały 9-dniowy okres gojenia.':
      'Ongoing clinic support throughout the 9-day recovery period.',
    'Dalej: Czym się zajmujemy': 'Next: What We Treat',

    // === SECTION 4 — WHAT WE DO + SAFETY SHIELD + FAQS ===
    '04 · CZYM SIĘ ZAJMUJEMY': '04 · WHAT WE TREAT',
    'Nowoczesna diagnostyka i zabiegi w skrócie': 'Modern Diagnostics & Procedures at a Glance',
    'Kliknij zabieg, aby szybko sprawdzić przebieg w znieczuleniu miejscowym.':
      'Select a procedure to quickly review how it is performed under local anaesthesia.',
    'Pełna strona Chirurgii': 'Full General Surgery Page',
    'Usuwanie znamion': 'Mole Excision',
    'Z badaniem wycinka': 'Includes Histopathology',
    'Chirurgiczne wycięcie znamion i zmian skórnych': 'Surgical Excision of Moles & Skin Lesions',
    'Bezpieczne wycięcie z marginesem zdrowej tkanki oraz rutynowym badaniem histopatologicznym.':
      'Safe excision with a healthy tissue margin and routine histopathological analysis.',
    'Estetyczne szycie zmniejszające widoczność blizny po wygojeniu.':
      'Delicate cosmetic suturing designed for minimal scar visibility.',
    'Zabieg ok. 30 min · zdjęcie szwów po 7–14 dniach.':
      'Procedure approx. 30 min · suture removal in 7–14 days.',
    'Tłuszczaki i kaszaki': 'Lipomas & Cysts',
    'Usunięcie z torebką': 'Complete Capsule Removal',
    'Usuwanie tłuszczaków oraz torbieli skórnych (kaszaków)': 'Lipoma & Epidermoid Cyst Removal',
    'Wyłuszczenie guzka podskórnego wraz z całą torebką przez niewielkie nacięcie skóry.':
      'Complete enucleation of the subcutaneous nodule and its capsule through a minimal skin incision.',
    'Ograniczenie ryzyka odrostu i nawracających stanów zapalnych.':
      'Reduces the risk of recurrence and repeated inflammation.',
    'Powrót do domu bezpośrednio po założeniu opatrunku.':
      'Return home immediately after sterile dressing placement.',
    'Laserowa ablacja macierzy · Dużo mniejszy ból': 'Laser Matrix Ablation · Much Less Pain',
    'Laserowe opracowanie wrastającego paznokcia (laserowa ablacja macierzy)':
      'Laser Ingrown Toenail Treatment (Laser Matrix Ablation)',
    'Precyzyjna laserowa ablacja macierzy wrastającego brzegu płytki — znacznie mniejszy ból po zabiegu niż w metodzie klasycznej.':
      'Precise laser ablation of the ingrown nail-edge matrix — markedly less post-operative pain than conventional surgery.',
    'Skuteczne usunięcie przyczyny wrastania i stanu zapalnego wału paznokciowego przy minimalnym ryzyku nawrotu.':
      'Eliminates the root cause of nail ingrowth and nail-fold inflammation with minimal recurrence risk.',
    'Spokojne chodzenie w luźnym obuwiu od następnego dnia.':
      'Comfortable walking in loose footwear from the very next day.',
    'Szycie i rany': 'Sutures & Wounds',
    'Opieka 9-dniowa': '9-Day Recovery Care',
    'Drobne zabiegi ambulatoryjne, szwy i kontrola gojenia': 'Minor Outpatient Procedures, Sutures & Healing Review',
    'Zaopatrzenie drobnych zmian, wymiana opatrunków, zdjęcie szwów i omówienie wyniku histopatologii.':
      'Minor lesion care, dressing changes, stitch removal, and review of your histopathology report.',
    'Wsparcie aplikacji Spokojne Gojenie przez pierwsze 9 dni po zabiegu.':
      'Daily guidance via the SafeHeal · Calm Recovery app for the first 9 days post-op.',
    'Indywidualny plan pielęgnacji blizny (żele silikonowe + SPF).':
      'Tailored scar-care plan (silicone gels + SPF 50+ protection).',
    'Sprawdź cenę i termin': 'Check Pricing & Slots',
    'Szczegółowy opis →': 'Full Procedure Guide →',

    // Safety Clearance Shield (Chirurgia)
    'Tarcza Bezpieczeństwa · Spokojna Ocena Chirurgiczna': 'Safety Clearance Shield · Calm Surgical Assessment',
    'Zmiana łagodna lub gojenie prawidłowe — pełen spokój.': 'Benign Lesion or Healthy Healing — Complete Peace of Mind.',
    'Wszystko w porządku · Brak dalszych zaleceń zabiegowych': 'All Clear · No Further Procedures Needed',
    'Po ocenie zmiany skórnej, dermatoskopii lub kontroli rany pacjent otrzymuje potwierdzenie Tarczy Dobrego Wyniku, jeśli wszystko przebiega prawidłowo i dalsze zabiegi nie są potrzebne.':
      'Following lesion assessment, dermoscopy, or wound review, patients receive our All-Clear Shield confirming healthy healing with no unnecessary procedures.',
    'Konkretny status po wizycie lub kontroli histopatologicznej.':
      'Clear clinical confirmation after your visit or histopathology review.',

    // Chirurgia FAQs
    'Czy chirurgiczne usunięcie znamienia, kaszaka lub wrastającego paznokcia boli?':
      'Is surgical removal of a mole, cyst, or ingrown toenail painful?',
    'Sam zabieg jest bezbolesny dzięki znieczuleniu miejscowemu — odczuwalne bywa jedynie krótkie ukłucie na początku i delikatny dotyk. Po ustąpieniu znieczulenia przez pierwsze 24–48 godzin może pojawić się łagodna tkliwość rany, którą łatwo łagodzą standardowe leki przeciwbólowe dostępne bez recepty.':
      'The procedure itself is painless under local anaesthesia — you only feel a brief pinch at the start and light pressure. Mild tenderness over the first 24–48 hours is easily managed with standard over-the-counter pain relief.',
    'Kiedy po wycięciu zmiany można myć i moczyć zszytą ranę?':
      'When can I wash or wet a sutured wound after excision?',
    'Świeżo zszytej rany nie należy długo moczyć (kąpiele w wannie, basen) aż do zdjęcia szwów. Krótki prysznic jest zazwyczaj możliwy po 24–48 godzinach przy zabezpieczeniu rany jałowym opatrunkiem wodoszczelnym i delikatnym osuszeniu oraz dezynfekcji po kąpieli.':
      'Avoid soaking a fresh sutured wound (baths, swimming pools) until sutures are removed. A brief shower is usually fine after 24–48 hours with a waterproof sterile dressing, followed by gentle drying and disinfection.',
    'Po ilu dniach zdejmuje się szwy i jak dbać o bliznę?':
      'When are sutures removed and how should I care for the scar?',
    'Szwy na twarzy i szyi zdejmuje się zwykle po 4–7 dniach, a na tułowiu i kończynach po 7–14 dniach. Po zagojeniu naskórka rekomendujemy żele lub plastry silikonowe oraz ochronę blizny filtrem SPF 50+ przez minimum 6 miesięcy.':
      'Face and neck sutures are typically removed after 4–7 days; trunk and limb sutures after 7–14 days. Once healed, we recommend silicone gels or sheets and SPF 50+ sun protection for at least 6 months.',
    'Jak długo czeka się na wynik badania histopatologicznego?':
      'How long do histopathology results take?',
    'Każde wycięte chirurgicznie znamię lub wymagająca weryfikacji zmiana skórna trafia do badania histopatologicznego. Na wynik czeka się zazwyczaj od 2 do 3 tygodni — po otrzymaniu opisu lekarz omawia go z pacjentem i przekazuje dalsze zalecenia.':
      'Every surgically excised mole or skin lesion requiring verification is sent for histopathology. Results typically take 2–3 weeks, after which the physician reviews the report with you and provides next steps.',

    // === SECTION 5 — LOCATION ===
    '05 · JAK NAS ZNALEŹĆ': '05 · HOW TO FIND US',
    'Gdzie się znajdujemy i jak do nas trafić?': 'Where to Find Us & How to Arrive',
    'Zapraszamy do': 'Welcome to',
    'BM Clinic przy ul. Targowej 44 w Warszawie': 'BM Clinic at 44 Targowa Street in Warsaw',
    '. Wizyty planujemy na konkretną godzinę — dyskretnie, bez kolejek i bez konieczności posiadania skierowania.':
      '. Appointments are scheduled for an exact time — discreetly, without queues, and with no referral required.',
    'Adres kliniki': 'Clinic Address',
    'ul. Targowa 44, Warszawa': '44 Targowa St, Warsaw',
    'BM Clinic · wejście z poziomu parteru / windy': 'BM Clinic · ground-floor & elevator access',
    'Rejestracja bez skierowania': 'No referral required',
    'Parking i komunikacja miejska': 'Free Parking & Public Transit',
    'Bezpłatny parking dla pacjentów pod kliniką oraz szybki dojazd metrem (stacja Dworzec Wileński — 4 min pieszo) i tramwajami wzdłuż ul. Targowej.':
      'Free private patient parking right by the clinic, plus quick access by Metro Line M2 (Dworzec Wileński station — 4 min walk) and trams along Targowa Street.',
    'Otwórz nawigację Google Maps ↗': 'Open in Google Maps ↗',

    // === SECTION 6 — VERIFIED REVIEWS ===
    '06 · OPINIE PACJENTÓW': '06 · PATIENT REVIEWS',
    'Co mówią pacjenci po wizycie u dr. Jana Bujoka': 'What Patients Say After Visiting Dr Jan Bujok',
    '· ponad 325 zweryfikowanych opinii (ZnanyLekarz.pl)': '· over 325 verified reviews (ZnanyLekarz.pl)',
    'Nigdy w życiu nie spotkałem lekarza z tak holistycznym podejściem do leczenia. Bardzo dokładny wywiad, doktor dokładnie tłumaczy każdy etap postępowania.':
      'I have never met a physician with such a holistic approach. Very thorough history-taking — the doctor clearly explains every single step of treatment.',
    'Absolutnie wszystko idealnie. Bardzo empatyczny, konkretny, komunikatywny i profesjonalny lekarz. Pełen spokój w gabinecie.':
      'Absolutely ideal in every way. Empathetic, clear, communicative, and highly professional — total calm in the consultation room.',
    'Szczegółowo wyjaśnia problem, tłumaczy dokładnie leczenie i pozostaje z pacjentem w kontakcie po wizycie. W końcu śpię spokojnie — dziękuję!':
      'Explains the condition in detail, outlines the treatment clearly, and stays in touch after the visit. I finally sleep peacefully — thank you!',
    'W trudnej dla mnie sytuacji doktor Bujok pozwolił mi poczuć spokój. Z ogromnym zaangażowaniem podjął się leczenia i nie przeoczył żadnego szczegółu.':
      'During a difficult moment for me, Dr Bujok brought genuine peace of mind. He approached my treatment with remarkable dedication and attention to every detail.',
    'Doktor przeprowadził dokładny wywiad i wszystko rzeczowo wyjaśnił. Poświęcił czas pacjentowi bez żadnego pośpiechu i przedstawił metody leczenia.':
      'The doctor took a thorough history and explained everything clearly, without rushing, walking me through every treatment option.',
    'Świetny lekarz — dokładnie wyjaśnił, na czym polega problem oraz jak będzie przebiegać leczenie i powrót do formy w kolejnych dniach.':
      'Outstanding doctor — explained the problem clearly as well as the treatment plan and day-by-day recovery.',
    'Polecam pana doktora za ogromne zaangażowanie, szczegółowe wyjaśnienia oraz spokój i czas poświęcony podczas całej wizyty.':
      'I wholeheartedly recommend Dr Bujok for his dedication, clear explanations, calm demeanour, and generous time during the visit.',
    'Pan Doktor rzeczowo wyjaśnia schorzenia z pełnym zaangażowaniem. Od pierwszej minuty pacjent czuje się bezpiecznie i zaopiekowany.':
      'Dr Bujok explains medical issues clearly with full commitment. From the very first minute you feel safe and genuinely cared for.',

    // === SECTION 7 — PRICING ===
    '07 · CENY KONSULTACJI I LECZENIA': '07 · CONSULTATION & PROCEDURE PRICING',
    'Przejrzyste koszty leczenia': 'Transparent Treatment Pricing',
    'Dokładny plan oraz całkowity koszt zabiegu lekarz potwierdza zawsze podczas konsultacji i badania — bez zaskoczeń i bez ukrytych opłat.':
      'Your physician always confirms the exact treatment plan and total cost during consultation — with full transparency and zero hidden fees.',
    'Pierwszy krok': 'First Step',
    'Konsultacja chirurgiczna kwalifikacyjna': 'Surgical Qualification Consultation',
    'Ocena zmiany, omówienie zabiegu w znieczuleniu miejscowym i gojenia':
      'Lesion evaluation, local-anaesthesia procedure plan, and healing overview',
    'Laserowe opracowanie wrastającego paznokcia (ablacja macierzy)':
      'Laser Ingrown Toenail Treatment (Laser Matrix Ablation)',
    'Laserowa ablacja macierzy w znieczuleniu miejscowym — dużo mniejszy ból po zabiegu':
      'Laser matrix ablation under local anaesthesia — significantly less post-op pain',
    'Laserowe usuwanie zmian skórnych': 'Laser Skin Lesion Removal',
    'Laserowe i chirurgiczne usuwanie zmian skórnych': 'Laser & Surgical Skin Lesion Removal',
    'Laserowe i chirurgiczne usuwanie zmian skórnych i znamion': 'Laser & Surgical Removal of Moles & Skin Lesions',
    'Laserowe i chirurgiczne usuwanie znamion, włókniaków i kaszaków': 'Laser & surgical removal of moles, fibromas, and cysts',
    'Precyzyjne laserowe lub chirurgiczne usunięcie znamion, włókniaków i zmian skórnych': 'Precise laser or surgical removal of moles, fibromas, and skin lesions',
    'Precyzyjne laserowe usuwanie zmian skórnych (włókniaki, brodawki, drobne zmiany łagodne) oraz chirurgiczne wycięcie znamion barwnikowych, kaszaków (wraz z torebką) i tłuszczaków w znieczuleniu miejscowym.': 'Precise laser removal of benign skin lesions (fibromas, warts) and surgical excision of moles, epidermoid cysts (with capsule), and lipomas under local anaesthesia.',
    'Zabiegi w znieczuleniu miejscowym': 'Procedures Under Local Anaesthesia',
    'Ambulatoryjne zabiegi 1-dnia (kaszaki, tłuszczaki, drobne zmiany) bez hospitalizacji': 'Outpatient day-case procedures (cysts, lipomas, minor lesions) without hospital stay',
    'Laserowe opracowanie wrastającego paznokcia (laserowa ablacja macierzy)': 'Laser Ingrown Toenail Treatment (Laser Matrix Ablation)',
    'Laserowe leczenie żylaków (EVLT/EVLA)': 'Laser Varicose Vein Treatment (EVLT/EVLA)',
    'Konsultacja flebologiczna z USG Doppler': 'Phlebology Consultation with Duplex Doppler Ultrasound',
    'Mikroflebektomia piankowa': 'Foam Microphlebectomy',
    'Konsultacja proktologiczna z anoskopią': 'Proctology Consultation with Anoscopy',
    'Laserowe leczenie hemoroidów (LHP)': 'Laser Haemorrhoid Treatment (LHP)',
    'Leczenie przetoki okołoodbytniczej (FiLaC)': 'Perianal Fistula Laser Closure (FiLaC)',
    'Leczenie szczeliny odbytu toksyną botulinową': 'Anal Fissure Treatment with Botulinum Toxin',
    'Laserowa plastyka okolicy odbytu (Usuwanie fałdów okołoodbytniczych)': 'Laser Perianal Skin-Tag Removal & Plasty',
    'Ocena zmiany, omówienie zabiegu laserowego lub chirurgicznego i planu gojenia': 'Lesion evaluation, laser or surgical plan, and guided healing overview',
    'Chirurgiczne usunięcie znamienia skórnego': 'Surgical Mole Excision',
    'Znieczulenie miejscowe, szwy kosmetyczne i badanie wycinka':
      'Local anaesthesia, cosmetic sutures, and histopathology sample',
    'Laserowe opracowanie wrastającego paznokcia z ablacją macierzy': 'Laser Ingrown Toenail Treatment with Matrix Ablation',
    'Usunięcie kaszaka': 'Epidermoid Cyst Removal',
    'Usunięcie tłuszczaka': 'Lipoma Removal',
    'Kontrola po zabiegu chirurgicznym': 'Post-Op Surgical Follow-Up',
    'Kontrola po zabiegu naczyniowym': 'Post-Op Vascular Follow-Up',
    'Kontrola po zabiegu proktologicznym': 'Post-Op Proctology Follow-Up',
    'Rektoskopia z konsultacją': 'Rectoscopy with Consultation',
    'Ambulatoryjne leczenie hemoroidów metodą Barrona (jeden guzek)': 'Outpatient Barron Rubber Band Ligation (single pile)',
    'Laserowe leczenie torbieli włosowej (SiLaC)': 'Laser Pilonidal Sinus Ablation (SiLaC)',
    'Usunięcie pojedynczej, małej brodawki okolicy odbytu': 'Removal of Single Small Perianal Skin Lesion',
    'Laserowe zamykanie naczynek na nogach (mały obszar)': 'Laser Leg Spider Vein Removal (small area)',
    'Laserowe zamykanie naczynek na twarzy (mały obszar)': 'Laser Facial Vein Removal (small area)',
    'Flebologia i laseroterapia': 'Phlebology & Laser Therapy',
    'Usunięcie kaszaka / torbieli skórnej z torebką': 'Epidermoid Cyst Removal (with Capsule)',
    'Zabieg jednego dnia ograniczający ryzyko nawrotu':
      'Same-day procedure minimising the risk of recurrence',
    'Chirurgiczne usunięcie tłuszczaka': 'Surgical Lipoma Removal',
    'Wyłuszczenie zmiany podskórnej z planową kontrolą':
      'Subcutaneous nodule enucleation with scheduled follow-up',

    // === FOOTER CONTACT / BOOK / PAY ===
    'KONTAKT · ZAPIS ONLINE · ZAPŁATA ONLINE': 'CONTACT · ONLINE BOOKING · ONLINE PAYMENT',
    'Umów wizytę lub zostaw kontakt': 'Book an Appointment or Request a Callback',
    'Wybierz dogodny termin online, opłać konsultację elektronicznie lub skorzystaj z formularza kontaktowego.':
      'Pick a convenient time online, prepay for your consultation, or leave your number via the contact form.',
    'Zapisz się online na wizytę': 'Book Your Appointment Online',
    'Pełny formularz kontaktowy →': 'Full Contact Form →',
    'BM Clinic · ul. Targowa 44, Warszawa': 'BM Clinic · 44 Targowa St, Warsaw',
    'Formularz kontaktowy': 'Contact Form',
    'Poufne oddzwonienie': 'Discreet Callback',
    'Imię *': 'First Name *',
    'Jak mamy się zwracać?': 'How should we address you?',
    'Numer telefonu *': 'Phone Number *',
    'Wybrany objaw lub pytanie (opcjonalnie)': 'Selected topic or question (optional)',
    'Np. dogodna pora rozmowy lub pytanie przed wizytą': 'E.g. preferred callback time or pre-visit question',
    'Wyrażam zgodę na poufny kontakt telefoniczny w celu udzielenia odpowiedzi i umówienia wizyty zgodnie z':
      'I consent to a discreet phone callback to answer my inquiry and arrange an appointment in accordance with the',
    'Wyślij formularz kontaktowy': 'Send Contact Request',
    'Wysyłanie zgłoszenia…': 'Sending request…',
    '© 2026 BM Clinic · Dr Jan Bujok · ul. Targowa 44, Warszawa': '© 2026 BM Clinic · Dr Jan Bujok, MD · 44 Targowa St, Warsaw',

    // === INDIVIDUAL CHIRURGIA SERVICE DETAIL SUBPAGES (/uslugi/chirurgia-ogolna/[slug]) ===
    'Wszystkie zabiegi: Chirurgia Ogólna': 'All Procedures: General Surgery',
    'Chirurgia Ogólna · Zabieg 1-Dnia': 'General Surgery · Same-Day Procedure',
    'Orientacyjny koszt': 'Estimated Price',
    'Czas wizyty': 'Visit Duration',
    'Tryb wykonania': 'Clinical Setting',
    'Ambulatoryjnie · bez szpitala': 'Outpatient · No Hospital Stay',
    'Na czym polega procedura?': 'What Does the Procedure Involve?',
    'Standard zabiegowy BM Clinic': 'BM Clinic Surgical Standard',
    'Skuteczne znieczulenie miejscowe bez narkozy': 'Effective local anaesthesia without general sedation',
    'Szybki powrót do domu tego samego dnia': 'Return home comfortably the very same day',
    'Pełna instrukcja pielęgnacji rany i blizny': 'Complete wound and scar care instructions',
    'Dostęp do aplikacji SafeHeal · Spokojne Gojenie': 'Access to the SafeHeal · Calm Recovery app',
    'Przebieg wizyty': 'Visit Pathway',
    'Jak wygląda leczenie krok po kroku': 'Treatment Step by Step',
    'Kwalifikacja i rozmowa z lek. Janem Bujokiem': 'Qualification & Consultation with Dr Jan Bujok',
    'Spokojna ocena zmiany lub dolegliwości, omówienie metody leczenia, znieczulenia oraz ewentualnego badania histopatologicznego.':
      'Calm assessment of your lesion or concern, discussion of technique, local anaesthesia, and histopathology if indicated.',
    'Sprawny zabieg w znieczuleniu miejscowym': 'Gentle Procedure Under Local Anaesthesia',
    'Procedura odbywa się w sterylnej sali zabiegowej bez konieczności hospitalizacji — wracasz do domu tego samego dnia.':
      'Performed in a sterile procedure suite without hospital stay — you return home the same day.',
    'Opatrunek, kontrola i opieka SafeHeal': 'Dressing, Follow-Up & SafeHeal Support',
    'Otrzymujesz jasne zalecenia domowe, termin kontroli lub zdjęcia szwów oraz dostęp do aplikacji SafeHeal · Spokojne Gojenie.':
      'You receive clear home care instructions, your follow-up or stitch-removal date, and SafeHeal app support.',
    'Pozostałe zabiegi z zakresu Chirurgii Ogólnej': 'Other General Surgery Procedures',
    'Strona główna Chirurgii →': 'General Surgery Overview →',

    // SafeHeal Post-Op Care App
    '· Spokojne Gojenie': '· Calm Recovery',
    '📲 Zainstaluj SafeHeal': '📲 Install SafeHeal App',
    '📲 Dodaj SafeHeal do telefonu': '📲 Add SafeHeal to Phone',
    '⬇️ Plik skrótu HTML': '⬇️ HTML Shortcut',
    '📲 Zainstaluj aplikację „SafeHeal” na ekranie telefonu': '📲 Install the SafeHeal App on Your Phone (iOS & Android)',
    'Działa pełnoekranowo z ikony na telefonie (iOS / Android) i łączy się w czasie rzeczywistym z bazą danych BM Clinic oraz opieką Pani Milenki.':
      'Runs full-screen from your home screen on iPhone & Android, synced in real time with the BM Clinic database and Coordinator Milenka.',
    'Aplikacja przeglądarkowa spójna z bazą kliniki': 'Live browser web-app synced with clinic database',
    '← Lewy wąs: Ból': '← Left Hand: Pain',
    'Prawy wąs: Niepokój →': 'Right Hand: Worry →',
    'DOBRE GOJENIE · 10:10': 'GOOD HEALING · 10:10',
    'PILNY KONTAKT MILENKI': 'URGENT CALL FROM MILENKA',
    '🌿 Pistacjowe wąsy uniesione (10:10) — spokojne, prawidłowe gojenie!':
      '🌿 Pistachio hands raised (10:10) — calm, healthy recovery!',
    '📞 Opuszczone wąsy — Milenka otrzyma sygnał do pilnej rozmowy.':
      '📞 Hands lowered — Coordinator Milenka will receive a priority call alert.',
    'Działy': 'Depts',
    'Opatrunek': 'Dressing',
    'Zegar 10:10': '10:10 Dial',
    '9 Dni': '9 Days',
    'Telefon': 'Call',
    'Gotowe ✓': 'Done ✓',
    'Brak bólu': 'No pain',
    'Świetnie': 'Great',
    'Łagodny': 'Mild',
    'Spokój': 'Calm',
    'Umiarkowany': 'Moderate',
    'Pytanie': 'Question',
    'Wyraźny': 'Notable',
    'Niepokój': 'Concern',
    'Silny': 'Strong',
    'Pilne': 'Urgent',
    'Bardzo silny': 'Severe',
    'Alarm': 'Alert',

    // Milenka Coordinator & Login
    '📲 Zainstaluj na telefonie Milenki (iOS / Android)': '📲 Install on Milenka’s Phone (iOS / Android)',
    'Wszystkie 4 działy': 'All 4 Departments',
    'Pacjenci w opiece': 'Patients in Care',
    'Aktywni dziś w aplikacji': 'Active Today in App',
    'Oczekuje na wiadomość': 'Awaiting Check-In',
    'Strefa Autoryzacji & CMS Online': 'Staff Authorization & Live CMS',
    'Logowanie do systemu BM Clinic': 'Sign In to BM Clinic System',
    'Adres e-mail': 'Email Address',
    'Tryb dostępu': 'Access Role',
    'Zaloguj się i przejdź do panelu': 'Sign In & Open Dashboard'
  };

  // Substring / pattern replacements for interpolated React text fragments
  var SUBSTRING_PAIRS = [
    ['Podgląd QR na telefon', 'QR Phone Preview'],
    ['Generuję QR…', 'Generating QR…'],
    ['Widok iPhone', 'iPhone View'],
    ['Szeroki ekran', 'Wide Screen'],
    ['Drobne zabiegi,', 'Minor Procedures,'],
    ['realna ulga', 'Real Relief'],
    ['Zabiegi ambulatoryjne', 'Outpatient Procedures'],
    ['w komfortowych warunkach', 'in Calm, Private Comfort'],
    ['Wybrany zabieg ·', 'Selected Procedure ·'],
    ['01 · Podochirurgia', '01 · Nail Surgery'],
    ['02 · Ambulatorium Ran', '02 · Wound Care'],
    ['03 · Dermatochirurgia', '03 · Dermatosurgery'],
    ['04 · Chirurgia 1-Dnia', '04 · Day-Case Surgery'],
    ['05 · Interwencja Pilna', '05 · Urgent Care'],
    ['06 · SafeHeal · Spokojne Gojenie', '06 · SafeHeal · Calm Recovery'],
    ['Znieczulenie i czas:', 'Anaesthesia & Duration:'],
    ['Po zabiegu:', 'Post-Op Care:'],
    ['ETAP ', 'STEP '],
    [' Z 04', ' OF 04'],
    ['Następny etap (', 'Next step ('],
    ['Dokonaj zapłaty online (', 'Pay online now ('],
    ['zł · BLIK / Przelewy24)', 'PLN · BLIK / Card)'],
    ['Konsultacja specjalistyczna', 'Specialist Consultation'],
    ['Wizyta i plan leczenia', 'Visit & Treatment Plan'],
    ['Konsultacja chirurgiczna', 'Surgical Consultation'],
    ['Konsultacja i diagnostyka', 'Consultation & Diagnostics'],
    ['Zabieg jednego dnia', 'Same-Day Procedure'],
    ['Konsultacja lekarska', 'Medical Consultation'],
    ['Konsultacja i kwalifikacja', 'Consultation & Qualification'],
    ['Sierpień ', 'August '],
    ['Styczeń ', 'January '],
    ['Maj ', 'May '],
    ['Luty ', 'February '],
    ['Lipiec ', 'July '],
    ['Wrzesień ', 'September '],
    ['Marzec ', 'March '],
    ['Telefon:', 'Phone:'],
    ['(Pon–Pt 8:00–20:00)', '(Mon–Fri 08:00–20:00)'],
    ['od ', 'from '],
    [' zł', ' PLN'],
    ['ok. ', 'approx. '],
    ['Rezerwacja wizyty', 'Book an Appointment'],
    ['Dokumenty przed zabiegiem', 'Pre-Procedure Documents'],
    ['Wypełnij ankietę', 'Complete Health Form'],
    ['Świadoma zgoda', 'Informed Consent'],
    ['BM Clinic · ul. Targowa 44, Warszawa · lek. Jan Bujok, specjalista chirurgii ogólnej', 'BM Clinic · 44 Targowa St, Warsaw · Dr Jan Bujok, MD, General Surgeon'],
    ['Wszelkie prawa zastrzeżone.', 'All rights reserved.']
  ];

  var origTextNodes = new WeakMap();
  var lastWrittenNodes = new WeakMap();
  var origAttrs = new WeakMap();
  var isApplying = false;

  function getLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('lang');
      if (q === 'en' || q === 'pl') {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      var saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'pl';
    } catch (e) {
      return 'pl';
    }
  }

  function translateString(plStr) {
    var trimmed = plStr.trim();
    if (!trimmed) return plStr;
    if (EXACT_MAP[trimmed]) {
      return plStr.replace(trimmed, EXACT_MAP[trimmed]);
    }
    // Also strip Polish curly quotes „...” when matching reviews or doctor welcome
    if (trimmed.charAt(0) === '„' && trimmed.charAt(trimmed.length - 1) === '”') {
      var inner = trimmed.slice(1, -1).trim();
      if (EXACT_MAP[inner]) {
        return plStr.replace(trimmed, '“' + EXACT_MAP[inner] + '”');
      }
    }
    // Check leading checkmark "✓ "
    if (trimmed.indexOf('✓ ') === 0) {
      var afterCheck = trimmed.slice(2).trim();
      if (EXACT_MAP[afterCheck]) {
        return plStr.replace(trimmed, '✓ ' + EXACT_MAP[afterCheck]);
      }
    }
    var out = plStr;
    for (var i = 0; i < SUBSTRING_PAIRS.length; i++) {
      var from = SUBSTRING_PAIRS[i][0];
      var to = SUBSTRING_PAIRS[i][1];
      if (out.indexOf(from) !== -1) {
        out = out.split(from).join(to);
      }
    }
    return out;
  }

  function applyTranslation(lang) {
    if (isApplying || !document.body) return;
    isApplying = true;
    try {
      document.documentElement.lang = lang;
      document.documentElement.setAttribute('data-bm-lang', lang);

      // Update all static PL/EN buttons if present
      var btns = document.querySelectorAll('[data-bm-set-lang]');
      for (var b = 0; b < btns.length; b++) {
        var target = btns[b].getAttribute('data-bm-set-lang');
        var active = target === lang;
        btns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
        if (btns[b].classList.contains('bm-lang-btn')) {
          btns[b].style.background = active ? '#e7c667' : 'transparent';
          btns[b].style.color = active ? '#141109' : '#e5e7eb';
          btns[b].style.fontWeight = active ? '800' : '600';
        }
      }

      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          var tag = p.tagName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'TEXTAREA') {
            return NodeFilter.FILTER_REJECT;
          }
          if (p.closest('[data-no-i18n]')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      var n;
      while ((n = walker.nextNode())) {
        var cur = n.nodeValue || '';
        // If React updated this existing text node (e.g. tab switch), capture the fresh Polish source!
        if (!origTextNodes.has(n) || (lastWrittenNodes.has(n) && cur !== lastWrittenNodes.get(n))) {
          origTextNodes.set(n, cur);
        }
        var base = origTextNodes.get(n) || '';
        if (lang === 'pl') {
          if (cur !== base) n.nodeValue = base;
          lastWrittenNodes.set(n, base);
        } else {
          var nextVal = translateString(base);
          if (cur !== nextVal) n.nodeValue = nextVal;
          lastWrittenNodes.set(n, nextVal);
        }
      }

      // Translate placeholder & title attributes cleanly
      var attrEls = document.querySelectorAll('[placeholder], [title]');
      for (var j = 0; j < attrEls.length; j++) {
        var el = attrEls[j];
        if (!origAttrs.has(el)) {
          origAttrs.set(el, {
            placeholder: el.getAttribute('placeholder'),
            title: el.getAttribute('title')
          });
        }
        var orig = origAttrs.get(el);
        if (orig.placeholder) {
          el.setAttribute('placeholder', lang === 'pl' ? orig.placeholder : translateString(orig.placeholder));
        }
        if (orig.title) {
          el.setAttribute('title', lang === 'pl' ? orig.title : translateString(orig.title));
        }
      }
    } finally {
      isApplying = false;
    }
  }

  function setLang(nextLang) {
    var clean = nextLang === 'en' ? 'en' : 'pl';
    try {
      localStorage.setItem(STORAGE_KEY, clean);
    } catch (e) {}
    applyTranslation(clean);
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { lang: clean } }));
  }

  window.__bmSetLang = setLang;
  window.__bmGetLang = getLang;

  document.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('[data-bm-set-lang]') : null;
    if (t) {
      ev.preventDefault();
      setLang(t.getAttribute('data-bm-set-lang'));
    }
  });

  var scheduled = false;
  function scheduleApply() {
    if (scheduled || isApplying) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      applyTranslation(getLang());
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleApply);
  } else {
    scheduleApply();
  }

  var obs = new MutationObserver(function () {
    if (!isApplying && getLang() === 'en') {
      scheduleApply();
    }
  });
  function startObserver() {
    if (document.body) {
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }
  if (document.body) {
    startObserver();
  } else {
    document.addEventListener('DOMContentLoaded', startObserver);
  }

  window.addEventListener(EVENT_NAME, function (e) {
    applyTranslation((e && e.detail && e.detail.lang) || getLang());
  });
  window.addEventListener('storage', function () {
    applyTranslation(getLang());
  });
})();
