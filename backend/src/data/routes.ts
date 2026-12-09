import type { Stop } from "./rutivaData.js";

export type RouteCategory =
  | "cultura"
  | "naturaleza"
  | "playas"
  | "gastronomia"
  | "motero"
  | "turismo"
  | "publico";

export type RouteMode =
  | "Motero"
  | "Auto"
  | "Caminante"
  | "Turismo"
  | "Transporte público";

export interface RouteCost {
  transport: number;
  guide: number;
  lunch: number;
  total: number;
}

export interface RouteDetail {
  stops: Stop[];
  cost: RouteCost;
  notes: string[];
}

export interface Route {
  slug: string;
  name: string;
  category: RouteCategory;
  mode: RouteMode;
  duration: string;
  durationBucket: "1–2 h" | "Medio día" | "Día completo";
  price: string;
  priceValue: number;
  rating: number;
  reviews: number;
  stops: number;
  description: string;
  image: string;
  alt: string;
  tags: string[];
  featured?: boolean;
}

export const ROUTES: Route[] = [
  {
    slug: "aventura-cultural-catacaos",
    name: "Aventura Cultural en Catacaos",
    category: "cultura",
    mode: "Motero",
    duration: "6 h",
    durationBucket: "Medio día",
    price: "S/ 67 aprox.",
    priceValue: 67,
    rating: 4.8,
    reviews: 124,
    stops: 4,
    description:
      "Plaza, taller de filigrana, almuerzo y el complejo arqueológico Narihualá en un recorrido curado.",
    image: "/images/rutiva/route-cathedral.jpg",
    alt: "Catedral de Catacaos bajo cielo soleado",
    tags: ["Cultura", "Catacaos", "Filigrana", "Fotografía"],
    featured: true,
  },
  {
    slug: "catarata-morropon",
    name: "Catarata Escondida de Morropón",
    category: "naturaleza",
    mode: "Auto",
    duration: "5 h",
    durationBucket: "Medio día",
    price: "S/ 95 aprox.",
    priceValue: 95,
    rating: 4.9,
    reviews: 98,
    stops: 3,
    description:
      "Salida temprana, caminata a la catarata y almuerzo local en Morropón.",
    image: "/images/rutiva/album-catarata.jpg",
    alt: "Catarata en la sierra de Piura",
    tags: ["Naturaleza", "Caminata", "Morropón", "Fotografía"],
  },
  {
    slug: "ruta-chabe",
    name: "Ruta del Chabé",
    category: "naturaleza",
    mode: "Caminante",
    duration: "3 h",
    durationBucket: "Medio día",
    price: "Gratis",
    priceValue: 0,
    rating: 4.7,
    reviews: 61,
    stops: 3,
    description:
      "Un paseo por el valle con paradas para fotos, descanso y conversación con la zona.",
    image: "/images/rutiva/naturaleza.jpg",
    alt: "Cerro y paisaje natural de Piura",
    tags: ["Naturaleza", "Caminata", "Aventura", "Atardecer"],
  },
  {
    slug: "playas-verloren",
    name: "Playas de Verloren al atardecer",
    category: "playas",
    mode: "Turismo",
    duration: "4 h",
    durationBucket: "Medio día",
    price: "S/ 45 aprox.",
    priceValue: 45,
    rating: 4.8,
    reviews: 154,
    stops: 3,
    description:
      "Llegada, caminata costera y atardecer junto al mar con transporte organizado.",
    image: "/images/rutiva/playas.jpg",
    alt: "Playa de Verloren con el mar y el cielo abierto",
    tags: ["Playas", "Aventura", "Atardecer", "Fotografía"],
  },
  {
    slug: "ceramica-cafe-catacaos",
    name: "Cerámica y Café en Catacaos",
    category: "gastronomia",
    mode: "Auto",
    duration: "4 h",
    durationBucket: "Medio día",
    price: "S/ 55 aprox.",
    priceValue: 55,
    rating: 4.8,
    reviews: 88,
    stops: 4,
    description:
      "Taller de cerámica, almuerzo y café en un recorrido artesanal por Catacaos.",
    image: "/images/rutiva/album-iglesia.jpg",
    alt: "Casona histórica de Piura",
    tags: ["Gastronomía", "Cultura", "Catacaos", "Fotografía"],
  },
  {
    slug: "ruta-motor-costa",
    name: "Ruta del Motor por la costa",
    category: "motero",
    mode: "Motero",
    duration: "Día completo",
    durationBucket: "Día completo",
    price: "S/ 180 aprox.",
    priceValue: 180,
    rating: 4.9,
    reviews: 142,
    stops: 5,
    description:
      "Miradores, almuerzo, playa y regreso por la carretera costera con paradas programadas.",
    image: "/images/rutiva/motero.jpg",
    alt: "Motociclista en una ruta costera",
    tags: ["Motero", "Ruta", "Aventura", "Costera"],
  },
];

