# Dragon Ball: La Última Leyenda

RPG de batallas por turnos estilo Pokémon ambientado en Dragon Ball: equipo de 6, combate 1 vs 1 con cambios, Saga 1 completa: historia original manga de 42 capítulos y 1.609 viñetas (Saga 1 pulida: narrativa con profundidad, voces Guerreros Z serias cuando toca y protagonista llamado por su nombre) (30 de combate con equipo fijo pertinente por capítulo, nunca el mazo del jugador, y 12 sin combate de solo historia/diálogos estilo DB Legends intercalados y de epílogo), Guerreros Z de otras realidades implicados, flashbacks en blanco y negro y viñetas animadas en peleas; 193 cartas por forma (61 originales + 132 reales, incluidos Janemba, Zamasu y Goku Black), summons gacha con pity y Shenron, entrenamiento/torre contra IA y PvP ranked asíncrono con ligas y temporada mensual. Servidor autoritativo: PvE y PvP se resuelven en servidor.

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

- `client/src/` — UI React: `App.tsx` (pantallas), `Battle.tsx` (combate), `ui.tsx` (carta/categorías), `art.ts`/`art-thumb.ts` (mapas de arte), `music.ts` (WebAudio), `assets/` (193 artes recortados + 193 miniaturas + 4 escenas).
- `server/src/` — `actions.ts` (20 acciones autoritativas), `catalog.ts` (193 cartas), `story.ts` + `story-saga1-late.ts` + `story-saga1-dialogue.ts` + `story-saga1-epilogue.ts` (Saga 1: 42 capítulos, 1.474 viñetas; 30 de combate + 12 sin combate), `engine.ts` (motor + IA), `schema.ts` (6 tablas).
- `drizzle/` — migraciones SQL.
- `DISENO.md` — diseño original (en parte desactualizado: hoy solo Ki, sin PP; sin cartas del Dragon Ball clásico).
- `artes-sueltos/` — nota de equivalencia de los artes sueltos con fondo verde; no se duplican en el repo.

Equivalencia de arte: `baby-ape.webp` (suelto, fondo verde) es el mismo arte que `baby-ozaru-dorado.webp` (código, recortado con transparencia y renombrado). No es arte distinto ni carta extra.

## Saga 1 (aceptada por Jesus el 2026-12-28; capítulos sin combate añadidos el mismo día)

Historia reescrita completa: 42 capítulos / 1.474 viñetas (30 de combate
con 1.186 viñetas y 12 sin combate de solo diálogos estilo DB Legends:
9 intercalados entre combates y 3 de epílogo tras el clímax), equipo fijo
pertinente, relleno explicativo y flashbacks del protagonista, de Daikon
y de sus hijos (Zuke, Korn y Nasu con arcos propios), villanos reales de
otras realidades como ayudantes de los villanos creados y techo de saga:
Arcamus SSJ2 (cap. 8 de la numeración completa), SSJ3 sin dominar
(cap. 28), SSJ4 en el clímax (concedido en el cap. 38) y Limit Breaker solo como destello final, sin
carta; Aka y Kaito solo Kaio-ken en la Saga 1; Daikon repelido, no
derrotado, con la Saga 2 abierta. Restos aceptados por Jesus tal cual:
la fusión Lapis-Rudo se narra en el cap. 29 sin carta ni equipo y el SSJ4
se concede en el cap. 38. Los capítulos sin combate se completan leyendo
(acción `completeStoryChapter`, recompensa una sola vez) y no tienen
equipo ni rivales. Cargar Ki, cubrirse, transformarse y el ultimate no
restan Vida (0 Vida; el ultimate consume Ki): cada evento de combate
atribuye el daño a su fuente y la barra de Vida avanza evento a evento.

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
- **Transformación** encadenable: máximo una por turno, la cadena de formas
  sigue en turnos sucesivos si se cumple la puerta (Vida ≤55% o Ki ≥85%),
  conservando los ataques equipados por nivel de aprendizaje.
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
