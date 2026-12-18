/**
 * Encuestas del Instituto de Capacitación de Artesanos PROART, diciembre de 2026.
 * Transcritas de las hojas escaneadas (fotos-originales/). Solo el nombre del negocio:
 * los nombres de las personas y los RUC no se publican.
 */
export type Motivo =
  | "Encontró el local"
  | "Clientes que ya tenía"
  | "Ubicación estratégica"
  | "Parqueadero"
  | "Zona comercial"
  | "Ya estaba ahí";
export type Plan =
  | "Otra sucursal"
  | "Ampliar el local"
  | "Más servicios"
  | "Franquicia"
  | "Más éxito"
  | "Sin respuesta";
export type Difusion = "Recomendaciones" | "Redes sociales" | "Publicidad";

export type Encuesta = {
  negocio: string;
  /** slug del salón en salones.ts, si está en el sitio */
  salon?: string;
  anos: number;
  anosTexto: string;
  /** texto bajo la cifra de años en la ficha del salón */
  anosEtiqueta?: string;
  /** meses hasta ser rentable (0 = desde el inicio) */
  rentableMeses: number;
  rentableTexto: string;
  artesanal: boolean;
  cargo: string;
  motivo: Motivo;
  motivoTexto: string;
  difusion: Difusion[];
  exito: string;
  plan: Plan;
  planTexto: string;
  conoceBeneficios: boolean;
};

