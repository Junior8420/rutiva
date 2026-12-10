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
  {"slug": "piura-centro-catacaos-narihuala", "name": "Piura centro, Catacaos y Narihualá", "category": "cultura", "mode": "Turismo", "duration": "6 h", "durationBucket": "Medio día", "price": "Gratis", "priceValue": 0, "rating": 0, "reviews": 0, "stops": 5, "description": "Un día para recorrer a pie el centro histórico de Piura, bajar a Catacaos a comprar filigrana y seguir a la huaca tallán de Narihualá.", "image": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Plaza_de_Armas_de_Piura.jpg", "alt": "Plaza de Armas de Piura", "tags": ["Cultura", "Ruta"], "featured": false},
  {"slug": "corredor-playas-talara", "name": "Corredor de playas de Talara", "category": "playas", "mode": "Auto", "duration": "10 h", "durationBucket": "Día completo", "price": "Gratis", "priceValue": 0, "rating": 0, "reviews": 0, "stops": 5, "description": "Un día de carretera por la costa: Máncora, Vichayito, Punta Veleros, Los Órganos y El Ñuro, con paradas de playa y snorkel.", "image": "https://upload.wikimedia.org/wikipedia/commons/c/ce/M%C3%A1ncora_Beach.jpg", "alt": "Máncora", "tags": ["Playas", "Ruta"], "featured": false},
  {"slug": "colan-paita", "name": "Colán y Paita", "category": "playas", "mode": "Turismo", "duration": "6 h", "durationBucket": "Medio día", "price": "Gratis", "priceValue": 0, "rating": 0, "reviews": 0, "stops": 4, "description": "Una escapada al sur de Piura para combinar la playa de Colán, la iglesia de San Lucas y el puerto histórico de Paita, con opción de Isla Foca.", "image": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Col%C3%A1n.jpg", "alt": "Colán", "tags": ["Playas", "Ruta"], "featured": false},
  {"slug": "sierra-ayabaca", "name": "Sierra de Ayabaca", "category": "cultura", "mode": "Auto", "duration": "12 h", "durationBucket": "Día completo", "price": "Gratis", "priceValue": 0, "rating": 0, "reviews": 0, "stops": 3, "description": "Una ida y vuelta larga a la sierra piurana para conocer Ayabaca, la ciudadela de Aypate y la devoción del Señor Cautivo.", "image": "https://upload.wikimedia.org/wikipedia/commons/a/a7/AyabacaTown.jpg", "alt": "Ayabaca", "tags": ["Cultura", "Ruta"], "featured": false}
];

export const ROUTE_DETAIL: Record<string, RouteDetail> = {
  "piura-centro-catacaos-narihuala": {
    stops: [{"time": "", "name": "Plaza de Armas de Piura"}, {"time": "", "name": "Catedral de Piura"}, {"time": "", "name": "Casa Museo Almirante Miguel Grau"}, {"time": "", "name": "Catacaos (Calle Comercio)"}, {"time": "", "name": "Huaca Narihualá"}],
    cost: { transport: 0, guide: 0, lunch: 0, total: 0 },
    notes: ["El centro de Piura se recorre a pie; para Catacaos y Narihualá usa taxi o colectivo y acuerda el precio antes de subir, porque no hay taxímetro.", "Confirma el horario del museo de Narihualá antes de ir: cerró por lluvias y reabrió el 5 de enero de 2024.", "Lleva agua, sombrero y protector solar; el centro es plano pero caluroso casi todo el año."],
  },
  "corredor-playas-talara": {
    stops: [{"time": "", "name": "Máncora"}, {"time": "", "name": "Vichayito"}, {"time": "", "name": "Punta Veleros"}, {"time": "", "name": "Los Órganos"}, {"time": "", "name": "El Ñuro"}],
    cost: { transport: 0, guide: 0, lunch: 0, total: 0 },
    notes: ["Sal temprano desde Máncora y evita conducir de noche: la Antigua Panamericana tiene tramos desviados y poca iluminación.", "En temporada, el tour de ballenas sale del muelle de Los Órganos a las 06:40; reserva con 24 horas de anticipación.", "En El Ñuro sigue las indicaciones de los guías para nadar con las tortugas y no molestar a las animales."],
  },
  "colan-paita": {
    stops: [{"time": "", "name": "Colán"}, {"time": "", "name": "Iglesia de San Lucas de Colán"}, {"time": "", "name": "Puerto de Paita"}, {"time": "", "name": "Isla Foca"}],
    cost: { transport: 0, guide: 0, lunch: 0, total: 0 },
    notes: ["Colán queda a unos 15 km al norte de Paita y a cerca de una hora de Piura; combina la mañana de playa con la visita a la iglesia.", "Desde La Islilla salen embarcaciones hacia Isla Foca para ver lobos marinos y pingüinos de Humboldt; confirma el estado del mar.", "En temporada de ballenas (julio-octubre) consulta por los paseos desde Paita o Los Órganos antes de embarcar."],
  },
  "sierra-ayabaca": {
    stops: [{"time": "", "name": "Ayabaca"}, {"time": "", "name": "Ciudadela de Aypate"}, {"time": "", "name": "Santuario del Señor Cautivo"}],
    cost: { transport: 0, guide: 0, lunch: 0, total: 0 },
    notes: ["Es una ruta de unas 5 horas cada sentido: sal muy temprano y lleva combustible, agua y ropa de abrigo para la altura.", "En octubre la peregrinación del Señor Cautivo atrae a miles de personas; reserva alojamiento con antelación.", "Consulta el clima de sierra y las condiciones de la carretera antes de salir."],
  }
};
