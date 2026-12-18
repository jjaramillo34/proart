/**
 * Imágenes de vista previa (Open Graph y Twitter/X).
 * Se generan al compilar con next/og, con las fuentes y los colores del sitio.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { Fruta } from "@/resources/salones";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export const tinta = "#3D0F2B";
export const rojo = "#A81F33";
export const tonos: Record<Fruta, string> = {
  guaytambo: "#FFB48A",
  manzana: "#CFE3A8",
  berenjena: "#E9C6DC",
  guaba: "#D4ECDC",
  mora: "#C9DCF0",
  uva: "#DCD4F4",
  pera: "#EEF0C2",
  claudia: "#F6CEDB",
};

const fuente = (archivo: string) =>
  readFile(path.join(process.cwd(), "assets", "fonts", archivo));

export async function fuentes() {
  const [titulo, medio, negrita] = await Promise.all([
    fuente("Caprasimo-Regular.ttf"),
    fuente("Figtree-Medium.ttf"),
    fuente("Figtree-Bold.ttf"),
  ]);
  return [
    {
      name: "Caprasimo",
      data: titulo,
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Figtree",
      data: medio,
      weight: 500 as const,
      style: "normal" as const,
    },
    {
      name: "Figtree",
      data: negrita,
      weight: 700 as const,
      style: "normal" as const,
    },
  ];
}

/** Foto de public/ como data URL, o null si no existe. */
export async function fotoSrc(url?: string) {
  if (!url) return null;
  const archivo = path.join(process.cwd(), "public", decodeURIComponent(url));
  const ext = path
    .extname(archivo)
    .slice(1)
    .toLowerCase()
    .replace("jpg", "jpeg");
  const datos = await readFile(archivo);
  return `data:image/${ext};base64,${datos.toString("base64")}`;
}

export async function tarjeta(contenido: React.ReactElement) {
  return new ImageResponse(contenido, { ...ogSize, fonts: await fuentes() });
}
