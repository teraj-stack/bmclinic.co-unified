(function () {
  var STORAGE_KEY = 'bmclinic:lang';
  var EVENT_NAME = 'bm-lang-change';

  // Exact medical & UI phrase dictionary (Polish -> Clinical International English)
  var EXACT_MAP = {
    // Global Navigation & Header / Footer
    '← Menu': '← Menu',
    'Strona główna': 'Home',
    'Proktologia': 'Proctology',
    'Żylaki i naczynka': 'Varicose & Spider Veins',
    'Żylaki i naczynka (Flebologia)': 'Phlebology & Vein Care',
    'Flebologia': 'Phlebology',
    'Chirurgia Ogólna': 'General Surgery',
    'Chirurgia Ogólna 1-Dnia': 'Day-Case General Surgery',
    'Chirurgia 1-Dnia': 'Day-Case Surgery',
    'Medycyna Estetyczna': 'Aesthetic Medicine',
    'Medycyna Estetyczna & 3D': 'Aesthetic Medicine & 3D',
    'Zapłać online': 'Pay Online',
    'Kontakt': 'Contact',
    'Kontakt i dojazd': 'Contact & Directions',
    'SafeHeal · Gojenie': 'SafeHeal · Recovery',
    'Spokojne Gojenie': 'SafeHeal · Calm Recovery',
    'Strefa Pacjenta': 'Patient Zone',
    'Strefa': 'Patient Zone',
    'Strefa Pacjenta & 22 Zgody': 'Patient Zone & 22 Consents',
    'Wizyta': 'Book',
    'Umów wizytę': 'Book Appointment',
    'Umów wizytę online': 'Book Online',
    'Umów konsultację': 'Book Consultation',
    'Umów konsultację online': 'Book Consultation Online',
    'Cennik': 'Pricing',
    'Cennik & Płatność online': 'Pricing & Online Payment',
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

    // Chirurgia Ogólna Landing & Service Page
    'CHIRURGIA OGÓLNA · W CZYM MOGĘ DZIŚ POMÓC?': 'GENERAL SURGERY · HOW CAN WE HELP YOU TODAY?',
    'Małoinwazyjne leczenie dolegliwości, które utrudniają codzienne funkcjonowanie.':
      'Minimally invasive ambulatory treatment for everyday surgical conditions — without hospital stay.',
    'Zobacz zabiegi': 'Explore Procedures',
    'Wrastający paznokieć': 'Ingrown Toenail',
    'Skuteczne i komfortowe leczenie': 'Effective, painless nail-fold reconstruction',
    'Leczenie ran': 'Wound Care Clinic',
    'Oczyszczanie, zaopatrzenie i kontrola gojenia': 'Debridement, active dressings & healing follow-up',
    'Zmiany skórne (znamię, kaszak)': 'Skin Lesions (Moles, Cysts, Lipomas)',
    'Bezpieczne usunięcie w warunkach ambulatoryjnych': 'Safe excision under local anaesthesia with histopathology',
    'Drobne zabiegi chirurgiczne': 'Minor Outpatient Surgery',
    'Szybko, bez hospitalizacji': 'Fast walk-in, walk-out day-case procedures',
    'Ropnie i stany zapalne': 'Abscesses & Acute Inflammation',
    'Leczenie i drenaż': 'Immediate incision, drainage & relief',
    'Kontrola i opieka po zabiegu': 'Post-Op Check-Up & SafeHeal Care',
    'Spokojny powrót do aktywności': 'Guided recovery with stitch removal & histopathology review',
    'Bez hospitalizacji': 'No hospital stay',
    'Nowoczesne techniki': 'Modern minimally invasive techniques',
    'Szybki powrót do codzienności': 'Fast return to daily life',
    'Aplikacja SafeHeal · Spokojne Gojenie →': 'Open SafeHeal Recovery App →',

    // Flebologia & Proktologia Landing Highlights
    'Otwórz nawigację Google Maps ↗': 'Open in Google Maps ↗',
    'Gdzie się znajdujemy i jak do nas trafić?': 'Where to Find Us & How to Arrive',
    'Adres kliniki': 'Clinic Address',
    'Parking i komunikacja miejska': 'Free Parking & Public Transit',
    'Rejestracja bez skierowania': 'No referral required',

    // SafeHeal Post-Op Care App (/prowadzenie-gojenia)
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

    // Milenka Coordinator App
    '📲 Zainstaluj na telefonie Milenki (iOS / Android)': '📲 Install on Milenka’s Phone (iOS / Android)',
    'Wszystkie 4 działy': 'All 4 Departments',
    'Pacjenci w opiece': 'Patients in Care',
    'Aktywni dziś w aplikacji': 'Active Today in App',
    'Oczekuje na wiadomość': 'Awaiting Check-In',

    // Login Page
    'Strefa Autoryzacji & CMS Online': 'Staff Authorization & Live CMS',
    'Logowanie do systemu BM Clinic': 'Sign In to BM Clinic System',
    'Adres e-mail': 'Email Address',
    'Tryb dostępu': 'Access Role',
    'Zaloguj się i przejdź do panelu': 'Sign In & Open Dashboard'
  };

  // Substring / pattern replacements when full exact match isn't hit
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
    ['Znieczulenie i czas:', 'Anaesthesia & Duration:'],
    ['Po zabiegu:', 'Post-Op Care:'],
    ['Konsultacja lekarska', 'Medical Consultation'],
    ['Rezerwacja wizyty', 'Book an Appointment'],
    ['Dokumenty przed zabiegiem', 'Pre-Procedure Documents'],
    ['Wypełnij ankietę', 'Complete Health Form'],
    ['Świadoma zgoda', 'Informed Consent'],
    ['Wszelkie prawa zastrzeżone.', 'All rights reserved.']
  ];

  var origTextNodes = new WeakMap();
  var origAttrs = new WeakMap();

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
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-bm-lang', lang);

    // Update all static PL/EN buttons if present (e.g. in bmclinic-home.html)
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
      if (!origTextNodes.has(n)) {
        origTextNodes.set(n, n.nodeValue || '');
      }
      var base = origTextNodes.get(n) || '';
      if (lang === 'pl') {
        if (n.nodeValue !== base) n.nodeValue = base;
      } else {
        var nextVal = translateString(base);
        if (n.nodeValue !== nextVal) n.nodeValue = nextVal;
      }
    }

    // Also translate placeholder & title attributes cleanly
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

  // Bind click delegation for [data-bm-set-lang]
  document.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('[data-bm-set-lang]') : null;
    if (t) {
      ev.preventDefault();
      setLang(t.getAttribute('data-bm-set-lang'));
    }
  });

  // Initial & reactive MutationObserver pass so client-rendered React views translate seamlessly when EN is active
  var scheduled = false;
  function scheduleApply() {
    if (scheduled) return;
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
    if (getLang() === 'en') {
      scheduleApply();
    }
  });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      obs.observe(document.body, { childList: true, subtree: true });
    });
  }

  window.addEventListener(EVENT_NAME, function (e) {
    applyTranslation((e && e.detail && e.detail.lang) || getLang());
  });
  window.addEventListener('storage', function () {
    applyTranslation(getLang());
  });
})();
