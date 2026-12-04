(function () {
  if (typeof window === 'undefined' || window.__aetherMobileBoostInit) return;
  window.__aetherMobileBoostInit = true;

  var cache = {};
  function getMouseSwitchWav(isUp) {
    var key = isUp ? 'up' : 'down';
    if (cache[key]) return cache[key];
    var sr = 22050;
    var dur = isUp ? 0.006 : 0.008;
    var n = Math.floor(sr * dur);
    var buf = new ArrayBuffer(44 + n * 2);
    var v = new DataView(buf);
    function w(off, s) { for (var i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); }
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    w(36, 'data'); v.setUint32(40, n * 2, true);

    var snapHz = isUp ? 2280 : 1740;
    var bodyHz = isUp ? 210 : 158;
    var mult = isUp ? 0.62 : 0.92;
    for (var i = 0; i < n; i++) {
      var t = i / sr;
      var envImp = Math.exp(-t * 2100);
      var envShell = Math.exp(-t * 950);
      var envBody = Math.exp(-t * 680);
      var imp = (Math.random() * 2 - 1) * 0.45 * envImp;
      var shell = Math.sin(2 * Math.PI * snapHz * t) * 0.34 * envShell;
      var desk = Math.sin(2 * Math.PI * bodyHz * t) * 0.24 * envBody;
      var s = Math.max(-1, Math.min(1, (imp + shell + desk) * mult));
      v.setInt16(44 + i * 2, Math.floor(s * 32767), true);
    }
    var bytes = new Uint8Array(buf);
    var bin = '';
    for (var j = 0; j < bytes.length; j++) bin += String.fromCharCode(bytes[j]);
    cache[key] = 'data:audio/wav;base64,' + btoa(bin);
    return cache[key];
  }

  function routeIOSAudio() {
    try {
      if (navigator.audioSession && 'type' in navigator.audioSession) {
        navigator.audioSession.type = 'playback';
      }
    } catch (e) {}
  }

  function playSwitchWav(isUp) {
    routeIOSAudio();
    try {
      var a = new Audio(getMouseSwitchWav(isUp));
      a.setAttribute('playsinline', '');
      a.volume = isUp ? 0.45 : 0.68;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  var isTouch = 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0;
  var activeDown = false;
  window.addEventListener('pointerdown', function (e) {
    routeIOSAudio();
    var target = e.target;
    if (isTouch && target && target.closest && target.closest('button, a, canvas, [role="button"], .preset-btn, .mat-btn, .profile-btn, .steel-btn')) {
      activeDown = true;
      playSwitchWav(false);
    }
  }, { capture: true, passive: true });
  window.addEventListener('pointerup', function () {
    if (isTouch && activeDown) {
      activeDown = false;
      playSwitchWav(true);
    }
  }, { capture: true, passive: true });
})();
