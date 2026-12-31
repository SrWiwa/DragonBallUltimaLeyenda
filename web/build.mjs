// Compila la web jugable estática (GitHub Pages) en docs/ reutilizando el
// cliente del Space y la lógica pura de server/src, sin tocar ese código:
// copia las fuentes a web/.build-src aplicando transformaciones exactas
// (fuera SDK de Space, API local en localStorage, artes como ficheros
// art/*.webp servidos junto a la web y cargados solo al verse).
//
// Uso:  cd web && bun install && bun build.mjs
// Salida: ../docs/index.html + ../docs/assets/main.js|css (+ .nojekyll).
// Los artes viajan en docs/art/ como .webp.txt (base64, porque la subida
// al repo es por snapshot UTF-8 y la app no tiene permiso de workflows
// para decodificarlos en CI): la UI los pide solo al pintarlos, los
// decodifica a blob WebP y los cachea en memoria.
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import tailwind from "bun-plugin-tailwind";

const webDir = import.meta.dirname;
const root = join(webDir, "..");
const src = join(webDir, ".build-src");
const docs = join(root, "docs");

rmSync(src, { recursive: true, force: true });
mkdirSync(join(src, "server"), { recursive: true });

function mustReplace(text, from, to, label) {
  if (!text.includes(from)) throw new Error(`Transformación no encontrada (${label}): ${from.slice(0, 90)}`);
  return text.split(from).join(to);
}
function read(p) { return readFileSync(join(root, p), "utf8"); }
function write(p, text) {
  const out = join(src, p);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, text);
}

// Lógica pura compartida, tal cual.
for (const f of ["catalog.ts", "story.ts", "story-saga1-dialogue.ts", "story-saga2.ts", "story-saga3.ts", "story-saga4.ts", "story-saga5.ts", "story-saga6.ts", "battle-cuts.ts", "missions.ts", "engine.ts"]) {
  cpSync(join(root, "server/src", f), join(src, "server", f));
}
// API local (misma superficie que las acciones del Space).
cpSync(join(webDir, "src/local-api.ts"), join(src, "api.ts"));
cpSync(join(root, "client/src/music.ts"), join(src, "music.ts"));

// Artes: mapas generados desde los imports originales; cada arte es un
// fichero webp relativo (art/...) que el navegador pide solo al pintarlo.
function artMap(file, prefix, exportName, expected) {
  const text = read(file);
  const keys = [...text.matchAll(/"([^"]+)":\s*[ab]\d+/g)].map((m) => m[1]);
  if (keys.length !== expected) throw new Error(`${file}: esperaba ${expected} artes, hay ${keys.length}`);
  const entries = keys.map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(`${prefix}${k}.webp`)},`).join("\n");
  return `export const ${exportName}: Record<string, string> = {\n${entries}\n};\n`;
}
write("art.ts", artMap("client/src/art.ts", "art/", "ART", 326)); // 282 de carta + 44 solo diálogo aprobados
write("art-thumb.ts", artMap("client/src/art-thumb.ts", "art/thumb/", "ART_THUMB", 326));

// ui.tsx: escenas como ficheros art/scenes/*.webp
let ui = read("client/src/ui.tsx");
ui = mustReplace(ui, 'import { useEffect, useState } from "react";',
  `import { useEffect, useState } from "react";