export const ROUTE_DETAIL: Record<string, RouteDetail> = {
  "aventura-cultural-catacaos": {
    stops: [
      {
        time: "09:00",
        name: "Plaza de Armas de Catacaos",
        note: "Revisa el mapa y elige el orden.",
      },
      {
        time: "10:30",
        name: "Taller de Filigrana",
        note: "Conoce la técnica y compra una pieza.",
      },
      {
        time: "12:30",
        name: "Almuerzo típico",
        note: "Picantería cerca del centro.",
      },
      {
        time: "14:30",
        name: "Complejo Arqueológico Narihualá",
        note: "Visita y fotos; lleva calzado cómodo.",
      },
    ],
    cost: { transport: 25, guide: 30, lunch: 12, total: 67 },
    notes: [
      "Los horarios de talleres pueden cambiar; confirma antes de salir.",
      "Lleva agua, protección solar y ropa cómoda.",
      "El precio es una estimación y puede variar según el transporte.",
    ],
  },
  "catarata-morropon": {
    stops: [
      {
        time: "08:00",
        name: "Salida temprana",
        note: "Evita el calor del mediodía.",
      },
      {
        time: "10:30",
        name: "Caminata a la catarata",
        note: "Calzado adecuado y agua suficiente.",
      },
      {
        time: "13:00",
        name: "Almuerzo en Morropón",
        note: "Prueba la comida local.",
      },
    ],
    cost: { transport: 55, guide: 20, lunch: 20, total: 95 },
    notes: [
      "El estado del camino puede afectar el tiempo de llegada.",
      "No te acerques a las rocas muy cerca del agua.",
      "El precio es una estimación de transporte, guía y almuerzo.",
    ],
  },
  "ruta-chabe": {
    stops: [
      {
        time: "09:00",
        name: "Inicio en La Arena",
        note: "Revisa el mapa y la ruta.",
      },
      {
        time: "10:00",
        name: "Mirador del Chabé",
        note: "Parada para fotos y descanso.",
      },
      {
        time: "12:00",
        name: "Regreso",
        note: "Lleva agua y calzado para la caminata.",
      },
    ],
    cost: { transport: 0, guide: 0, lunch: 0, total: 0 },
    notes: [
      "La ruta es gratuita, pero puede tener costos opcionales.",
      "Consulta el estado del camino antes de salir.",
      "Es un recorrido moderado; ve con alguien si es tu primera vez.",
    ],
  },
  "playas-verloren": {
    stops: [
      {
        time: "15:00",
        name: "Llegada a la playa",
        note: "Busca sombra y agua.",
      },
      {
        time: "16:00",
        name: "Caminata costera",
        note: "Lleva calzado para la arena.",
      },
      {
        time: "18:30",
        name: "Atardecer",
        note: "La mejor hora para quedarse.",
      },
    ],
    cost: { transport: 30, guide: 0, lunch: 15, total: 45 },
    notes: [
      "El transporte público llega con poca frecuencia.",
      "Lleva protección solar, agua y un elemento seco para el móvil.",
      "El precio es una estimación de transporte y una parada de almuerzo.",
    ],
  },
  "ceramica-cafe-catacaos": {
    stops: [
      {
        time: "10:00",
        name: "Taller de cerámica",
        note: "Aprende una técnica y lleva tu pieza.",
      },
      {
        time: "12:00",
        name: "Almuerzo",
        note: "Prueba la comida local.",
      },
      {
        time: "14:00",
        name: "Café y recorrido",
        note: "Descansa y observa el centro.",
      },
    ],
    cost: { transport: 25, guide: 15, lunch: 15, total: 55 },
    notes: [
      "El taller puede requerir reserva previa.",
      "Confirma los horarios del taller y el restaurante.",
      "El precio es una estimación de transporte, taller y almuerzo.",
    ],
  },
  "ruta-motor-costa": {
    stops: [
      {
        time: "08:00",
        name: "Salida",
        note: "Revisa clima, vía y equipo.",
      },
      {
        time: "10:00",
        name: "Mirador",
        note: "Parada corta y fotos.",
      },
      {
        time: "13:00",
        name: "Almuerzo",
        note: "Lleva suficiente agua.",
      },
      {
        time: "16:00",
        name: "Playa",
        note: "Descansa y cambia de ropa.",
      },
      {
        time: "18:00",
        name: "Regreso",
        note: "Llega con margen para la noche.",
      },
    ],
    cost: { transport: 90, guide: 60, lunch: 30, total: 180 },
    notes: [
      "Requiere experiencia y equipo de protección.",
      "Revisa el estado del asfalto y la señalización.",
      "El precio es una estimación de transporte, guía y almuerzo.",
    ],
  },
};
