/* Avaliação de Cabinado - guarda o app no aparelho para abrir sem internet (versão web/iPhone).
   Com internet: busca sempre a versão mais nova e atualiza a cópia guardada.
   Sem internet: usa a cópia guardada. As chamadas ao Supabase não passam por aqui. */
const C = 'cabinado-v1';
const CORE = ['./', 'index.html', 'icon-180.png', 'lib/chart.umd.js', 'lib/jspdf.umd.min.js', 'lib/xlsx.full.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
  );
});

const comPrazo = (p, ms) => new Promise((ok, no) => {
  const t = setTimeout(() => no(new Error('tempo')), ms);
  p.then(r => { clearTimeout(t); ok(r); }, x => { clearTimeout(t); no(x); });
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    comPrazo(fetch(r), 6000)
      .then(res => {
        if (res && res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
        return res;
      })
      .catch(() => caches.match(r, { ignoreSearch: true })
        .then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
