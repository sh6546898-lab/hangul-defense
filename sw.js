// 데이터 없이도 켜지게 게임을 폰에 저장해 두고, 늘 저장해 둔 것부터 보여 준다. 새 판으로 바꾸는 일은 start.js가 한다.
const NAME = 'hangul-defense', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(NAME).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request)).then((r) => r || fetch(e.request)));
});
