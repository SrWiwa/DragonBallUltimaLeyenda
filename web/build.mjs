// Compila la web jugable estática (GitHub Pages) en docs/ reutilizando el
// cliente del Space y la lógica pura de server/src, sin tocar ese código:
// copia las fuentes a web/.build-src aplicando transformaciones exactas
// (fuera SDK de Space, API local en localStorage, artes como ficheros
// art/*.webp servidos junto a la web y cargados solo al verse).
//
// Uso:  cd web && bun install && bun build.mjs
// Salida: ../docs/index.html + ../docs/assets/main.js|css (+ .nojekyll).
// Los artes NO van en docs/: el workflow de Pages los decodifica desde
// art-base64/ a art/ al desplegar (ver .github/workflows/pages.yml).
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
for (const f of ["catalog.ts", "story.ts", "engine.ts"]) {
  cpSync(join(root, "server/src", f), join(src, "server", f));
}
// API local (misma superficie que las acciones del Space).
cpSync(join(webDir, "src/local-api.ts"), join(src, "api.ts"));
cpSync(join(root, "client/src/music.ts"), join(src, "music.ts"));

// Artes: mapas generados desde los imports originales; cada arte es un
// fichero webp relativo (art/...) que el navegador pide solo al pintarlo.
function artMap(file, prefix, exportName) {
  const text = read(file);
  const keys = [...text.matchAll(/"([^"]+)":\s*a\d+/g)].map((m) => m[1]);
  if (keys.length !== 190) throw new Error(`${file}: esperaba 190 artes, hay ${keys.length}`);
  const entries = keys.map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(`${prefix}${k}.webp`)},`).join("\n");
  return `export const ${exportName}: Record<string, string> = {\n${entries}\n};\n`;
}
write("art.ts", artMap("client/src/art.ts", "art/", "ART"));
write("art-thumb.ts", artMap("client/src/art-thumb.ts", "art/thumb/", "ART_THUMB"));

// ui.tsx: escenas como ficheros art/scenes/*.webp
let ui = read("client/src/ui.tsx");
ui = mustReplace(ui, 'from "../../server/src/catalog"', 'from "./server/catalog"', "ui catalog");
ui = mustReplace(ui, 'from "../../server/src/story"', 'from "./server/story"', "ui story");
for (const scene of ["torneo", "namek", "demonio", "vacio"]) {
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
app = mustReplace(app, '{ id: "online", label: "Online", Icon: Trophy }', '{ id: "online", label: "Torneo IA", Icon: Trophy }', "tab online");
app = mustReplace(app, "defiende tu liga online", "defiende tu liga en el torneo contra IA local", "historia online");
app = mustReplace(app, ">Online ranked</span>", ">Torneo IA local</span>", "home online");
app = mustReplace(app, "Empiezas con tu carta, Aka y Kaito, 150 gemas y 6.000 zeni.",
  "Empiezas con tu carta, Aka y Kaito, 3.000 gemas y 500.000 zeni. Tu partida se guarda en este navegador.", "onboarding moneda");
app = mustReplace(app, '<h1 className="font-display text-3xl text-orange-300">Online ranked</h1>',
  '<h1 className="font-display text-3xl text-orange-300">Torneo IA local</h1>', "online titulo");
app = mustReplace(app,
  `        PvP por turnos contra otras personas con acceso a este espacio, en el Torneo de Artes Marciales.
        Ambos eligen movimiento y el servidor resuelve el turno. Puedes salir y volver: el combate sigue guardado.
        Si el rival no mueve en 24 h, puedes reclamar la victoria. Todo combate da zeni y gemas, y rara vez una Bola de Dragón.
        Ligas: Novato → Bronce → Plata → Oro → Platino → Diamante → Divina. Cada mes, nueva temporada.`,
  `        En esta web no hay servidor ni rivales online: es un torneo contra IA local, en el Torneo de Artes Marciales.
        Eliges movimiento y la IA responde al momento. Puedes salir y volver: el combate y tus puntos quedan guardados en este navegador.
        Todo combate da zeni y gemas, y rara vez una Bola de Dragón.
        Ligas: Novato → Bronce → Plata → Oro → Platino → Diamante → Divina. Cada mes, nueva temporada.`,
  "online descripcion");
app = mustReplace(app, "Buscar otro rival ranked", "Buscar otro rival IA", "online otro");
app = mustReplace(app, "Buscando rival…", "Buscando rival IA…", "online buscando");
app = mustReplace(app,
  "En cuanto otra persona entre en la cola, empezará vuestro combate. Puedes cerrar y volver luego.",
  "El rival IA aparece al momento. Puedes cerrar y volver luego: tu partida sigue en este navegador.", "online cola");
app = mustReplace(app, '"Buscar rival ranked"', '"Buscar rival IA local"', "online buscar");
app = mustReplace(app, "Reclamar victoria (rival inactivo 24 h)", "Reclamar victoria (no aplica contra IA)", "online reclamar");
app = mustReplace(app, "Clasificación · temporada {data.profile.season}",
  "Tu liga local · temporada {data.profile.season}", "online clasificacion");
app = mustReplace(app, "Aún no hay jugadores en la clasificación.",
  "Aún no hay liga local: crea tu protagonista y juega el torneo contra IA.", "online sin jugadores");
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

writeFileSync(join(docs, ".nojekyll"), "");
writeFileSync(join(docs, "index.html"), `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no" />
    <meta name="color-scheme" content="dark" />
    <meta name="description" content="Dragon Ball: La Última Leyenda — RPG de batallas por turnos jugable en el navegador. Historia manga de 18 capítulos, 190 cartas, summons y torneo contra IA local. Tu partida se guarda en este navegador." />
    <link rel="icon" href="art/thumb/orig/protagonista-base.webp" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="./assets/main.css" />
    <title>Dragon Ball: La Última Leyenda</title>
  </head>
  <body>
    <div id="root"><p style="font-family:sans-serif;color:#fdba74;background:#070b1e;margin:0;padding:2rem;text-align:center">Cargando tu leyenda…</p></div>
    <noscript>Este juego necesita JavaScript.</noscript>
    <script type="module" src="./assets/main.js"></script>
  </body>
</html>
`);
console.log("docs/ listo:", join(docs, "index.html"));
