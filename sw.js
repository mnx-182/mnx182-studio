// MNX182 — online-first, adjustable watermark
// Online-first PWA: never cache personal data, API requests or app HTML.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
 const url = new URL(event.request.url);
 if (event.request.method !== 'GET' || url.origin !== self.location.origin || event.request.mode !== 'navigate') return;
 event.respondWith(fetch(event.request, {cache:'no-store'}).catch(() => new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>MNX182 Studio</title><body style="background:#121214;color:#fff;font:18px system-ui;padding:30px"><h1>MNX182 Studio</h1><p>Sem conexao. Conecte-se a internet e tente novamente.</p><button onclick="location.reload()">Tentar novamente</button></body></html>', {headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
