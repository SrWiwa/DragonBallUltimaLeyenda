# vendor/

`@hatch/space-sdk` no se publica en npm: lo aporta el runtime de Space.
Por eso en `package.json` va como dependencia **opcional**
(`file:./vendor/space-sdk.tgz`):

- Sin el fichero, `bun install` funciona igual (la dependencia opcional se
  salta) y se puede leer/auditar el código, pero `bun run typecheck` y
  `bun run build` necesitan los tipos y el bundler del SDK.
- Para compilar fuera de Space, coloca aquí el `space-sdk.tgz` de tu
  runtime de Space (no se incluye en este repositorio: no es código del
  juego y su licencia es la de su titular) y vuelve a ejecutar
  `bun install`.
- Dentro de Space no hace falta: el runtime ya lo proporciona.

El `.tgz` está en `.gitignore` para no subirlo por accidente.
