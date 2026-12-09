export type FavoriteType = "destino" | "ruta" | "negocio" | "album";

export interface Favorite {
  id: string;
  type: FavoriteType;
  title: string;
  detail: string;
  location: string;
  image: string;
  alt: string;
  meta: string;
  rating?: number;
  reviews?: number;
  addedAt: number;
  href: string;
}

export const FAVORITES: Favorite[] = [
  {
    id: "f1",
    type: "destino",
    title: "Catarata Escondida de Morropón",
    detail: "Morropón, Piura",
    location: "Morropón",
    image: "/images/rutiva/album-catarata.jpg",
    alt: "Catarata en la sierra de Piura",
    meta: "4.9 · 98 · S/ 95 aprox.",
    rating: 4.9,
    reviews: 98,
    addedAt: 8,
    href: "/destinos/catarata-morropon",
  },
  {
    id: "f2",
    type: "ruta",
    title: "Aventura Cultural en Catacaos",
    detail: "Catacaos · 6 h · Motero",
    location: "Catacaos",
    image: "/images/rutiva/route-cathedral.jpg",
    alt: "Catedral de Catacaos bajo cielo soleado",
    meta: "4.8 · 124 · S/ 67 aprox.",
    rating: 4.8,
    reviews: 124,
    addedAt: 7,
    href: "/planificador?destino=aventura-cultural-catacaos",
  },
  {
    id: "f3",
    type: "negocio",
    title: "Tarapacá Centro",
    detail: "Restaurante · Piura centro",
    location: "Piura centro",
    image: "/images/rutiva/gastronomia.jpg",
    alt: "Plato típico piurano en un restaurante",
    meta: "4.9 · 310 · S/ 60–120",
    rating: 4.9,
    reviews: 310,
    addedAt: 6,
    href: "/empresas/tarapaca-centro",
  },
  {
    id: "f4",
    type: "album",
    title: "Costa y ciudad",
    detail: "Piura y Verloren · Oct 2026",
    location: "Costa y ciudad",
    image: "/images/rutiva/album-costa.jpg",
    alt: "Portada del álbum Costa y ciudad",
    meta: "6 fotos · 3 lugares",
    addedAt: 5,
    href: "/album",
  },
  {
    id: "f5",
    type: "destino",
    title: "Playas de Verloren",
    detail: "La Arena, Piura",
    location: "La Arena",
    image: "/images/rutiva/playas.jpg",
    alt: "Playa de Verloren con el mar y el cielo abierto",
    meta: "4.8 · 154 · S/ 25",
    rating: 4.8,
    reviews: 154,
    addedAt: 4,
    href: "/destinos/playas-verloren",
  },
  {
    id: "f6",
    type: "negocio",
    title: "Turismo Chacal",
    detail: "Operador turístico · Piura",
    location: "Piura",
    image: "/images/rutiva/naturaleza.jpg",
    alt: "Paisaje natural de Piura",
    meta: "4.8 · 96 · S/ 150–350",
    rating: 4.8,
    reviews: 96,
    addedAt: 3,
    href: "/empresas/turismo-chacal",
  },
  {
    id: "f7",
    type: "album",
    title: "Sierra de Morropón",
    detail: "Caminata y catarata · Sep 2026",
    location: "Morropón",
    image: "/images/rutiva/naturaleza.jpg",
    alt: "Paisaje natural de la sierra de Piura",
    meta: "5 fotos · 2 lugares",
    addedAt: 2,
    href: "/album",
  },
  {
    id: "f8",
    type: "ruta",
    title: "Cerámica y Café en Catacaos",
    detail: "Catacaos · 4 h · Auto",
    location: "Catacaos",
    image: "/images/rutiva/album-iglesia.jpg",
    alt: "Casona histórica de Piura",
    meta: "4.8 · 88 · S/ 55 aprox.",
    rating: 4.8,
    reviews: 88,
    addedAt: 1,
    href: "/planificador?destino=ceramica-cafe-catacaos",
  },
];
