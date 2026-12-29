# Dragon Ball: La Última Leyenda

RPG de batallas por turnos estilo Pokémon ambientado en Dragon Ball: equipo de 6, combate 1 vs 1 con cambios, elección de protagonista chico/chica, 235 cartas (13 formas del protagonista + 132 reales + 11 de Shallot, Giblet y Shallet + 48 creadas de la historia anterior, restauradas, + Daikon Purificado y Daikon SSJ Maligno Purificado + los 5 Exploradores de Hielo + Kaito, fusión de Kai y Kaio del Norte, y Kaio del Norte + las 22 de la Saga 2: General Luno, Escaro, Kameshi, Yuna, Saito niño/joven/adulto, Capitán Vorgath, Sylthara, Brukk, Umbrak, Pyraxis, Gomahra Tercer Ojo, Zakuro y Naraka), summons gacha con pity y Shenron, entrenamiento/torre contra IA y PvP ranked asíncrono con ligas y temporada mensual. Saga 1 (Saga de Morgana) completa: 60 capítulos en 5 arcos con diálogos completos escena a escena, combates de niveles parejos y recompensas de cartas; misiones infinitas escalonadas con reclamo total; banner «Personajes Historia» (90 cartas creadas) bloqueado hasta completar la Saga 1 y banner «Saga 2» (solo sus 22 cartas) bloqueado hasta completar la Saga 2, aún sin implementar. Servidor autoritativo: PvE y PvP se resuelven en servidor.

> Proyecto fan sin ánimo de lucro. Dragon Ball y sus personajes pertenecen a sus respectivos titulares; este repositorio no está afiliado ni respaldado por ellos.

## Estado

Código fuente del Space jugable (TypeScript + React + Bun + Drizzle/SQLite). La lógica pura (`server/src/catalog.ts`, `story.ts`, `engine.ts`) es portable; el resto está acoplado al runtime de Space (`@hatch/space-sdk`): acciones, identidad, base de datos gestionada y build de cliente.

## Ejecutarlo

### En su Space (vía actual)

El juego se ejecuta en su Space: entrada `client/dist/index.html` tras compilar, acciones en `server/src/actions.ts`, migraciones en `drizzle/`.

Al clonar desde GitHub, primero restaura los artes WebP (viajan en
`art-base64/` porque la subida se hizo por snapshot UTF-8):

```bash
bun scripts/restore-art.mjs   # o: bun run restore-art
bun install
bun run typecheck
bun run build
```

`@hatch/space-sdk` no está en npm: va como dependencia opcional
`file:./vendor/space-sdk.tgz` (ver `vendor/README.md`). Sin ese fichero,
`bun install` funciona y el código se puede auditar, pero el typecheck y el
build necesitan el SDK del runtime de Space. `lucide-react` sí viene de npm.
No hay rutas locales de ninguna máquina en el repo.

### Fuera de Space (pendiente de adaptación)

Tal cual no funciona en un hosting genérico. Hace falta:

1. Backend propio para las 20 acciones (p. ej. Bun/Hono + SQLite/libSQL con Drizzle) sustituyendo `defineAction`/`Ctx`/`ctx.db`/`ctx.viewer`/`invalidateQueries`, con auth propia o modo invitado local.
2. Cliente RPC propio en `client/src/api.ts` sustituyendo `createActionClient`, y `QueryClient` normal en `main.tsx`.
3. Build de cliente con Vite o Bun + plugin Tailwind 4 sustituyendo `buildClient()` del SDK.
4. `lucide-react` desde npm (ya corregido); el SDK de Space es dependencia opcional vendorizable (`vendor/README.md`) o se elimina al adaptar.
5. Fuentes Bangers/Rajdhani autoalojadas en vez de Google Fonts.
6. Regenerar `bun.lock` tras la adaptación (el original contenía rutas locales y no se incluye).

## Estructura

- `client/src/` — UI React: `App.tsx` (pantallas), `Battle.tsx` (combate), `ui.tsx` (carta/categorías), `art.ts`/`art-thumb.ts` (mapas de arte), `music.ts` (WebAudio), `assets/` (artes recortados + miniaturas + 4 escenas).
- `server/src/` — `actions.ts` (23 acciones autoritativas), `catalog.ts` (235 cartas), `story.ts` (Saga 1: 60 capítulos), `story-saga1-dialogue.ts` (diálogos completos), `missions.ts` (misiones infinitas), `engine.ts` (motor + IA), `schema.ts` (6 tablas).
- `drizzle/` — migraciones SQL.
- `DISENO.md` — diseño original (en parte desactualizado: hoy solo Ki, sin PP; sin cartas del Dragon Ball clásico).
- `artes-sueltos/` — nota de equivalencia de los artes sueltos con fondo verde; no se duplican en el repo.

Equivalencia de arte: `baby-ape.webp` (suelto, fondo verde) es el mismo arte que `baby-ozaru-dorado.webp` (código, recortado con transparencia y renombrado). No es arte distinto ni carta extra.

## Historia

