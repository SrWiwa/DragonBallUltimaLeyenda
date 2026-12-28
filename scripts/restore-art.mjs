// Restaura los artes WebP desde art-base64/ (los binarios viajan en base64
// porque la subida al repo se hizo por snapshot UTF-8). Uso: bun scripts/restore-art.mjs
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
const root = join(import.meta.dirname, "..");
const src = join(root, "art-base64");
let n = 0;
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".webp.txt")) {
      const rel = relative(src, p).replace(/\.txt$/, "");
      const out = join(root, "client/src/assets", rel);
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, Buffer.from(readFileSync(p, "utf8").trim(), "base64"));
      n++;
    }
  }
}
walk(src);
console.log(`Artes restaurados: ${n}`);