export const encuestas: Encuesta[] = [
  {
    negocio: "Peluquería Cebra",
    salon: "cebra",
    anos: 40,
    anosTexto: "40 años",
    rentableMeses: 0,
    rentableTexto: "Desde el inicio",
    artesanal: true,
    cargo: "Propietario",
    motivo: "Parqueadero",
    motivoTexto: "Porque hay parqueadero",
    difusion: ["Publicidad"],
    exito: "La calidad de la atención",
    plan: "Más éxito",
    planTexto: "Más exitoso",
    conoceBeneficios: true,
  },
  {
    negocio: "Nicol's",
    salon: "nicols",
    anos: 30,
    anosTexto: "Aprox. 30 años",
    rentableMeses: 36,
    rentableTexto: "A partir de 3 años",
    artesanal: true,
    cargo: "Empleada / administradora",
    motivo: "Ubicación estratégica",
    motivoTexto:
      "Es un lugar estratégico de Ambato y las personas de este sector cuidan mucho su imagen",
    difusion: ["Redes sociales", "Publicidad"],
    exito: "El fracaso viene de una mala práctica",
    plan: "Otra sucursal",
    planTexto: "Abrir otro local, siguiendo como artesanos",
    conoceBeneficios: false,
  },
  {
    negocio: "Trucco Beauty Salon",
    salon: "trucco",
    anos: 30,
    anosTexto: "30 años",
    rentableMeses: 24,
    rentableTexto: "2 años",
    artesanal: true,
    cargo: "Dueña",
    motivo: "Clientes que ya tenía",
    motivoTexto: "Trabajó siempre en este lugar y las clientas la conocían",
    difusion: ["Redes sociales"],
    exito: "Éxito: el buen trato y buen servicio. Fracaso: la mala actitud",
    plan: "Otra sucursal",
    planTexto: "Otra sucursal",
    conoceBeneficios: true,
  },
  {
    negocio: "Antonio Blanco",
    salon: "antonio-blanco",
    anos: 18,
    anosTexto: "18 años",
    rentableMeses: 60,
    rentableTexto: "5 años aproximadamente",
    artesanal: true,
    cargo: "Propietaria",
    motivo: "Encontró el local",
    motivoTexto: "Fue fácil al momento de buscar local",
    difusion: ["Recomendaciones"],
    exito:
      "Atención al cliente, calidad de productos, trabajo bien realizado y constancia",
    plan: "Sin respuesta",
    planTexto: "Sin respuesta",
    conoceBeneficios: true,
  },
  {
    negocio: "Magus Peluquería & Maquillaje",
    salon: "magus",
    anos: 18,
    anosTexto: "18 años",
    rentableMeses: 3,
    rentableTexto: "A partir de los 3 meses",
    artesanal: true,
    cargo: "Propietario",
    motivo: "Encontró el local",
    motivoTexto: "El local se encontraba vacante",
    difusion: ["Redes sociales"],
    exito: "La perseverancia",
    plan: "Ampliar el local",
    planTexto: "Más amplio, implementando artículos tecnológicos",
    conoceBeneficios: true,
  },
  {
    negocio: "Alma Nova",
    salon: "alma-nova",
    anos: 10,
    anosTexto: "10 años",
    rentableMeses: 24,
    rentableTexto: "2 años",
    artesanal: false,
    cargo: "Dueña",
    motivo: "Zona comercial",
    motivoTexto: "Zona comercial y local propio",
    difusion: ["Redes sociales", "Recomendaciones"],
    exito: "Los resultados y el trabajo constante",
    plan: "Franquicia",
    planTexto: "Franquicia",
    conoceBeneficios: true,
  },
  {
    negocio: "Eve Linda",
    salon: "eve-linda",
    anos: 8,
    anosTexto: "8 años (los dueños actuales lo compraron hace 2)",
    anosEtiqueta: "abierto, 2 con los dueños actuales",
    rentableMeses: 4,
    rentableTexto: "A los 4 meses",
    artesanal: false,
    cargo: "Empleada / aprendiz",
    motivo: "Ya estaba ahí",
    motivoTexto: "Siempre ha estado establecido aquí, desde la compra",
    difusion: ["Redes sociales", "Recomendaciones"],
    exito: "La constancia y el buen trato al cliente",
    plan: "Más servicios",
    planTexto: "Con más servicios",
    conoceBeneficios: false,
  },
  {
    negocio: "Zenda",
    salon: "zenda",
    anos: 6,
    anosTexto: "6 años",
    rentableMeses: 30,
    rentableTexto: "Después de 2 a 3 años",
    artesanal: false,
    cargo: "Administradora",
    motivo: "Encontró el local",
    motivoTexto: "Oportunidad de local",
    difusion: ["Redes sociales", "Recomendaciones"],
    exito: "Éxito: la constancia. Fracaso: no trabajar constantemente",
    plan: "Ampliar el local",
    planTexto: "Ampliar el local",
    conoceBeneficios: true,
  },
  {
    negocio: "Amelia",
    salon: "amelia",
    anos: 2,
    anosTexto: "2 años en esta ubicación",
    anosEtiqueta: "en este local",
    rentableMeses: 3,
    rentableTexto: "3 meses",
    artesanal: true,
    cargo: "Dueña propietaria",
    motivo: "Encontró el local",
    motivoTexto: "Tuvo la oportunidad de encontrar el lugar",
    difusion: ["Recomendaciones"],
    exito:
      "Ofrecer un buen trabajo y una buena preparación, siempre seguir preparándose",
    plan: "Otra sucursal",
    planTexto: "Con otro local y ampliar con más servicios",
    conoceBeneficios: true,
  },
  {
    negocio: "Studio Gaby",
    salon: "studio-gaby",
    anos: 1,
    anosTexto: "1 año",
    rentableMeses: 0,
    rentableTexto: "Desde el primer momento",
    artesanal: true,
    cargo: "Dueña y trabajadora",
    motivo: "Clientes que ya tenía",
    motivoTexto: "Por los conocidos que ya tenía",
    difusion: ["Recomendaciones"],
    exito: "La calidad del trabajo",
    plan: "Otra sucursal",
    planTexto: "Mucho más grande, más trabajadores, sucursales",
    conoceBeneficios: true,
  },
  {
    negocio: "Luna Bloom",
    salon: "luna-bloom",
    anos: 0.5,
    anosTexto: "6 meses en este local",
    rentableMeses: 3,
    rentableTexto: "3 meses",
    artesanal: false,
    cargo: "Dueña",
    motivo: "Ubicación estratégica",
    motivoTexto: "Un lugar tranquilo y estratégico",
    difusion: ["Redes sociales", "Recomendaciones"],
    exito: "Éxito: constancia y esfuerzo. Fracaso: la mala práctica",
    plan: "Otra sucursal",
    planTexto: "Mucho más amplio, con 3 sucursales",
    conoceBeneficios: false,
  },
];

export const encuestaDe = (slug: string) =>
  encuestas.find((e) => e.salon === slug);

export function contar<K extends string>(valores: K[]) {
  const m = new Map<K, number>();
  for (const v of valores) m.set(v, (m.get(v) ?? 0) + 1);
  return [...m]
    .map(([nombre, total]) => ({ nombre, total }))
    .sort((a, b) => b.total - a.total);
}

export function mediana(xs: number[]) {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