Saga 1, la Saga de Morgana: 60 capítulos en 5 arcos de 12, con diálogos
completos escena a escena leídos en viñetas manga (bocadillos con rabillo,
cartelas de narración, onomatopeyas y efectos ligeros de pelea, explosión,
técnica, transformación e impacto, con tono serio en muertes y
resurrecciones; avance viñeta a viñeta tocando, con anterior/siguiente,
saltar escena/capítulo y releer), desbloqueo secuencial, combates con equipo fijo
del capítulo y niveles parejos (enemigos a ±1-2, jefes como máximo +2-3),
recompensas de gemas/zeni y cartas (SSJ, SSJ2, SSJ3 y SSJ4 del protagonista
en su momento, aliados clave y Glacier cuando se une). El protagonista es el
último saiyan de su universo tras el exterminio de Glacier y no conoce a
su familia ni su origen; nadie sabe quién es, solo que su ki resulta
extrañamente familiar. Al completar el capítulo 60 se desbloquea el banner
«Personajes Historia» (las 90 cartas creadas) y se muestra «SAGA 2 —
Continuará...». Las misiones son infinitas y escalonadas, con botón
«Coger todas las recompensas». Las partidas antiguas sin marca de la Saga 1
empiezan la historia en el capítulo 0 conservando cartas y monedas; los
logros antiguos cuentan como los primeros niveles de su misión.

Web jugable sin servidor en GitHub Pages (`docs/`, fuente en `web/`):
https://srwiwa.github.io/DragonBallUltimaLeyenda/ — partida en
`localStorage`, torneo contra IA local etiquetado como tal.

## Auditoría 2026-12-28 y arreglos aplicados

Arreglos de código/datos aplicados tras la auditoría (sin tocar artes):

- **Banner Leyendas**: tasas anunciadas = efectivas (SR 80% · SSR 12,5% ·
  UR 5% · LR 2% · DIVINA 0,5%); no hay cartas N/R en el pool y ya no se
  anuncian. Banner Divino exacto (SR 30 · SSR 34 · UR 22 · LR 11 ·
  DIVINA 3). Pity (SSR+ cada 30) y Shenron (35% Divina · 65% LR) se
  anuncian en la UI. Sin fallback silencioso de rareza: si una rareza
  anunciada no existiera en el pool, la invocación falla antes de cobrar.
- **Migración 0006** registrada en `drizzle/meta/_journal.json` (idx 5):
  añade las columnas `version` y el índice de un PvE activo que el código usa.
- **`trainCard`** exige propiedad (y nivel <200) antes de cobrar zeni.
- **`renameHero` antes de `createHero`** ya no deja la partida vacía:
  crear entrega igualmente las 3 cartas iniciales y la moneda, una sola vez
  (marcador `__starter_v1`).
- **Cobro y concesión atómicos** con `db.batch` del SDK (no hay
  `transaction`: D1 la rechaza; `batch` es la vía atómica documentada).
  Summon/Shenron, entrenamiento, equipo inicial, cierre PvE con sus
  recompensas y cierre PvP con su ranked van en un solo batch con guardas
  CAS: un fallo o reintento ni cobra sin conceder, ni concede sin cobrar,
  ni paga dos veces. Límite conocido: el delta Elo y el anuncio
  nueva/duplicado se calculan sobre la foto leída; en paralelo pueden ir
  un paso por detrás, pero saldos y colección quedan exactos.
- **Ultimate repetible** (decisión de Jesus, 2026-12-28): exige Ki ≥80%
  (constante única motor/IA/UI), sin límite por personaje ni por combate;
  con el 45% inicial no sale en el turno 1. Al lanzarlo, Ki a 0 y
  expuesto; para repetirlo hay que volver a cargar Ki hasta el 80%.
  Sin Ki suficiente no se lanza ni se consume.
- **Sin transformarse ni fusionarse en combate** (decisión de Pkm,
  2026-12-29): cada carta lucha en su forma y las formas y fusiones
  (Vegetto, Gogeta, Shallet, Darkarak, Androide Perfecto, Kefla…) son
  cartas aparte que se consiguen y se ponen en el equipo. Ni el jugador ni
  la IA tienen esa acción, y una elección forjada se descarta. Solo en
  batallas de historia, cuando el guion lo permite, un evento narrativo
  definido en datos (`STORY_BATTLE_EVENTS`) transforma o fusiona a alguien
  al llegar su turno o umbral de Vida (primer SSJ, SSJ2, SSJ3, SSJ4
  descontrolado/controlado, fusión de Lapis y Rudo y asimilación de
  Darkarak, Cellion Perfecto, Gomahra monstruo, Biru purificado), con
  animación estilo viñeta y cambio a la carta de esa forma/fusión
  conservando proporción de Vida. En la narrativa de la historia sí hay
  transformaciones y fusiones como escena.
- **Categorías**: C17 Androide, Gogeta/Vegetto (también SSJ/Blue) Fusión,
  Bujin Majin, Darko/Narak Namekiano y raza de Freezer (Glacier/Freezer/
  Cooler) con su filtro.
- **Nombres de ataque** únicos por carta: sin repetidos ni
  «perfeccionado perfeccionado» (solo cambian nombres derivados; ids y
  partidas intactos).
- **Artes verificados**: `c17-super` (C17 guardabosques), `buu-flaco`
  (Buu flaco musculoso con capa de Super, distinto de `super-buu`) y
  `baby` (Baby criatura pre-Vegeta) tienen el arte correcto en el juego y
  son jugables sin cambios; el error de auditoría era de mapeo con los
  artes sueltos. `ART_PENDING_IDS` queda vacío.

Los 12 artes dudosos de la auditoría quedaron validados tal cual por Jesus
(«son reales, no tengas duda»), sin cambios ni exclusión. Pendiente fuera
de código: la prueba real de juego tras estos arreglos.
