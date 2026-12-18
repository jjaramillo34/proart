import { type Salon, salones } from "@/resources/salones";

export const getSalon = (slug: string) => salones.find((s) => s.slug === slug);

/** Distancia en línea recta, en metros (haversine). */
export function distancia(a: Salon, b: Salon) {
  const rad = (g: number) => (g * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) *
      Math.cos(rad(b.lat)) *
      Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

export const metros = (m: number) => `${Math.round(m / 10) * 10} m`;

export const vecinos = (salon: Salon) =>
  salones
    .filter((s) => s.slug !== salon.slug)
    .map((s) => ({ salon: s, metros: distancia(salon, s) }))
    .sort((a, b) => a.metros - b.metros);

/** Minutos a pie, a 80 m por minuto sobre la distancia en línea recta. */
export const aPie = (m: number) =>
  `${Math.max(1, Math.round(m / 80))} min a pie`;

export function siguiente(salon: Salon) {
  const i = salones.findIndex((s) => s.slug === salon.slug);
  return salones[(i + 1) % salones.length];
}

export const enGoogleMaps = (s: Salon) =>
  `https://maps.google.com/?q=${s.lat},${s.lng}`;

export const comoLlegar = (s: Salon) =>
  `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`;
