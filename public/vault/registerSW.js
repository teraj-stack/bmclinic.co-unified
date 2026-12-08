// Cache-buster: unregister any stale Service Worker & clear CacheStorage so updates appear immediately.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(function (regs) {
    regs.forEach(function (reg) { reg.unregister(); });
  }).catch(function () {});
}
if ('caches' in window) {
  caches.keys().then(function (keys) {
    keys.forEach(function (k) { caches.delete(k); });
  }).catch(function () {});
}
