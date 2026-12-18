import fs from "node:fs";
import path from "node:path";

const esFoto = /\.(jpe?g|png|webp|avif)$/i;
const raiz = path.join(process.cwd(), "public", "fotos");

/**
 * Portada: public/fotos/<slug>.jpg (vale guion o guion bajo).
 * Galería: las fotos de public/fotos/<slug>/, en orden alfabético.
 */
export function getFotos(slug: string): string[] {
  const sueltas = fs
    .readdirSync(raiz)
    .filter(
      (f) =>
        esFoto.test(f) &&
        path.parse(f).name.toLowerCase().replaceAll("_", "-") === slug,
    )
    .map((f) => `/fotos/${encodeURIComponent(f)}`);
  const dir = path.join(raiz, slug);
  const carpeta = fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((f) => esFoto.test(f))
        .sort()
        .map((f) => `/fotos/${slug}/${encodeURIComponent(f)}`)
    : [];
  return [...sueltas, ...carpeta];
}
