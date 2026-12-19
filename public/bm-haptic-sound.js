(function () {
  if (typeof window === 'undefined' || window.__bmHapticSoundInit) return;
  window.__bmHapticSoundInit = true;

  var PROFILES = {
    'satin-tick-4ms': { label: 'Satynowy Mikro-Tik (112→64 Hz · 4 ms)', downHz: 112, downSnap: 3450, upHz: 64, upSnap: 2550, decayMs: 4, vib: 3, mode: 'satin4ms' },
    'crystal-double-glass': { label: 'Podwójny Impuls Szklany', downHz: 168, downSnap: 1380, upHz: 214, upSnap: 1840, decayMs: 46, vib: 6, mode: 'double-crystal' },
    'abs-plastic-mouse': { label: 'Plastik ABS (Myszka)', downHz: 280, downSnap: 3250, upHz: 340, upSnap: 2450, decayMs: 7, vib: 5, mode: 'abs' },
    'mouse-aluglass': { label: 'Mysz Aluminium & Szkło', downHz: 158, downSnap: 1840, upHz: 210, upSnap: 2280, decayMs: 11, vib: 5, mode: 'alu' },
    'sapphire-switch': { label: 'Szafir Zegarmistrzowski', downHz: 195, downSnap: 1560, upHz: 245, upSnap: 2340, decayMs: 44, vib: 4, mode: 'crystal' },
    'crystal-quartz': { label: 'Kwarcowy Detent / Szkło', downHz: 172, downSnap: 1280, upHz: 218, upSnap: 1920, decayMs: 52, vib: 6, mode: 'crystal' },
    'cnc-detent-hard': { label: 'Karbon / Metal CNC', downHz: 118, downSnap: 1080, upHz: 156, upSnap: 1460, decayMs: 9, vib: 7, mode: 'cnc' },
    'suede-soft': { label: 'Zamsz (Ciepły & Cichy)', downHz: 185, downSnap: 260, upHz: 210, upSnap: 290, decayMs: 42, vib: 4, mode: 'suede' },
    'off': { label: 'Wyciszony', downHz: 0, downSnap: 0, upHz: 0, upSnap: 0, decayMs: 0, vib: 0, mode: 'off' }
  };

  var SLOT_PROFILES = {
    'slot-suede-soft': { label: 'Zamsz (Miękkie tłumienie)', hz1: 210, hz2: 68, decayMs: 42, mode: 'suede' },
    'slot-carbon-switch': { label: 'Karbonowy Styk (1380 Hz)', hz1: 1380, hz2: 520, decayMs: 14, mode: 'carbon' },
    'slot-relay-double': { label: 'Dwutakt CNC (1180→760 Hz)', hz1: 1180, hz2: 760, decayMs: 28, mode: 'relay' },
    'slot-ceramic-watch': { label: 'Zegarmistrzowski Pip (2480 Hz)', hz1: 2480, hz2: 1240, decayMs: 24, mode: 'pip' }
  };

  var DAMPING = {
    '1': { label: 'Suche Odbicie (0% tłumienia)', dampFactor: 0.72, viscMs: 75 },
    '2': { label: 'Zrównoważone Szkło (Średnie)', dampFactor: 1.0, viscMs: 130 },
    '3': { label: 'Gęsty Opór Obudowy (Lepkość)', dampFactor: 1.45, viscMs: 220 }
  };

  var STORAGE_SOUND = 'bm-haptic-sound-profile-v7';
  var STORAGE_SLOT = 'bm-haptic-slot-profile-v6';
  var STORAGE_DAMP = 'bm-haptic-damping-v5';
  var STORAGE_RIM = 'bm-haptic-horizon-rim-v7';
  var ac = null;
  var noiseBuffer = null;
  var wavCache = {};

  function getSoundId() {
    try {
      var saved = localStorage.getItem(STORAGE_SOUND);
      return saved && PROFILES[saved] ? saved : 'satin-tick-4ms';
    } catch (e) {
      return 'satin-tick-4ms';
    }
  }

  function getSlotId() {
    try {
      var saved = localStorage.getItem(STORAGE_SLOT);
      return saved && SLOT_PROFILES[saved] ? saved : 'slot-suede-soft';
    } catch (e) {
      return 'slot-suede-soft';
    }
  }

  function getDampId() {
    try {
      var saved = localStorage.getItem(STORAGE_DAMP);
      return saved && DAMPING[saved] ? saved : '2';
    } catch (e) {
      return '2';
    }
  }

  function getHorizonRimEnabled() {
    try {
      var saved = localStorage.getItem(STORAGE_RIM);
      return saved !== '0';
    } catch (e) {
      return true;
    }
  }

  function unlockAc() {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ac) ac = new AudioCtx();
      if (ac.state === 'suspended') ac.resume().catch(function () {});
      return ac;
    } catch (e) {
      return null;
    }
  }

  ['mousedown', 'mouseup', 'click', 'touchend', 'keydown'].forEach(function (evt) {
    document.addEventListener(evt, unlockAc, { passive: true, capture: true });
  });

  function ensureAc() {
    try {
      var ctx = unlockAc();
      if (!ctx) return null;
      if (!noiseBuffer && ac) {
        var len = Math.floor(ac.sampleRate * 0.006);
        noiseBuffer = ac.createBuffer(1, len, ac.sampleRate);
        var d = noiseBuffer.getChannelData(0);
        for (var i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.0008));
        }
      }
      return ac;
    } catch (e) {
      return null;
    }
  }

  function buildStrokeWav(snapFreq, bodyFreq, isUp) {
    var key = snapFreq + '_' + bodyFreq + '_' + (isUp ? 'u' : 'd');
    if (wavCache[key]) return wavCache[key];
    var sr = 22050;
    var durSec = isUp ? 0.008 : 0.014;
    var n = Math.floor(sr * durSec);
    var buf = new ArrayBuffer(44 + n * 2);
    var v = new DataView(buf);
    function ws(off, s) { for (var i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); }
    ws(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); ws(8, 'WAVE'); ws(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    ws(36, 'data'); v.setUint32(40, n * 2, true);

    var gainMult = isUp ? 0.55 : 0.88;
    for (var i = 0; i < n; i++) {
      var t = i / sr;
      var envShell = Math.exp(-t * 360);
      var envBody = Math.exp(-t * 480);
      var shell = Math.sin(2 * Math.PI * snapFreq * t) * 0.42 * envShell;
      var fifth = Math.sin(2 * Math.PI * (snapFreq * 1.5) * t) * 0.24 * envShell;
      var desk = Math.sin(2 * Math.PI * bodyFreq * t) * 0.22 * envBody;
      var sample = Math.max(-1, Math.min(1, (shell + fifth + desk) * gainMult));
      v.setInt16(44 + i * 2, Math.floor(sample * 32767), true);
    }
    var bytes = new Uint8Array(buf);
    var bin = '';
    for (var j = 0; j < bytes.length; j++) bin += String.fromCharCode(bytes[j]);
    var uri = 'data:audio/wav;base64,' + btoa(bin);
    wavCache[key] = uri;
    return uri;
  }

  function playTimeSlotStroke(phase, overrideSlotId) {
    var globalId = getSoundId();
    if (globalId === 'off') return;
    var sid = overrideSlotId || getSlotId();
    var sp = SLOT_PROFILES[sid] || SLOT_PROFILES['slot-suede-soft'];
    var isUp = phase === 'up';
    if (!isUp && navigator.vibrate) {
      try { navigator.vibrate([4, 8, 5]); } catch (e) {}
    }

    var ctx = ensureAc();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      if (sp.mode === 'suede') {
        if (isUp) return;
        var sOsc = ctx.createOscillator();
        sOsc.type = 'sine';
        sOsc.frequency.setValueAtTime(210, now);
        sOsc.frequency.exponentialRampToValueAtTime(68, now + 0.042);
        var sLp = ctx.createBiquadFilter();
        sLp.type = 'lowpass';
        sLp.frequency.setValueAtTime(280, now);
        var sG = ctx.createGain();
        sG.gain.setValueAtTime(0.0001, now);
        sG.gain.linearRampToValueAtTime(0.22, now + 0.003);
        sG.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
        sOsc.connect(sLp); sLp.connect(sG); sG.connect(ctx.destination);
        sOsc.start(now); sOsc.stop(now + 0.052);
        return;
      }

      if (isUp) {
        // Ultra-light tick rebound on release
        var upOsc = ctx.createOscillator();
        upOsc.type = 'sine';
        upOsc.frequency.setValueAtTime(sp.hz1 * 1.12, now);
        var upG = ctx.createGain();
        upG.gain.setValueAtTime(0.0001, now);
        upG.gain.linearRampToValueAtTime(0.09, now + 0.0005);
        upG.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);
        upOsc.connect(upG); upG.connect(ctx.destination);
        upOsc.start(now); upOsc.stop(now + 0.015);
        return;
      }

      if (sp.mode === 'relay') {
        var r1 = ctx.createOscillator();
        r1.type = 'triangle';
        r1.frequency.setValueAtTime(sp.hz1, now);
        var rG1 = ctx.createGain();
        rG1.gain.setValueAtTime(0.19, now);
        rG1.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);
        r1.connect(rG1); rG1.connect(ctx.destination);
        r1.start(now); r1.stop(now + 0.015);

        var t2 = now + 0.012;
        var r2 = ctx.createOscillator();
        r2.type = 'triangle';
        r2.frequency.setValueAtTime(sp.hz2, t2);
        var rG2 = ctx.createGain();
        rG2.gain.setValueAtTime(0.22, t2);
        rG2.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.018);
        r2.connect(rG2); rG2.connect(ctx.destination);
        r2.start(t2); r2.stop(t2 + 0.02);
      } else if (sp.mode === 'carbon') {
        var c1 = ctx.createOscillator();
        c1.type = 'triangle';
        c1.frequency.setValueAtTime(sp.hz2, now);
        c1.frequency.exponentialRampToValueAtTime(280, now + 0.016);
        var cG1 = ctx.createGain();
        cG1.gain.setValueAtTime(0.0001, now);
        cG1.gain.linearRampToValueAtTime(0.22, now + 0.0007);
        cG1.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
        c1.connect(cG1); cG1.connect(ctx.destination);
        c1.start(now); c1.stop(now + 0.022);

        var c2 = ctx.createOscillator();
        c2.type = 'sine';
        c2.frequency.setValueAtTime(sp.hz1, now);
        var cG2 = ctx.createGain();
        cG2.gain.setValueAtTime(0.14, now);
        cG2.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);
        c2.connect(cG2); cG2.connect(ctx.destination);
        c2.start(now); c2.stop(now + 0.016);
      } else {
        // Zegarmistrzowski / ceramiczny pip godzinowy (distinct from main double-glass buttons)
        var p1 = ctx.createOscillator();
        p1.type = 'sine';
        p1.frequency.setValueAtTime(sp.hz1, now);
        var pG1 = ctx.createGain();
        pG1.gain.setValueAtTime(0.0001, now);
        pG1.gain.linearRampToValueAtTime(0.20, now + 0.0006);
        pG1.gain.linearRampToValueAtTime(0.08, now + 0.011);
        pG1.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
        p1.connect(pG1); pG1.connect(ctx.destination);
        p1.start(now); p1.stop(now + 0.032);

        var sub = ctx.createOscillator();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(118, now);
        var subG = ctx.createGain();
        subG.gain.setValueAtTime(0.15, now);
        subG.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);
        sub.connect(subG); subG.connect(ctx.destination);
        sub.start(now); sub.stop(now + 0.019);
      }
    } catch (e) {}
  }

  function playStroke(phase, profileId) {
    var id = profileId || getSoundId();
    if (id === 'off') return;
    var spec = PROFILES[id] || PROFILES['satin-tick-4ms'];
    var damp = DAMPING[getDampId()] || DAMPING['2'];
    var isUp = phase === 'up';
    var snapFreq = isUp ? spec.upSnap : spec.downSnap;
    var bodyFreq = isUp ? spec.upHz : spec.downHz;
    var decaySec = ((spec.decayMs * damp.dampFactor) * (isUp ? 0.65 : 1)) / 1000;
    var level = isUp ? 0.56 : 1.0;

    if (!isUp && navigator.vibrate) {
      try { navigator.vibrate(spec.mode === 'double-crystal' ? [12, 16, 22] : spec.vib); } catch (e) {}
    }

    try {
      if (navigator.audioSession && 'type' in navigator.audioSession) {
        navigator.audioSession.type = 'playback';
      }
    } catch (e) {}

    var ctx = ensureAc();
    if (ctx) {
      try {
        var now = ctx.currentTime;
        if (spec.mode === 'satin4ms') {
          if (isUp) {
            if (noiseBuffer) {
              var uSrc = ctx.createBufferSource();
              uSrc.buffer = noiseBuffer;
              var uBp = ctx.createBiquadFilter();
              uBp.type = 'bandpass';
              uBp.frequency.setValueAtTime(2550, now);
              uBp.Q.setValueAtTime(1.75, now);
              var uGain = ctx.createGain();
              uGain.gain.setValueAtTime(0.22, now);
              uSrc.connect(uBp); uBp.connect(uGain); uGain.connect(ctx.destination);
              uSrc.start(now);
            }
            return;
          }
          // Exact 112 -> 64 Hz 4ms sub-transient + crisp 3450/1680 Hz dry switch snap
          var sBody = ctx.createOscillator();
          sBody.type = 'sine';
          sBody.frequency.setValueAtTime(112, now);
          sBody.frequency.exponentialRampToValueAtTime(64, now + 0.014);
          var sBG = ctx.createGain();
          sBG.gain.setValueAtTime(0.0001, now);
          sBG.gain.linearRampToValueAtTime(0.14, now + 0.001);
          sBG.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);
          sBody.connect(sBG); sBG.connect(ctx.destination);
          sBody.start(now); sBody.stop(now + 0.019);

          if (noiseBuffer) {
            var n1 = ctx.createBufferSource();
            n1.buffer = noiseBuffer;
            var bp1 = ctx.createBiquadFilter();
            bp1.type = 'bandpass';
            bp1.frequency.setValueAtTime(3450, now);
            bp1.Q.setValueAtTime(2.2, now);
            var g1 = ctx.createGain();
            g1.gain.setValueAtTime(0.42, now);
            n1.connect(bp1); bp1.connect(g1); g1.connect(ctx.destination);
            n1.start(now);

            var n2 = ctx.createBufferSource();
            n2.buffer = noiseBuffer;
            var bp2 = ctx.createBiquadFilter();
            bp2.type = 'bandpass';
            bp2.frequency.setValueAtTime(1680, now);
            bp2.Q.setValueAtTime(1.7, now);
            var g2 = ctx.createGain();
            g2.gain.setValueAtTime(0.30, now);
            n2.connect(bp2); bp2.connect(g2); g2.connect(ctx.destination);
            n2.start(now);
          }
          return;
        }
        if (spec.mode === 'suede') {
          if (isUp) return;
          var mSuede = ctx.createOscillator();
          mSuede.type = 'sine';
          mSuede.frequency.setValueAtTime(195, now);
          mSuede.frequency.exponentialRampToValueAtTime(64, now + 0.042);
          var mLp = ctx.createBiquadFilter();
          mLp.type = 'lowpass';
          mLp.frequency.setValueAtTime(270, now);
          var mSG = ctx.createGain();
          mSG.gain.setValueAtTime(0.0001, now);
          mSG.gain.linearRampToValueAtTime(0.22, now + 0.003);
          mSG.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
          mSuede.connect(mLp); mLp.connect(mSG); mSG.connect(ctx.destination);
          mSuede.start(now); mSuede.stop(now + 0.052);
          return;
        }
        var isCrystal = spec.mode === 'crystal' || spec.mode === 'double-crystal';

        if (noiseBuffer && !isCrystal) {
          var nSrc = ctx.createBufferSource();
          nSrc.buffer = noiseBuffer;
          var hp = ctx.createBiquadFilter();
          hp.type = 'bandpass';
          hp.frequency.setValueAtTime(snapFreq, now);
          hp.Q.setValueAtTime(spec.mode === 'abs' ? 1.9 : 1.4, now);
          var nGain = ctx.createGain();
          nGain.gain.setValueAtTime((spec.mode === 'abs' ? 0.38 : 0.28) * level, now);
          nSrc.connect(hp);
          hp.connect(nGain);
          nGain.connect(ctx.destination);
          nSrc.start(now);
        }

        // Primary crystal or switch tone
        var sh = ctx.createOscillator();
        sh.type = spec.mode === 'cnc' ? 'triangle' : 'sine';
        sh.frequency.setValueAtTime(snapFreq, now);
        var shG = ctx.createGain();
        shG.gain.setValueAtTime(0.0001, now);
        shG.gain.linearRampToValueAtTime((isCrystal ? 0.24 : 0.14) * level, now + 0.0008);
        if (isCrystal) {
          shG.gain.linearRampToValueAtTime(0.09 * level, now + Math.max(0.012, decaySec * 0.36));
        }
        shG.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.006, decaySec));
        sh.connect(shG);
        shG.connect(ctx.destination);
        sh.start(now);
        sh.stop(now + decaySec + 0.006);

        if (isCrystal) {
          var fifth = ctx.createOscillator();
          fifth.type = 'sine';
          fifth.frequency.setValueAtTime(snapFreq * 1.5, now);
          var fifthG = ctx.createGain();
          fifthG.gain.setValueAtTime(0.0001, now);
          fifthG.gain.linearRampToValueAtTime(0.14 * level, now + 0.0007);
          fifthG.gain.linearRampToValueAtTime(0.05 * level, now + Math.max(0.010, decaySec * 0.3));
          fifthG.gain.exponentialRampToValueAtTime(0.0001, now + decaySec * 0.85);
          fifth.connect(fifthG);
          fifthG.connect(ctx.destination);
          fifth.start(now);
          fifth.stop(now + decaySec + 0.006);
        }

        // Double impulse echo-free crystal bounce (+26ms secondary jewel tap on press)
        if (spec.mode === 'double-crystal' && !isUp) {
          var t2 = now + 0.026;
          var d1 = ctx.createOscillator();
          var d2 = ctx.createOscillator();
          d1.type = 'sine'; d2.type = 'sine';
          d1.frequency.setValueAtTime(1640, t2);
          d2.frequency.setValueAtTime(2460, t2);
          var dg1 = ctx.createGain();
          var dg2 = ctx.createGain();
          dg1.gain.setValueAtTime(0.0001, t2);
          dg1.gain.linearRampToValueAtTime(0.18, t2 + 0.0008);
          dg1.gain.linearRampToValueAtTime(0.07, t2 + 0.016);
          dg1.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.044);
          dg2.gain.setValueAtTime(0.0001, t2);
          dg2.gain.linearRampToValueAtTime(0.10, t2 + 0.0008);
          dg2.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.034);
          d1.connect(dg1); d2.connect(dg2);
          dg1.connect(ctx.destination); dg2.connect(ctx.destination);
          d1.start(t2); d2.start(t2);
          d1.stop(t2 + 0.048); d2.stop(t2 + 0.04);
        }

        var bd = ctx.createOscillator();
        bd.type = 'sine';
        bd.frequency.setValueAtTime(bodyFreq, now);
        var bdG = ctx.createGain();
        bdG.gain.setValueAtTime(0.0001, now);
        bdG.gain.linearRampToValueAtTime((isCrystal ? 0.14 : 0.22) * level, now + 0.0006);
        bdG.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(0.028, decaySec + 0.004));
        bd.connect(bdG);
        bdG.connect(ctx.destination);
        bd.start(now);
        bd.stop(now + Math.min(0.032, decaySec + 0.008));
      } catch (e) {}
    }

    try {
      var isTouchDevice = 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0;
      var isSuspended = !ctx || ctx.state !== 'running';
      if (isTouchDevice || isSuspended) {
        var el = new Audio(buildStrokeWav(snapFreq, bodyFreq, isUp));
        el.setAttribute('playsinline', '');
        el.volume = isUp ? 0.42 : 0.65;
        var p = el.play();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (e) {}
  }

  var BTN_SELECTOR = 'button:not(#bmHapticWidget *):not([data-bm-no-3d]):not(.bm-lp-kafel):not(.group), a[href]:not(#bmHapticWidget *):not([data-bm-no-3d]):not(.group), [role="button"]:not(#bmHapticWidget *):not([data-bm-no-3d]):not(.specialty-card):not(.group), [role="tab"]:not(#bmHapticWidget *), summary:not(#bmHapticWidget *), .nav-item, .gallery-nav-btn, .specialty-card-link, .hero-gallery-btn, .ghost-action, .story-branch, .chir-glow-pill, .chir-glass-btn, .prok-glow-pill, .prok-glass-btn, .flebo-pill-btn,.flebo-pay-cta, .btn-gold, .btn-navy, .deposit-sheen-btn, .symptom-choice, .flebo-mcml-btn, .chir-pill-cta, .flebo-pill-cta, .primary-cta, .consent-all, .bm-time-slot, [data-bm-haptic]';
  var BTN_ACTIVE_SELECTOR = 'button:not(#bmHapticWidget *):not([data-bm-no-3d]):not(.bm-lp-kafel):not(.group):not(:disabled):active, a[href]:not(#bmHapticWidget *):not([data-bm-no-3d]):not(.group):active, [role="button"]:not(#bmHapticWidget *):not([data-bm-no-3d]):not(.specialty-card):not(.group):active, .nav-item:active, .gallery-nav-btn:active, .specialty-card-link:active, .hero-gallery-btn:active, .ghost-action:active, .story-branch:active, .chir-glow-pill:active, .chir-glass-btn:active, .prok-glow-pill:active, .prok-glass-btn:active, .flebo-pill-btn:active,.flebo-pay-cta:active, .btn-gold:active, .btn-navy:active, .deposit-sheen-btn:active, .symptom-choice:active, .flebo-mcml-btn:active, .chir-pill-cta:active, .flebo-pill-cta:active, .primary-cta:active, .consent-all:active, .bm-time-slot:active, [data-bm-haptic]:active';

  function applyGlobalAppearanceCss(dampId) {
    var d = DAMPING[dampId || getDampId()] || DAMPING['2'];
    var dur = d.viscMs + 'ms';
    var rimOn = getHorizonRimEnabled();
    document.documentElement.style.setProperty('--bm-viscosity-ms', dur);
    window.__bmSpringConfig = { type: 'spring', stiffness: 680, damping: 38, mass: 0.65, whileTap: { scale: 0.978, y: 1.5 } };

    var styleId = 'bm-dynamic-viscosity-style';
    var styleEl = document.getElementById(styleId);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }

    var rimCss = rimOn
      ? (
          'button:not(#bmHapticWidget *):not(.brand):not(.bm-consultation-btn):not([data-booking-cta]):not(.consent-tab):not(.strefa-pearl-pill):not(.strefa-cobalt-cta):not(.bm-lp-kafel):not(.bm-lp-lang-btn):not([data-no-rim]):not([aria-label*="hasło"]):not([aria-label*="Hasło"]):not([aria-label*="Zamknij"]):not(.rounded-full):not([class*="rounded-full"]):not([aria-label="Otwórz menu"]):not([class*="h-8 w-8"]):not([class*="h-9 w-9"]),' +
          '.bm-horizon-rim{' +
          'border-radius:15px;' +
          '}'
        )
      : '';

    styleEl.textContent =
      BTN_SELECTOR + '{' +
      'transition:transform 160ms cubic-bezier(0.22,1,0.36,1),translate 160ms cubic-bezier(0.22,1,0.36,1),scale 160ms cubic-bezier(0.22,1,0.36,1),filter 160ms ease,background-color ' + dur + ',border-color ' + dur + ',box-shadow ' + dur + ',opacity ' + dur + '!important;' +
      '}' +
      BTN_ACTIVE_SELECTOR + '{' +
      'transform:translateY(1.5px) scale(0.985)!important;transition-duration:55ms!important;' +
      '}' +
      rimCss;
  }

  var activeBtnDown = null;
  var activeSlotDown = false;

  document.addEventListener('pointerdown', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('button, a[href], [role="button"], [role="tab"], summary, .nav-item, .gallery-nav-btn, .specialty-card-link, .hero-gallery-btn, .ghost-action, .story-branch, .chir-glow-pill, .chir-glass-btn, .prok-glow-pill, .prok-glass-btn, .flebo-pill-btn,.flebo-pay-cta, .btn-gold, .btn-navy, .deposit-sheen-btn, .symptom-choice, .flebo-mcml-btn, .chir-pill-cta, .flebo-pill-cta, .primary-cta, .consent-all, .bm-time-slot, [data-bm-haptic]') : null;
    if (!target || target.closest('#bmHapticWidget') || target.disabled) return;
    activeBtnDown = target;
    activeSlotDown = false;
    playStroke('down');
  }, { passive: true });

  document.addEventListener('pointerup', function () {
    if (!activeBtnDown) return;
    var wasSlot = activeSlotDown;
    activeBtnDown = null;
    activeSlotDown = false;
    playStroke('up');
  }, { passive: true });

  function mountWidget() {
    if (document.getElementById('bmHapticWidget')) return;
    var wrap = document.createElement('div');
    wrap.id = 'bmHapticWidget';
    wrap.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:99992;pointer-events:auto;font-family:system-ui,-apple-system,sans-serif;display:flex;flex-direction:column;align-items:flex-start;gap:6px;';

    // Main Sound/Haptic Control Panel
    var panel = document.createElement('div');
    panel.style.cssText = 'display:none;flex-direction:column;gap:8px;padding:12px 14px;border-radius:20px;background:rgba(15,23,42,0.95);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.22);box-shadow:inset 0 1px 0 rgba(255,255,255,0.5),inset 0 -2px 0 rgba(96,165,250,0.65),0 18px 38px rgba(0,0,0,0.45);color:#f8fafc;max-width:320px;font-size:11px;';

    var title = document.createElement('div');
    title.textContent = 'Dźwięk Przycisków + Fizyka CNC';
    title.style.cssText = 'font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#a7f3d0;font-size:10px;';
    panel.appendChild(title);

    var soundRow = document.createElement('div');
    soundRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;';
    Object.keys(PROFILES).forEach(function (id) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = PROFILES[id].label;
      b.dataset.soundOpt = id;
      b.style.cssText = 'padding:5px 9px;border-radius:9999px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:#f8fafc;font-size:10px;cursor:pointer;';
      b.onpointerdown = function () {
        try { localStorage.setItem(STORAGE_SOUND, id); } catch (err) {}
        refreshState();
        playStroke('down', id);
      };
      b.onpointerup = function () {
        playStroke('up', id);
      };
      soundRow.appendChild(b);
    });
    panel.appendChild(soundRow);

    var slotLabel = document.createElement('div');
    slotLabel.textContent = 'Wszystkie kliknięcia ujednolicone (profil główny):';
    slotLabel.style.cssText = 'color:#93c5fd;font-size:10px;font-weight:600;margin-top:2px;';
    panel.appendChild(slotLabel);

    var slotRow = document.createElement('div');
    slotRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;';
    Object.keys(SLOT_PROFILES).forEach(function (sid) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = SLOT_PROFILES[sid].label;
      b.dataset.slotOpt = sid;
      b.style.cssText = 'padding:5px 9px;border-radius:9999px;border:1px solid rgba(147,197,253,0.3);background:rgba(255,255,255,0.08);color:#f8fafc;font-size:10px;cursor:pointer;';
      b.onpointerdown = function () {
        try { localStorage.setItem(STORAGE_SLOT, sid); } catch (err) {}
        refreshState();
        playTimeSlotStroke('down', sid);
      };
      b.onpointerup = function () {
        playTimeSlotStroke('up', sid);
      };
      slotRow.appendChild(b);
    });
    panel.appendChild(slotRow);

    var dampLabel = document.createElement('div');
    dampLabel.textContent = 'Podświetlenie Krawędziowe i Czas Wygaszania:';
    dampLabel.style.cssText = 'color:#cbd5e1;font-size:10px;margin-top:2px;';
    panel.appendChild(dampLabel);

    var dampRow = document.createElement('div');
    dampRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;';
    Object.keys(DAMPING).forEach(function (did) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = DAMPING[did].label;
      b.dataset.dampOpt = did;
      b.style.cssText = 'padding:5px 9px;border-radius:9999px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:#f8fafc;font-size:10px;cursor:pointer;';
      b.onpointerdown = function () {
        try { localStorage.setItem(STORAGE_DAMP, did); } catch (err) {}
        applyGlobalAppearanceCss(did);
        refreshState();
        playStroke('down');
      };
      b.onpointerup = function () { playStroke('up'); };
      dampRow.appendChild(b);
    });
    var rimBtn = document.createElement('button');
    rimBtn.type = 'button';
    rimBtn.onclick = function () {
      try { localStorage.setItem(STORAGE_RIM, getHorizonRimEnabled() ? '0' : '1'); } catch (err) {}
      applyGlobalAppearanceCss();
      refreshState();
      playStroke('down');
    };
    dampRow.appendChild(rimBtn);
    panel.appendChild(dampRow);

    // QR Code Mobile Preview Panel
    var qrPanel = document.createElement('div');
    qrPanel.style.cssText = 'display:none;flex-direction:column;align-items:center;gap:8px;padding:12px 14px;border-radius:20px;background:rgba(15,23,42,0.96);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.24);box-shadow:inset 0 1px 0 rgba(255,255,255,0.5),inset 0 -2px 0 rgba(96,165,250,0.68),0 18px 38px rgba(0,0,0,0.45);color:#f8fafc;width:230px;font-size:11px;text-align:center;';

    var qrHeader = document.createElement('div');
    qrHeader.textContent = '📱 Podgląd BM Clinic na Telefonie (HTTPS)';
    qrHeader.style.cssText = 'font-weight:700;font-size:11px;color:#93c5fd;';
    qrPanel.appendChild(qrHeader);

    var qrBox = document.createElement('div');
    qrBox.style.cssText = 'background:#ffffff;padding:8px;border-radius:14px;width:184px;height:184px;display:flex;align-items:center;justify-content:center;color:#0f172a;font-size:10px;';
    qrBox.textContent = 'Ładowanie kodu QR…';
    qrPanel.appendChild(qrBox);

    var qrUrlText = document.createElement('div');
    qrUrlText.style.cssText = 'font-family:ui-monospace,monospace;font-size:10px;color:#cbd5e1;word-break:break-all;';
    qrPanel.appendChild(qrUrlText);

    var qrCopyBtn = document.createElement('button');
    qrCopyBtn.type = 'button';
    qrCopyBtn.textContent = 'Kopiuj adres dla telefonu';
    qrCopyBtn.style.cssText = 'padding:5px 10px;border-radius:9999px;background:rgba(96,165,250,0.22);border:1px solid rgba(147,197,253,0.45);color:#eff6ff;font-size:10px;font-weight:600;cursor:pointer;';
    qrCopyBtn.onclick = function () {
      if (qrUrlText.textContent && navigator.clipboard) {
        navigator.clipboard.writeText(qrUrlText.textContent).then(function () {
          qrCopyBtn.textContent = 'Skopiowano!';
          setTimeout(function () { qrCopyBtn.textContent = 'Kopiuj adres dla telefonu'; }, 1500);
        }).catch(function () {});
      }
    };
    qrPanel.appendChild(qrCopyBtn);

    function loadQrForCurrentPage() {
      var p = window.location.pathname + window.location.search;
      fetch('/api/mobile-qr?path=' + encodeURIComponent(p))
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data && data.svg) {
            qrBox.innerHTML = data.svg;
            var svgEl = qrBox.querySelector('svg');
            if (svgEl) { svgEl.style.width = '168px'; svgEl.style.height = '168px'; }
          }
          if (data && data.url) {
            qrUrlText.textContent = data.url;
          }
        })
        .catch(function () {
          qrBox.textContent = window.location.origin + p;
        });
    }

    // Bottom Floating Bar Row
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;';

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.style.cssText = 'padding:7px 12px;border-radius:9999px;border:1px solid rgba(255,255,255,0.34);background:rgba(15,23,42,0.84);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#f8fafc;font-size:11px;font-weight:600;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,0.5),inset 0 -2px 0 rgba(96,165,250,0.65),0 8px 20px rgba(15,23,42,0.32);';
    toggle.onpointerdown = function () { playStroke('down'); };
    toggle.onpointerup = function () { playStroke('up'); };
    toggle.onclick = function () {
      qrPanel.style.display = 'none';
      panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
    };

    var qrToggle = document.createElement('button');
    qrToggle.type = 'button';
    qrToggle.textContent = '📱 Podgląd QR';
    qrToggle.style.cssText = 'padding:7px 12px;border-radius:9999px;border:1px solid rgba(147,197,253,0.45);background:rgba(15,23,42,0.84);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#e0f2fe;font-size:11px;font-weight:600;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,0.5),inset 0 -2px 0 rgba(96,165,250,0.65),0 8px 20px rgba(15,23,42,0.32);';
    qrToggle.onpointerdown = function () { playStroke('down'); };
    qrToggle.onpointerup = function () { playStroke('up'); };
    qrToggle.onclick = function (ev) { if (ev) ev.stopPropagation();
      panel.style.display = 'none';
      var show = qrPanel.style.display === 'none';
      qrPanel.style.display = show ? 'flex' : 'none';
      if (show) loadQrForCurrentPage();
    };

    function refreshState() {
      var sid = getSoundId();
      var slotId = getSlotId();
      var did = getDampId();
      var rimOn = getHorizonRimEnabled();
      toggle.textContent = (sid === 'off' ? '🔇 ' : '🔮 ') + PROFILES[sid].label;
      soundRow.querySelectorAll('[data-sound-opt]').forEach(function (btn) {
        var active = btn.dataset.soundOpt === sid;
        btn.style.background = active ? '#34d399' : 'rgba(255,255,255,0.08)';
        btn.style.color = active ? '#022c22' : '#f8fafc';
        btn.style.fontWeight = active ? '700' : '500';
      });
      slotRow.querySelectorAll('[data-slot-opt]').forEach(function (btn) {
        var active = btn.dataset.slotOpt === slotId;
        btn.style.background = active ? '#60a5fa' : 'rgba(255,255,255,0.08)';
        btn.style.color = active ? '#082f49' : '#f8fafc';
        btn.style.fontWeight = active ? '700' : '500';
      });
      dampRow.querySelectorAll('[data-damp-opt]').forEach(function (btn) {
        var active = btn.dataset.dampOpt === did;
        btn.style.background = active ? '#fde68a' : 'rgba(255,255,255,0.08)';
        btn.style.color = active ? '#1c1917' : '#f8fafc';
        btn.style.fontWeight = active ? '700' : '500';
      });
      rimBtn.textContent = rimOn ? '✓ Podwójna Krawędź Horyzontalna' : 'Krawędź Horyzontalna: Wył.';
      rimBtn.style.cssText = 'padding:5px 9px;border-radius:9999px;border:1px solid rgba(96,165,250,0.45);font-size:10px;cursor:pointer;' + (rimOn ? 'background:#38bdf8;color:#082f49;font-weight:700;' : 'background:rgba(255,255,255,0.08);color:#f8fafc;');
    }

    refreshState();
    applyGlobalAppearanceCss();
    bar.appendChild(toggle);
    bar.appendChild(qrToggle);
    wrap.appendChild(panel);
    wrap.appendChild(qrPanel);
    wrap.appendChild(bar);
    document.body.appendChild(wrap);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountWidget);
  } else {
    mountWidget();
  }
})();
