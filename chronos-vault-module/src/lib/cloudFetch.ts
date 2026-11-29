import { auth } from './firebase';

// Only Chronos API calls receive the ID token; never forward it to external URLs.
const apiPaths = /^\/api\/(mindmaps|tasks|layout|gdrive-sync|chronos|voice-notes|ai|seo-control|system|invites|security)(\/|\?|$)/;
const revisions = new Map<string, string>();
const nativeFetch = window.fetch.bind(window);
function canonical(url: URL) { return url.pathname + url.search; }
export function installCloudFetch() {
  window.fetch = async (input, init) => {
    const request = new Request(input instanceof Request ? input : new URL(String(input), location.href), init);
    const url = new URL(request.url);
    if (url.origin !== location.origin || !apiPaths.test(url.pathname + url.search)) return nativeFetch(request);
    await auth.authStateReady();
    const headers = new Headers(request.headers);
    if (auth.currentUser) headers.set('Authorization', `Bearer ${await auth.currentUser.getIdToken()}`);
    const key = canonical(url);
    const cas = url.pathname === '/api/tasks' || url.pathname === '/api/layout' || url.pathname === '/api/mindmaps' || /\/notes$/.test(url.pathname) || url.pathname === '/api/gdrive-sync/now';
    const readKey = url.pathname === '/api/gdrive-sync/now' ? '/api/gdrive-sync/pull' : key;
    if (request.method === 'POST' && cas) {
      if (!revisions.has(readKey)) {
        const current = await nativeFetch(new URL(readKey, location.origin), { headers, cache: 'no-store' });
        if (!current.ok) return current;
        const revision = current.headers.get('etag');
        if (revision) revisions.set(readKey, revision);
      }
      if (revisions.has(readKey)) headers.set('If-Match', revisions.get(readKey)!);
    }
    const response = await nativeFetch(new Request(request, { headers }));
    if (response.ok && response.headers.has('etag')) revisions.set(request.method === 'POST' ? readKey : key, response.headers.get('etag')!);
    if (!response.ok && request.method !== 'GET') {
      const data = await response.clone().json().catch(() => ({}));
      window.dispatchEvent(new CustomEvent('chronos:cloud-error', { detail: data.error || `Błąd zapisu (${response.status})` }));
    }
    return response;
  };
}

let prefix = 'chronos-unconnected:';
export function setStorageScope(scope: string) { prefix = `chronos-cloud:${scope}:`; }
export const cloudStorage = {
  getItem(key: string) { return window.localStorage.getItem(prefix + key); },
  setItem(key: string, value: string) { window.localStorage.setItem(prefix + key, value); },
  removeItem(key: string) { window.localStorage.removeItem(prefix + key); },
};
