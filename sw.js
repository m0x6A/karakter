// Keeps the whole app on the device, so it opens without a connection. Each version is saved as one complete set.
// VERSION is a fingerprint of the app's files. Run `node tools/stamp.mjs` after changing any of them; a test checks it.
const VERSION = '0c0c3128172d', PREFIX = 'honour-planner-', APP = PREFIX + VERSION, FONTS = PREFIX + 'fonts';
const isFont = u => /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);

// Fonts are a nicety: if they fail, the app still installs and uses the phone's own.
async function saveFonts(html) {
  const link = html.match(/href="(https:\/\/fonts\.googleapis\.com[^"]+)"/)?.[1].replaceAll('&amp;', '&');
  if (!link) return;
  const cache = await caches.open(FONTS), css = await fetch(link);
  if (!css.ok) return;
  const text = await css.clone().text(), files = [...text.matchAll(/\/\* latin \*\/[^}]*?url\((https:[^)]+)\)/g)].map(m => m[1]);
  await cache.addAll([...new Set(files)]);
  await cache.put(link, css);
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const fresh = u => new Request(u, { cache: 'reload' });
  const page = await fetch(fresh('./'));
  if (!page.ok) throw new Error('page not available');
  const html = await page.clone().text();
  const files = [...html.matchAll(/(?:src|href)="(?!https?:)([^"#]+)"/g)].map(m => m[1]);
  const cache = await caches.open(APP);
  await cache.addAll(files.map(fresh)); // all or nothing
  await cache.put('./', page);
  await saveFonts(html).catch(() => {});
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  // Other projects share this web address, so only this app's old versions are removed.
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== APP && k !== FONTS) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), home = new URL('./', self.location);
  if (e.request.method !== 'GET') return;
  if (isFont(u)) e.respondWith(caches.open(FONTS).then(async c => (await c.match(u.href)) || fetch(e.request)));
  else if (u.origin === home.origin && u.pathname.startsWith(home.pathname)) {
    const key = u.pathname === home.pathname + 'index.html' ? home.href : u.origin + u.pathname;
    e.respondWith(caches.open(APP).then(async c => (await c.match(key)) || fetch(e.request)));
  }
});
