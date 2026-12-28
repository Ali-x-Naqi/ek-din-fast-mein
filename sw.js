// Keeps the game playable without internet. Files come from the kept copy first; the page itself is asked from the net first, so a new version still arrives.
const kept = async () => { for (const n of await caches.keys()) if (n.startsWith('ekdin-')) { const c = await caches.open(n); if (await c.match('./__done')) return c; } return null; };
const FIX = /\/(a\/[^/]+-[0-9a-f]{8}|js|img)\//;
self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || /\/(sw\.js|offline\.json)$/.test(u.pathname)) return;
  if (r.mode === 'navigate') { e.respondWith((async () => { const c = await kept(), page = async () => c && (await c.match(u.pathname.endsWith('.html') ? u.origin + u.pathname : new URL('./index.html', self.registration.scope).href)); const net = fetch(r); net.catch(() => 0); if (!c) return net; const quick = new Promise((ok) => setTimeout(ok, 2500)); try { const a = await Promise.race([net, quick]); if (a?.ok) return a; } catch { /* no internet */ } return (await page()) || net; })()); return; }
  e.respondWith((async () => { const n = u.origin + u.pathname, had = await caches.match(n); if (had) return had; const a = await fetch(r);
    // names with a hash never change: what came once is kept, so the next visit does not ask for 160 files again
    if (a.status === 200 && FIX.test(u.pathname)) { const c = a.clone(); e.waitUntil(caches.open('ekfast').then((k) => k.put(n, c)).catch(() => 0)); } return a; })()); });
