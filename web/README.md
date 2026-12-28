# Web jugable (GitHub Pages)

Versión estática jugable en el navegador, sin Space ni servidor:
**https://srwiwa.github.io/DragonBallUltimaLeyenda/**

- Reutiliza el cliente del Space (`client/src`) y la lógica pura
  (`server/src/catalog.ts`, `story.ts`, `engine.ts`) sin modificarlos:
  `build.mjs` los copia a `web/.build-src` aplicando transformaciones
  exactas (fuera el SDK de Space, artes como ficheros `art/*.webp`).
- Las acciones del servidor se sustituyen por `src/local-api.ts`, con la
  misma superficie y reglas: la partida vive en `localStorage` de cada
  navegador (crear héroe, equipo, colección, summons con pity y Shenron,
  historia Saga 1 completa (30 capítulos, equipo fijo pertinente), entrenamiento, torre, diaria y logros).
- Ultimate repetible: exige Ki ≥80%, al lanzarlo quedas sin Ki y expuesto,
  y al volver al 80% se puede repetir. Transformación encadenable una por
  turno conservando los ataques elegidos por nivel de aprendizaje.
- Sin servidor no hay PvP real: el torneo es contra IA local, etiquetado
  como tal en la UI, con puntos y liga guardados en tu partida local.
- Artes: 193 cartas + miniaturas + escenas junto a la web en `docs/art/`
  como `.webp.txt` (base64, porque la subida al repo es por snapshot UTF-8):
  se piden solo al pintarse, se decodifican a WebP en el navegador y se
  cachean en memoria. Así la web funciona sirviendo `docs/` tal cual.

Compilar de nuevo tras cambiar el juego:

```bash
cd web && bun install && bun build.mjs   # regenera ../docs
```

Publicación: GitHub Pages sirviendo la carpeta `docs/` de la rama `main`
(Settings → Pages → Deploy from a branch → main → /docs).
