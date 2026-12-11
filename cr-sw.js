/* Cache is namespaced per app so activating this worker never deletes another app's offline copy. */
const P = 'qamoos';
const V = P + 'offline-v2';
self.addEventListener('install', e => { self.skipWaiting() });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.indexOf(P) === 0 && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res && res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)) } return res }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./'))));
});