// Arte diferido: cada WebP viaja como .webp.txt en base64 junto a la web;
// se pide solo al pintarse, se decodifica a blob y se cachea en memoria.
const artCache = new Map<string, string>();
const artPending = new Map<string, Promise<string>>();
export function useArtSrc(src: string): string {
  const [url, setUrl] = useState(() => artCache.get(src) ?? "");
  useEffect(() => {
    if (!src) return;
    if (artCache.has(src)) { setUrl(artCache.get(src)!); return; }
    let alive = true;
    let pending = artPending.get(src);
    if (!pending) {
      const load = (retry: boolean): Promise<string> =>
        fetch(src + ".txt?v=vinetas308" + (retry ? "&retry=1" : ""), retry ? { cache: "reload" } : undefined)
          .then((r) => {
            if (!r.ok) throw new Error("arte " + r.status);
            return r.text();
          }).then((b64) => {
            const clean = b64.trim();
            if (!clean.startsWith("UklGR")) throw new Error("arte no webp");
            const bin = atob(clean);
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            const objectUrl = URL.createObjectURL(new Blob([bytes], { type: "image/webp" }));
            artCache.set(src, objectUrl);
            return objectUrl;
          });
      pending = load(false).catch(() => load(true)).catch(() => {
        artPending.delete(src);
        return "";
      });
      artPending.set(src, pending);
    }
    pending.then((u) => { if (alive) setUrl(u); });
    return () => { alive = false; };
  }, [src]);
  return url;
}`, "ui art hook");
ui = mustReplace(ui, `export function SceneBg({ scene, blur = true }: { scene: SceneId; blur?: boolean }) {
  const s = SCENES[scene];`,
  `export function SceneBg({ scene, blur = true }: { scene: SceneId; blur?: boolean }) {
  const s = SCENES[scene];
  const imgSrc = useArtSrc(s.img ?? "");`, "ui scene hook");
ui = mustReplace(ui, '<img src={s.img} alt=""', '<img src={imgSrc} alt=""', "ui scene img");
ui = mustReplace(ui, `  const name = displayName ?? cardName(card, heroName ?? null);`,
  `  const name = displayName ?? cardName(card, heroName ?? null);
  const artSrc = useArtSrc(ART[artKey]!);`, "ui character hook");
ui = mustReplace(ui, '<img src={ART[artKey]} alt=""', '<img src={artSrc} alt=""', "ui character img");
ui = mustReplace(ui, `export function DialogueArt({ artKey, name, className = "" }: {
  artKey: string; name: string; className?: string;
}) {
  return (`,
  `export function DialogueArt({ artKey, name, className = "" }: {
  artKey: string; name: string; className?: string;
}) {
  const artSrc = useArtSrc(ART[artKey]!);
  return (`, "ui dialogue hook");
ui = mustReplace(ui, '<img src={ART[artKey]} alt={name}', '<img src={artSrc} alt={name}', "ui dialogue img");
ui = mustReplace(ui, `  const corner = "pointer-events-none absolute z-20 h-5 w-5 border-white/80";`,
  `  const corner = "pointer-events-none absolute z-20 h-5 w-5 border-white/80";
  const thumbSrc = useArtSrc(ART_THUMB[artKey]!);
  const mainSrc = useArtSrc(full ? ART[artKey]! : ART_THUMB[artKey]!);`, "ui tile hooks");
ui = mustReplace(ui, '<img src={ART_THUMB[artKey]} alt=""', '<img src={thumbSrc} alt=""', "ui tile thumb");
ui = mustReplace(ui, '<img src={full ? ART[artKey] : ART_THUMB[artKey]} alt=""', '<img src={mainSrc} alt=""', "ui tile main");
ui = mustReplace(ui, 'from "../../server/src/catalog"', 'from "./server/catalog"', "ui catalog");
ui = mustReplace(ui, 'from "../../server/src/story"', 'from "./server/story"', "ui story");
for (const scene of ["torneo", "namek", "demonio", "vacio", "casa", "playa", "atalaya", "sala", "dojo", "templo", "capital"]) {
  ui = mustReplace(
    ui,
    `import ${scene}Img from "./assets/scenes/${scene}.webp";`,
    `const ${scene}Img = "art/scenes/${scene}.webp";`,
    `ui scene ${scene}`,
  );
}
write("ui.tsx", ui);

// Battle.tsx: solo cambia la ruta de la lógica pura.
let battle = read("client/src/Battle.tsx");
battle = battle.split('"../../server/src/').join('"./server/');
write("Battle.tsx", battle);

// Lector manga de historia y clasificador de efectos de viñeta.
let manga = read("client/src/MangaReader.tsx");
manga = manga.split('"../../server/src/').join('"./server/');
write("MangaReader.tsx", manga);
cpSync(join(root, "client/src/story-effects.ts"), join(src, "story-effects.ts"));

// App.tsx: fuera SDK de Space; torneo contra IA local etiquetado como tal.
let app = read("client/src/App.tsx");
app = mustReplace(app, 'import { SafeAreaTopScrim, useSpaceViewer } from "@hatch/space-sdk/client";\n', "", "app sdk");
app = mustReplace(app, 'import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };\n', "", "app fields import");
app = mustReplace(app, 'import type { Actions } from "../../server/src/actions";\n', "", "app actions type");
app = app.split('"../../server/src/').join('"./server/');
app = mustReplace(
  app,
  "const FIELDS = actionFields<typeof Actions>();",
  `const FIELDS = { createHero: { name: { name: "hero-name", maxLength: 18 } } };
function SafeAreaTopScrim({ backgroundColor }: { backgroundColor?: string }) {
  return <div aria-hidden style={{ height: "env(safe-area-inset-top)", background: backgroundColor ?? "transparent" }} />;
}`,
  "app FIELDS",
);
app = mustReplace(app, "  useSpaceViewer();\n", "", "app viewer");
app = mustReplace(app, "  TYPE_LABEL, TypeEmblem, cardCategory, cardName",
  "  TYPE_LABEL, TypeEmblem, cardCategory, cardName, useArtSrc", "app art hook import");
app = mustReplace(app, "Empiezas con tu carta, 0 gemas y 0 zeni.",
  "Empiezas con tu carta, 0 gemas y 0 zeni. Tu partida se guarda en este navegador.", "onboarding moneda");
app = mustReplace(app, '<h1 className="font-display text-3xl text-orange-300">Ranked Online</h1>',
  '<h1 className="font-display text-3xl text-orange-300">Ranked Online</h1>', "online titulo");
app = mustReplace(app,
  `        PvP por turnos contra otras personas con acceso a este espacio, en el Torneo de Artes Marciales.
        Ambos eligen movimiento y el servidor resuelve el turno. Puedes salir y volver: el combate sigue guardado.
        Si el rival no mueve en 24 h, puedes reclamar la victoria. Todo combate da zeni y gemas, y rara vez una Bola de Dragón.
        Rangos: {data.profile.heroGender === "chica" ? "Novata" : "Novato"} → Bronce → Plata → Oro → Platino → Diamante → Leyenda. Cada mes, nueva temporada.`,
  `        Ranked Online en esta web: rivales generados de nivel parejo a tu equipo y a tu rango, con nombre y rango propios.
        Eliges movimiento y el rival responde al momento. Puedes salir y volver: el combate y tus puntos quedan guardados en este navegador.
        Rangos: {data.profile.heroGender === "chica" ? "Novata" : "Novato"} → Bronce → Plata → Oro → Platino → Diamante → Leyenda. Cada mes, nueva temporada.`,
  "online descripcion");
app = mustReplace(app, "Buscar otro rival ranked", "Buscar otro rival ranked", "online otro");
app = mustReplace(app, "Buscando rival…", "Buscando rival ranked…", "online buscando");
app = mustReplace(app,
  "En cuanto otra persona entre en la cola, empezará vuestro combate. Puedes cerrar y volver luego.",
  "Tu rival ranked aparece al momento. Puedes cerrar y volver luego: tu partida sigue en este navegador.", "online cola");
app = mustReplace(app, '"Buscar rival ranked"', '"Buscar rival ranked"', "online buscar");
app = mustReplace(app, "Reclamar victoria (rival inactivo 24 h)", "Reclamar victoria (rival inactivo)", "online reclamar");
app = mustReplace(app, "Clasificación · temporada {data.profile.season}",
  "Clasificación ranked · temporada {data.profile.season}", "online clasificacion");
app = mustReplace(app, "Aún no hay jugadores en la clasificación.",
  "Aún no hay clasificación: crea tu protagonista y juega tu primer combate ranked.", "online sin jugadores");
write("App.tsx", app);

// theme.css: fuentes por <link> en index.html, no por @import.
let theme = read("client/src/theme.css");
theme = mustReplace(theme,
  "@import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;600;700&display=swap');\n",
  "", "theme fonts");
write("theme.css", theme);

// Entrada web: QueryClient propio, sin runtime de Space.
write("main.tsx", `
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./theme.css";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});
const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("missing root element");
createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
`);

rmSync(join(docs, "assets"), { recursive: true, force: true });
mkdirSync(join(docs, "assets"), { recursive: true });
const result = await Bun.build({
  entrypoints: [join(src, "main.tsx")],
  outdir: join(docs, "assets"),
  naming: { entry: "[name].[ext]", chunk: "[name]-[hash].js", asset: "[name]-[hash].[ext]" },
  target: "browser",
  format: "esm",
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [tailwind],
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  throw new Error("Bun.build falló");
}
for (const out of result.outputs) console.log(out.path, out.size);

const bundle = readFileSync(join(docs, "assets/main.js"), "utf8");
for (const forbidden of ["@hatch/space-sdk", "/home/hatch", "spaceQueryClient"]) {
  if (bundle.includes(forbidden)) throw new Error(`El bundle contiene ${forbidden}`);
}
if (!existsSync(join(docs, "assets/main.css"))) throw new Error("Falta docs/assets/main.css");

// Cache-busting: GitHub Pages y los navegadores cachean main.js/main.css
// porque sus nombres no cambian entre despliegues; el index los referencia
// con ?v=<hash del contenido> para que cada versión nueva se pida fresca.
const css = readFileSync(join(docs, "assets/main.css"), "utf8");
const assetVersion = createHash("sha256").update(bundle).update(css).digest("hex").slice(0, 12);

// Icono del juego (collage aprobado por Jesús): viaja en base64 como el
// resto del arte (snapshot UTF-8) y se incrusta como data URI, así el
// favicon, el apple-touch-icon y el manifest no necesitan binarios.
const icon192 = readFileSync(join(webDir, "icon-192.webp.txt"), "utf8").trim();
const icon512 = readFileSync(join(webDir, "icon-512.webp.txt"), "utf8").trim();
const icon192Uri = `data:image/webp;base64,${icon192}`;
const icon512Uri = `data:image/webp;base64,${icon512}`;
writeFileSync(join(docs, "manifest.webmanifest"), JSON.stringify({
  name: "Dragon Ball: La Última Leyenda",
  short_name: "Dragon Ball",
  lang: "es",
  start_url: ".",
  scope: ".",
  display: "standalone",
  background_color: "#070b1e",
  theme_color: "#070b1e",
  icons: [
    { src: icon192Uri, sizes: "192x192", type: "image/webp", purpose: "any" },
    { src: icon512Uri, sizes: "512x512", type: "image/webp", purpose: "any" },
  ],
}, null, 2) + "\n");

writeFileSync(join(docs, ".nojekyll"), "");
writeFileSync(join(docs, "index.html"), `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no" />
    <meta name="color-scheme" content="dark" />
    <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
    <meta http-equiv="Pragma" content="no-cache" />
    <meta http-equiv="Expires" content="0" />
    <meta name="description" content="Dragon Ball: La Última Leyenda — RPG de batallas por turnos jugable en el navegador. Sagas 1-6 con 308 capítulos leídos en viñetas manga con efectos de pelea, explosiones, técnicas y transformaciones narrativas, 295 cartas (cada forma y fusión es una carta aparte: en combate no hay transformarse ni fusionarse, salvo eventos guionizados de historia), misiones infinitas, summons con banners de historia bloqueados hasta completar su saga y torneo contra IA local. Tu partida se guarda en este navegador." />
    <link rel="icon" type="image/webp" sizes="192x192" href="${icon192Uri}" />
    <link rel="apple-touch-icon" sizes="192x192" href="${icon192Uri}" />
    <link rel="manifest" href="./manifest.webmanifest" />
    <meta name="theme-color" content="#070b1e" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="Dragon Ball" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="./assets/main.css?v=${assetVersion}" />
    <title>Dragon Ball: La Última Leyenda</title>
  </head>
  <body>
    <div id="root"><p style="font-family:sans-serif;color:#fdba74;background:#070b1e;margin:0;padding:2rem;text-align:center">Cargando tu leyenda…</p></div>
    <noscript>Este juego necesita JavaScript.</noscript>
    <script type="module" src="./assets/main.js?v=${assetVersion}"></script>
  </body>
</html>
`);
// Artes base64 junto a la web (docs/art/**/*.webp.txt), desde art-base64/.
const artSrcDir = join(root, "art-base64");
if (existsSync(artSrcDir)) {
  rmSync(join(docs, "art"), { recursive: true, force: true });
  cpSync(artSrcDir, join(docs, "art"), { recursive: true, dereference: true });
  console.log("artes copiados a docs/art desde art-base64/");
} else {
  console.warn("AVISO: falta art-base64/; docs/art no se ha regenerado");
}
console.log("docs/ listo:", join(docs, "index.html"));
