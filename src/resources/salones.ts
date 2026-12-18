export type Fruta =
  | "guaytambo"
  | "manzana"
  | "berenjena"
  | "guaba"
  | "mora"
  | "uva"
  | "pera"
  | "claudia";

export type Salon = {
  slug: string;
  nombre: string;
  /** Fruta que lo representa: sale del nombre de su calle. */
  fruta: Fruta;
  calle: string;
  /** Barrio; si falta, Ficoa. */
  barrio?: string;
  lat: number;
  lng: number;
  /** Campos opcionales: si faltan, la página simplemente no los muestra. */
  descripcion?: string;
  /** Qué parte de la portada se ve al recortarla (object-position de CSS). */
  encuadre?: string;
  /** Para la portada que no es una foto de la entrada, o que no es nuestra. */
  foto?: {
    /** Texto alternativo; si falta, «Entrada de <nombre>». */
    descripcion?: string;
    /** Crédito que se muestra sobre la foto. */
    credito?: string;
  };
  servicios?: string[];
  telefono?: string;
  whatsapp?: string; // solo dígitos con código de país, ej. 593991234567
  instagram?: string; // usuario sin @
  horario?: { horas: string; dias: string };
  /** Valoración en Google Maps. */
  valoracion?: { nota: number; resenas: number };
  /** true = datos de un directorio de internet, sin confirmar con el local. */
  porConfirmar?: boolean;
};

/**
 * Para añadir un salón: copia un bloque, cambia los datos y crea la carpeta
 * public/fotos/<slug>/ con sus fotos. Todo lo demás se actualiza solo.
 */
export const salones: Salon[] = [
  {
    slug: "amelia",
    nombre: "Amelia",
    descripcion: "Peluquería unisex",
    fruta: "guaytambo",
    calle: "Av. Los Guaytambos",
    servicios: [
      "Cortes para damas, caballeros y niños",
      "Asesoría de imagen",
      "Pedicura tradicional y semipermanente",
      "Estética de uñas",
      "Cejas y pestañas",
      "Quiropodia y reflexología podal",
    ],
    telefono: "+593 98 782 3271",
    whatsapp: "593987823271",
    lat: -1.240836,
    lng: -78.635651,
  },
  {
    slug: "nicols",
    nombre: "Nicol's",
    encuadre: "0% 50%",
    fruta: "guaytambo",
    calle: "Av. Los Guaytambos",
    lat: -1.241153,
    lng: -78.635857,
  },
  {
    slug: "antonio-blanco",
    nombre: "Antonio Blanco",
    descripcion: "Peluquería",
    encuadre: "50% 55%",
    fruta: "manzana",
    calle: "Av. Los Guaytambos, junto a Las Manzanas",
    lat: -1.240453,
    lng: -78.635834,
    servicios: [
      "Cortes para damas, caballeros y niños",
      "Cepillados y ondulados",
      "Tintes y mechas",
      "Alisado permanente con bótox capilar",
      "Manicura, pedicura y diseño de uñas",
      "Masajes de manos",
      "Depilación con hilo",
    ],
    telefono: "+593 3 242 3231",
    whatsapp: "593984187090",
    valoracion: { nota: 4.8, resenas: 72 },
  },
  {
    slug: "eve-linda",
    nombre: "Eve Linda",
    encuadre: "0% 50%",
    descripcion: "Estudio de uñas",
    fruta: "berenjena",
    calle: "Av. Rodrigo Pachano 14-28 y Las Berenjenas",
    servicios: [
      "Manicura",
      "Pedicura",
      "Uñas de gel permanente",
      "Diseño de uñas",
    ],
    horario: { horas: "9:00–19:00", dias: "lunes a sábado, con cita" },
    telefono: "+593 99 504 9848",
    whatsapp: "593995049848",
    instagram: "evelindanailstudio",
    lat: -1.234687,
    lng: -78.632591,
  },
  {
    slug: "magus",
    nombre: "Magus",
    descripcion: "Peluquería y maquillaje",
    // Calle sin nombre de fruta: los cuatro de la Luis A. Martínez llevan frutas de la sierra distintas.
    fruta: "mora",
    calle: "Luis A. Martínez y Cuenca",
    barrio: "Cashapamba",
    servicios: [
      "Cortes con estilo",
      "Peinados",
      "Ondas permanentes",
      "Tintes, mechas y balayage",
      "Keratina",
      "Maquillaje",
      "Depilación",
      "Manicura y pedicura",
    ],
    telefono: "+593 99 277 4744",
    whatsapp: "593992774744",
    lat: -1.239256,
    lng: -78.629126,
  },
  {
    slug: "zenda",
    nombre: "Zenda",
    // Calle sin nombre de fruta: los cuatro de la Luis A. Martínez llevan frutas de la sierra distintas. A dos casas de Studio Gaby.
    fruta: "uva",
    calle: "Luis A. Martínez",
    barrio: "Cashapamba",
    encuadre: "50% 30%",
    foto: {
      descripcion:
        "Una estilista con dos clientas de cabello largo, en el salón",
    },
    lat: -1.2402763,
    lng: -78.6284383,
  },
  {
    slug: "studio-gaby",
    nombre: "Studio Gaby",
    // Calle sin nombre de fruta: los cuatro de la Luis A. Martínez llevan frutas de la sierra distintas.
    fruta: "pera",
    calle: "Luis A. Martínez",
    barrio: "Cashapamba",
    encuadre: "50% 28%",
    lat: -1.2403119,
    lng: -78.6283857,
  },
  {
    slug: "cebra",
    nombre: "Peluquería Cebra",
    descripcion: "Peluquería",
    // Calle sin nombre de fruta: los cuatro de la Luis A. Martínez llevan frutas de la sierra distintas.
    fruta: "claudia",
    calle: "Luis A. Martínez",
    barrio: "Cashapamba",
    lat: -1.239708,
    lng: -78.628837,
  },
  {
    slug: "luna-bloom",
    nombre: "Luna Bloom",
    fruta: "guaytambo",
    calle: "Av. Los Guaytambos y Montalvo",
    encuadre: "72% 50%",
    foto: {
      descripcion:
        "Frente del edificio de Luna Bloom, junto a la cafetería El Espigal",
      // Captura de Street View: Google pide que el crédito se vea.
      credito: "Imagen: Google Street View",
    },
    lat: -1.2379488,
    lng: -78.6336821,
  },
  {
    slug: "trucco",
    nombre: "Trucco",
    descripcion: "Salón de belleza",
    fruta: "guaba",
    calle: "Las Guabas",
    lat: -1.2404062,
    lng: -78.6360486,
  },
  {
    slug: "alma-nova",
    nombre: "Alma Nova",
    fruta: "guaytambo",
    // En el mismo edificio que Luna Bloom, local de al lado (confirmado por el grupo).
    calle: "Av. Los Guaytambos y Montalvo",
    lat: -1.2378309,
    lng: -78.6336488,
  },
];
