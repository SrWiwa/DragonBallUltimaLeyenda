// Dragon Ball: La Última Leyenda — service worker PWA (generado en build).
const CACHE = "ultima-leyenda-6c668d5a2d16";
const PRECACHE = [
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./icon.svg",
 "./assets/main.js?v=6c668d5a2d16",
 "./assets/main.css?v=6c668d5a2d16",
 "./art/saga1/akira.webp.txt",
 "./art/saga1/aldeano-pueblo.webp.txt",
 "./art/saga1/anciana-carta.webp.txt",
 "./art/saga1/bandido-1.webp.txt",
 "./art/saga1/bandido-2.webp.txt",
 "./art/saga1/bruk.webp.txt",
 "./art/saga1/daikon-vagabundo.webp.txt",
 "./art/saga1/daikon.webp.txt",
 "./art/saga1/explorador1.webp.txt",
 "./art/saga1/explorador2.webp.txt",
 "./art/saga1/genbu.webp.txt",
 "./art/saga1/glacier.webp.txt",
 "./art/saga1/guardia-glacier-1.webp.txt",
 "./art/saga1/guardia-glacier-2.webp.txt",
 "./art/saga1/hijo-anciana.webp.txt",
 "./art/saga1/humano-ciudad-1.webp.txt",
 "./art/saga1/humano-ciudad-2.webp.txt",
 "./art/saga1/legendario.webp.txt",
 "./art/saga1/luchador-local-1.webp.txt",
 "./art/saga1/luchador-local-2.webp.txt",
 "./art/saga1/luchador-torneo-1.webp.txt",
 "./art/saga1/luchador-torneo-2.webp.txt",
 "./art/saga1/luchador-torneo-3.webp.txt",
 "./art/saga1/luchador-tramposo.webp.txt",
 "./art/saga1/mira.webp.txt",
 "./art/saga1/monstruo-herido.webp.txt",
 "./art/saga1/publico-torneo.webp.txt",
 "./art/saga1/ren.webp.txt",
 "./art/saga1/ryo.webp.txt",
 "./art/saga1/shara.webp.txt",
 "./art/saga1/shion.webp.txt",
 "./art/saga1/soldado-imperial-1.webp.txt",
 "./art/saga1/soldado-imperial-2.webp.txt",
 "./art/saga1/soldado-imperial-3.webp.txt",
 "./art/saga1/vex.webp.txt",
 "./art/saga1/zargon.webp.txt",
 "./art/saga2/androide-a7.webp.txt",
 "./art/saga2/androide-a8.webp.txt",
 "./art/saga2/androide-a9.webp.txt",
 "./art/saga2/androide-cero.webp.txt",
 "./art/saga2/capitana-rubi.webp.txt",
 "./art/saga2/coronel-escarlata.webp.txt",
 "./art/saga2/daikon-libre.webp.txt",
 "./art/saga2/daikon-rejuvenecido.webp.txt",
 "./art/saga2/doctor-oxido.webp.txt",
 "./art/saga2/militar-carmesi.webp.txt",
 "./art/saga2/monje-guardian.webp.txt",
 "./art/saga2/naril.webp.txt",
 "./art/saga2/patron-de-barco.webp.txt",
 "./art/saga2/rey-carmesi.webp.txt",
 "./art/saga2/sargento-carmin.webp.txt",
 "./art/saga2/shenron.webp.txt",
 "./art/saga2/shion-ssjl-controlado.webp.txt",
 "./art/saga2/soldado-carmesi.webp.txt",
 "./art/saga2/teniente-granate.webp.txt",
 "./art/scenes/atalaya.webp.txt",
 "./art/scenes/capital.webp.txt",
 "./art/scenes/casa.webp.txt",
 "./art/scenes/demonio.webp.txt",
 "./art/scenes/dojo.webp.txt",
 "./art/scenes/namek.webp.txt",
 "./art/scenes/playa.webp.txt",
 "./art/scenes/sala.webp.txt",
 "./art/scenes/templo.webp.txt",
 "./art/scenes/torneo.webp.txt",
 "./art/scenes/vacio.webp.txt",
 "./art/thumb/saga1/akira.webp.txt",
 "./art/thumb/saga1/aldeano-pueblo.webp.txt",
 "./art/thumb/saga1/anciana-carta.webp.txt",
 "./art/thumb/saga1/bandido-1.webp.txt",
 "./art/thumb/saga1/bandido-2.webp.txt",
 "./art/thumb/saga1/bruk.webp.txt",
 "./art/thumb/saga1/daikon-vagabundo.webp.txt",
 "./art/thumb/saga1/daikon.webp.txt",
 "./art/thumb/saga1/explorador1.webp.txt",
 "./art/thumb/saga1/explorador2.webp.txt",
 "./art/thumb/saga1/genbu.webp.txt",
 "./art/thumb/saga1/glacier.webp.txt",
 "./art/thumb/saga1/guardia-glacier-1.webp.txt",
 "./art/thumb/saga1/guardia-glacier-2.webp.txt",
 "./art/thumb/saga1/hijo-anciana.webp.txt",
 "./art/thumb/saga1/humano-ciudad-1.webp.txt",
 "./art/thumb/saga1/humano-ciudad-2.webp.txt",
 "./art/thumb/saga1/legendario.webp.txt",
 "./art/thumb/saga1/luchador-local-1.webp.txt",
 "./art/thumb/saga1/luchador-local-2.webp.txt",
 "./art/thumb/saga1/luchador-torneo-1.webp.txt",
 "./art/thumb/saga1/luchador-torneo-2.webp.txt",
 "./art/thumb/saga1/luchador-torneo-3.webp.txt",
 "./art/thumb/saga1/luchador-tramposo.webp.txt",
 "./art/thumb/saga1/mira.webp.txt",
 "./art/thumb/saga1/monstruo-herido.webp.txt",
 "./art/thumb/saga1/publico-torneo.webp.txt",
 "./art/thumb/saga1/ren.webp.txt",
 "./art/thumb/saga1/ryo.webp.txt",
 "./art/thumb/saga1/shara.webp.txt",
 "./art/thumb/saga1/shion.webp.txt",
 "./art/thumb/saga1/soldado-imperial-1.webp.txt",
 "./art/thumb/saga1/soldado-imperial-2.webp.txt",
 "./art/thumb/saga1/soldado-imperial-3.webp.txt",
 "./art/thumb/saga1/vex.webp.txt",
 "./art/thumb/saga1/zargon.webp.txt",
 "./art/thumb/saga2/androide-a7.webp.txt",
 "./art/thumb/saga2/androide-a8.webp.txt",
 "./art/thumb/saga2/androide-a9.webp.txt",
 "./art/thumb/saga2/androide-cero.webp.txt",
 "./art/thumb/saga2/capitana-rubi.webp.txt",
 "./art/thumb/saga2/coronel-escarlata.webp.txt",
 "./art/thumb/saga2/daikon-libre.webp.txt",
 "./art/thumb/saga2/daikon-rejuvenecido.webp.txt",
 "./art/thumb/saga2/doctor-oxido.webp.txt",
 "./art/thumb/saga2/militar-carmesi.webp.txt",
 "./art/thumb/saga2/monje-guardian.webp.txt",
 "./art/thumb/saga2/naril.webp.txt",
 "./art/thumb/saga2/patron-de-barco.webp.txt",
 "./art/thumb/saga2/rey-carmesi.webp.txt",
 "./art/thumb/saga2/sargento-carmin.webp.txt",
 "./art/thumb/saga2/shenron.webp.txt",
 "./art/thumb/saga2/shion-ssjl-controlado.webp.txt",
 "./art/thumb/saga2/soldado-carmesi.webp.txt",
 "./art/thumb/saga2/teniente-granate.webp.txt"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("ultima-leyenda") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put("./index.html", copy));
          return r;
        })
        .catch(() => caches.match("./index.html")),
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      const refresh = fetch(e.request)
        .then((r) => {
          if (r.ok) {
            const copy = r.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return r;
        })
        .catch(() => hit);
      return hit || refresh;
    }),
  );
});
