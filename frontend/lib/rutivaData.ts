import type { IconName } from "@/components/app/Icon";

export type Category = "cultura" | "gastronomia" | "playas" | "naturaleza" | "motero";

export const CATEGORY_META: Record<
  Category,
  { label: string; icon: IconName; className: string; image: string; description: string }
> = {
  cultura: {
    label: "Cultura",
    icon: "landmark",
    className: "bg-amber-vivid text-forest-deep",
    image: "/images/rutiva/cultura.jpg",
    description: "Historia, arquitectura y tradición de Piura.",
  },
  gastronomia: {
    label: "Gastronomía",
    icon: "utensils",
    className: "bg-amber-gold text-forest-deep",
    image: "/images/rutiva/gastronomia.jpg",
    description: "Sabores norteños, mercados y restaurantes.",
  },
  playas: {
    label: "Playas",
    icon: "sun",
    className: "bg-sky-accent text-forest-deep",
    image: "/images/rutiva/playas.jpg",
    description: "Mares, atardeceres y descanso junto al mar.",
  },
  naturaleza: {
    label: "Naturaleza",
    icon: "mountain",
    className: "bg-emerald-vivid text-on-primary",
    image: "/images/rutiva/naturaleza.jpg",
    description: "Cataratas, cerros y paisajes de sierra.",
  },
  motero: {
    label: "Modo Motero",
    icon: "motorcycle",
    className: "bg-purple-accent text-on-primary",
    image: "/images/rutiva/motero.jpg",
    description: "Rutas, paradas y aventura en dos ruedas.",
  },
};

export interface Stop {
  time: string;
  name: string;
  note?: string;
}

export interface Review {
  name: string;
  tone: number;
  rating: number;
  date: string;
  text: string;
}

export interface Destination {
  slug: string;
  name: string;
  category: Category;
  subtitle: string;
  location: string;
  image: string;
  alt: string;
  rating: number;
  reviews: number;
  duration: string;
  price: string;
  description: string;
  tags: string[];
  featured?: boolean;
}

export interface DestinationDetail {
  stops: Stop[];
  gallery: string[];
  reviews: Review[];
}

export interface Post {
  id: string;
  author: string;
  handle: string;
  avatarTone: number;
  image?: string;
  imageAlt?: string;
  text: string;
  location?: string;
  time: string;
  likes: number;
  comments: number;
  shares: number;
  tags: string[];
  kind: "explorador" | "comunidad";
  pinned?: boolean;
}

export interface Business {
  slug: string;
  name: string;
  type: string;
  category: Category | "servicio";
  image: string;
  alt: string;
  rating: number;
  reviews: number;
  price: string;
  address: string;
  hours: string;
  description: string;
  tags: string[];
  services: string[];
}

export interface Album {
  id: string;
  title: string;
  trip: string;
  date: string;
  cover: string;
  photos: string[];
}

export interface Sticker {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  unlocked: boolean;
  category: string;
}

export const DESTINOS: Destination[] = [
  {
    slug: "plaza-armas",
    name: "Plaza de Armas de Piura",
    category: "cultura",
    subtitle: "El corazón histórico de la ciudad",
    location: "Piura centro",
    image: "/images/rutiva/cultura.jpg",
    alt: "Plaza de Armas de Piura con arquitectura colonial",
    rating: 4.9,
    reviews: 214,
    duration: "1 h",
    price: "Gratis",
    description:
      "Camina por la plaza principal entre casonas coloridas, árboles y el reloj de la catedral. Es el mejor punto de partida para conocer el centro histórico y escuchar la vida de la ciudad.",
    tags: ["Cultura", "Historia", "A pie"],
    featured: true,
  },
  {
    slug: "catacaos-catedral",
    name: "Catedral de Catacaos",
    category: "cultura",
    subtitle: "Arquitectura y memoria del norte",
    location: "Catacaos, Piura",
    image: "/images/rutiva/route-cathedral.jpg",
    alt: "Catedral de Catacaos bajo cielo soleado",
    rating: 4.8,
    reviews: 124,
    duration: "2 h",
    price: "S/ 15",
    description:
      "Una de las imágenes más reconocibles de la región. Visita la fachada, el interior y los alrededores antes de moverte hacia los talleres de cerámica del pueblo.",
    tags: ["Cultura", "Catacaos", "Fotografía"],
  },
  {
    slug: "museo-grau",
    name: "Casa Museo Miguel Grau",
    category: "cultura",
    subtitle: "La vida de un héroe nacional",
    location: "Piura centro",
    image: "/images/rutiva/cultura.jpg",
    alt: "Casa museo colonial en Piura",
    rating: 4.7,
    reviews: 86,
    duration: "1 h",
    price: "S/ 10",
    description:
      "Un recorrido por objetos, documentos y espacios que cuentan la historia del marino y militar peruano. Ideal si te interesa la historia local sin perder el ritmo de la ciudad.",
    tags: ["Museo", "Historia", "Familia"],
  },
  {
    slug: "playas-verloren",
    name: "Playas de Verloren",
    category: "playas",
    subtitle: "Mar tranquilo y atardeceres largos",
    location: "La Arena, Piura",
    image: "/images/rutiva/playas.jpg",
    alt: "Playa de Verloren con el mar y el cielo abierto",
    rating: 4.8,
    reviews: 154,
    duration: "3 h",
    price: "S/ 25",
    description:
      "Una playa tranquila para caminar, tomar el sol y disfrutar del atardecer. Lleva protección solar, agua y calzado para la arena; el transporte público llega con poca frecuencia.",
    tags: ["Playas", "Aventura", "Atardecer"],
  },
  {
    slug: "catarata-morropon",
    name: "Catarata Escondida de Morropón",
    category: "naturaleza",
    subtitle: "Aguas frescas en la sierra",
    location: "Morropón, Piura",
    image: "/images/rutiva/album-catarata.jpg",
    alt: "Catarata en la sierra de Piura",
    rating: 4.9,
    reviews: 98,
    duration: "4 h",
    price: "S/ 67",
    description:
      "Una caminata con paisajes cambiando desde el tráfico hasta el verde. Lleva calzado de caminata, agua y protección; el acceso puede depender del estado del camino.",
    tags: ["Naturaleza", "Caminata", "Fotografía"],
    featured: true,
  },
  {
    slug: "cerro-culan",
    name: "Cerro Culán",
    category: "naturaleza",
    subtitle: "Vistas abiertas sobre el valle",
    location: "La Arena, Piura",
    image: "/images/rutiva/naturaleza.jpg",
    alt: "Cerro y paisaje natural de Piura",
    rating: 4.7,
    reviews: 72,
    duration: "5 h",
    price: "S/ 40",
    description:
      "Una salida para quienes prefieren el aire libre y las miradores. El recorrido es moderado; mejor ir temprano y evitar horas de mucho sol.",
    tags: ["Naturaleza", "Senderismo", "Atardecer"],
  },
  {
    slug: "tarapaca-centro",
    name: "Tarapacá Centro",
    category: "gastronomia",
    subtitle: "Cocina norteña en el centro",
    location: "Piura centro",
    image: "/images/rutiva/gastronomia.jpg",
    alt: "Plato típico piurano en un restaurante",
    rating: 4.9,
    reviews: 310,
    duration: "1 h 30",
    price: "S/ 85",
    description:
      "Una parada gastronómica para probar platos criollos y norteños. Pide la recomendación del día y revisa los horarios antes de ir, sobre todo en fin de semana.",
    tags: ["Comida", "Restaurante", "Norteño"],
  },
  {
    slug: "ruta-costera",
    name: "Ruta Costera Verloren",
    category: "motero",
    subtitle: "Aventura en dos ruedas",
    location: "Carretera PI-34",
    image: "/images/rutiva/motero.jpg",
    alt: "Motociclista en una ruta costera",
    rating: 4.9,
    reviews: 201,
    duration: "6 h",
    price: "S/ 120",
    description:
      "Un recorrido pensado para moto con paradas en miradores y alimentadores. Revisa el clima, el estado de la vía y lleva equipo de protección.",
    tags: ["Moto", "Ruta", "Aventura"],
  },
  {
    slug: "casona-grau",
    name: "Casona de los Grau",
    category: "cultura",
    subtitle: "Arquitectura y historia vivencias",
    location: "Piura centro",
    image: "/images/rutiva/album-iglesia.jpg",
    alt: "Casona histórica de Piura",
    rating: 4.8,
    reviews: 64,
    duration: "1 h",
    price: "S/ 12",
    description:
      "Una casona que muestra la vida doméstica y los espacios de una familia piurana. La visita es breve, pero muy recomendable si te gusta la arquitectura.",
    tags: ["Cultura", "Arquitectura", "Historia"],
  },
  {
    slug: "menu-piura",
    name: "Menú del día en el centro",
    category: "gastronomia",
    subtitle: "Comida popular y buen precio",
    location: "Piura centro",
    image: "/images/rutiva/gastronomia.jpg",
    alt: "Menú del día en un restaurante piurano",
    rating: 4.7,
    reviews: 142,
    duration: "1 h",
    price: "S/ 25",
    description:
      "Una opción práctica para comer sin prisas. Los menús cambian según el día; pregunta por el plato del chef y las porciones.",
    tags: ["Comida", "Presupuesto", "Local"],
  },
];

export const DESTINATION_DETAIL: Record<string, DestinationDetail> = {
  "plaza-armas": {
    stops: [
      { time: "09:00", name: "Llegada a la plaza", note: "Revisa el mapa y elige el recorrido." },
      { time: "09:30", name: "Catedral y arquitectura", note: "Tiempo libre para fotos." },
      { time: "10:30", name: "Café en el centro", note: "Descansa y vuelve a la calle." },
    ],
    gallery: [
      "/images/rutiva/cultura.jpg",
      "/images/rutiva/album-iglesia.jpg",
      "/images/rutiva/hero.jpg",
    ],
    reviews: [
      { name: "Ana Torres", tone: 0, rating: 5, date: "12 nov 2026", text: "Un lugar perfecto para empezar el día. Muy bien ubicado y con buena luz para fotos." },
      { name: "Marcos Vela", tone: 1, rating: 5, date: "03 nov 2026", text: "La plaza está llena de vida. Recomiendo ir temprano para evitar el calor." },
      { name: "Sofía Ríos", tone: 2, rating: 4, date: "21 oct 2026", text: "Bien para una caminata corta. Los alrededores son ideales para combinaciones." },
    ],
  },
  "catacaos-catedral": {
    stops: [
      { time: "09:00", name: "Catedral", note: "Visita exterior e interior." },
      { time: "10:30", name: "Talleres de cerámica", note: "Conoce la tradición local." },
      { time: "12:00", name: "Parada en el centro", note: "Almuerzo cerca." },
    ],
    gallery: [
      "/images/rutiva/route-cathedral.jpg",
      "/images/rutiva/cultura.jpg",
      "/images/rutiva/album-costa.jpg",
    ],
    reviews: [
      { name: "Jorge Paredes", tone: 3, rating: 5, date: "18 nov 2026", text: "La catedral es imponente. La combinación con los talleres es muy completa." },
      { name: "Lucía Mamani", tone: 4, rating: 5, date: "07 nov 2026", text: "Llegamos temprano y hubo menos gente. Recomendado." },
      { name: "Andrés Córdova", tone: 0, rating: 4, date: "29 oct 2026", text: "Bonita visita. El precio es accesible y la ubicación céntrica." },
    ],
  },
  "museo-grau": {
    stops: [
      { time: "10:00", name: "Recepción", note: "Entrada y material de visita." },
      { time: "10:30", name: "Recorrido por la casa", note: "Ocupa unas 40 minutos." },
      { time: "11:15", name: "Preguntas y café", note: "Zona de descanso." },
    ],
    gallery: [
      "/images/rutiva/cultura.jpg",
      "/images/rutiva/album-iglesia.jpg",
      "/images/rutiva/route-cathedral.jpg",
    ],
    reviews: [
      { name: "Camila Núñez", tone: 1, rating: 5, date: "09 nov 2026", text: "La visita es muy didáctica. Ideal para ir con familia." },
      { name: "Tomas Rea", tone: 2, rating: 4, date: "15 oct 2026", text: "Poca gente y buen detalle. Lleva calzado cómodo." },
    ],
  },
  "playas-verloren": {
    stops: [
      { time: "10:00", name: "Llegada a la playa", note: "Busca sombra y agua." },
      { time: "11:00", name: "Caminata costera", note: "Lleva calzado para la arena." },
      { time: "16:00", name: "Atardecer", note: "La mejor hora para quedarse." },
    ],
    gallery: [
      "/images/rutiva/playas.jpg",
      "/images/rutiva/album-costa.jpg",
      "/images/rutiva/hero.jpg",
    ],
    reviews: [
      { name: "Ana Torres", tone: 0, rating: 5, date: "20 nov 2026", text: "El atardecer es increíble. Lleva protección solar y agua." },
      { name: "Marcos Vela", tone: 1, rating: 4, date: "11 nov 2026", text: "Tranquila y bien para descansar. El transporte es limitado." },
    ],
  },
  "catarata-morropon": {
    stops: [
      { time: "08:00", name: "Salida temprana", note: "Evita el calor del mediodía." },
      { time: "10:30", name: "Caminata a la catarata", note: "Calzado adecuado." },
      { time: "13:00", name: "Almuerzo en Morropón", note: "Prueba la comida local." },
    ],
    gallery: [
      "/images/rutiva/album-catarata.jpg",
      "/images/rutiva/naturaleza.jpg",
      "/images/rutiva/playas.jpg",
    ],
    reviews: [
      { name: "Sofía Ríos", tone: 2, rating: 5, date: "25 nov 2026", text: "La caminata es placentera. Lleva agua y no te acerques a las rocas muy cerca del agua." },
      { name: "Jorge Paredes", tone: 3, rating: 5, date: "14 nov 2026", text: "Vista increíble. Conviene ir con alguien que conozca el trayecto." },
    ],
  },
  "cerro-culan": {
    stops: [
      { time: "07:30", name: "Inicio del recorrido", note: "Salida temprana." },
      { time: "10:00", name: "Mirador superior", note: "Descansa y toma fotos." },
      { time: "13:00", name: "Regreso", note: "Lleva suficiente agua." },
    ],
    gallery: [
      "/images/rutiva/naturaleza.jpg",
      "/images/rutiva/album-catarata.jpg",
      "/images/rutiva/album-iglesia.jpg",
    ],
    reviews: [
      { name: "Lucía Mamani", tone: 4, rating: 5, date: "02 nov 2026", text: "Las vistas valen la pena. El camino no es muy técnico, pero requiere esfuerzo." },
      { name: "Andrés Córdova", tone: 0, rating: 4, date: "28 oct 2026", text: "Buena actividad al aire libre. Ve temprano para evitar el sol." },
    ],
  },
  "tarapaca-centro": {
    stops: [
      { time: "13:00", name: "Llegada", note: "Revisa el menú del día." },
      { time: "14:00", name: "Pedido recomendado", note: "Pregunta por el plato del chef." },
      { time: "15:00", name: "Paseo por el centro", note: "Combina con la plaza." },
    ],
    gallery: [
      "/images/rutiva/gastronomia.jpg",
      "/images/rutiva/album-iglesia.jpg",
      "/images/rutiva/cultura.jpg",
    ],
    reviews: [
      { name: "Camila Núñez", tone: 1, rating: 5, date: "16 nov 2026", text: "La comida fue rica y la atención amable. Ideal para una comida familiar." },
      { name: "Tomas Rea", tone: 2, rating: 5, date: "04 nov 2026", text: "Probé el plato del día. Buen precio y buen sabor." },
    ],
  },
  "ruta-costera": {
    stops: [
      { time: "08:00", name: "Salida en moto", note: "Revisa el clima y la vía." },
      { time: "10:30", name: "Mirador", note: "Parada corta y fotos." },
      { time: "14:00", name: "Almuerzo", note: "Lleva suficiente agua." },
    ],
    gallery: [
      "/images/rutiva/motero.jpg",
      "/images/rutiva/playas.jpg",
      "/images/rutiva/album-costa.jpg",
    ],
    reviews: [
      { name: "Jorge Paredes", tone: 3, rating: 5, date: "19 nov 2026", text: "La ruta es emocionante. Usa equipo de protección y revisa el estado del asfalto." },
      { name: "Lucía Mamani", tone: 4, rating: 4, date: "08 nov 2026", text: "Buen recorrido, pero hay tramos con menos señalización." },
    ],
  },
  "casona-grau": {
    stops: [
      { time: "11:00", name: "Ingreso", note: "Recibe la guía." },
      { time: "11:30", name: "Recorrido por los espacios", note: "Duración aproximada." },
      { time: "12:15", name: "Preguntas", note: "Zona de descanso." },
    ],
    gallery: [
      "/images/rutiva/album-iglesia.jpg",
      "/images/rutiva/cultura.jpg",
      "/images/rutiva/route-cathedral.jpg",
    ],
    reviews: [
      { name: "Sofía Ríos", tone: 2, rating: 5, date: "21 nov 2026", text: "Muy bien cuidado y con buena narrativa. Recomendado para una visita corta." },
    ],
  },
  "menu-piura": {
    stops: [
      { time: "13:00", name: "Menú del día", note: "Pregunta por el disponible." },
      { time: "14:00", name: "Café", note: "Desayuno o merienda." },
    ],
    gallery: [
      "/images/rutiva/gastronomia.jpg",
      "/images/rutiva/album-iglesia.jpg",
      "/images/rutiva/cultura.jpg",
    ],
    reviews: [
      { name: "Camila Núñez", tone: 1, rating: 5, date: "10 nov 2026", text: "Buena relación precio-cantidad. Ideal para una comida rápida." },
      { name: "Tomas Rea", tone: 2, rating: 4, date: "30 oct 2026", text: "La comida cumple. Ve con antecedente, los sitios populares se llenan." },
    ],
  },
};

export const POSTS: Post[] = [
  {
    id: "p1",
    author: "Ana Torres",
    handle: "@ana.torres",
    avatarTone: 0,
    image: "/images/rutiva/album-catarata.jpg",
    imageAlt: "Catarata en la sierra de Piura",
    text: "Llegamos temprano a la catarata de Morropón y la caminata fue espectacular. El agua estaba refrescante y no había mucha gente. Si van, lleven calzado y mucha agua.",
    location: "Morropón, Piura",
    time: "2 h",
    likes: 128,
    comments: 14,
    shares: 6,
    tags: ["naturaleza", "caminata", "piura"],
    kind: "explorador",
  },
  {
    id: "p2",
    author: "Marcos Vela",
    handle: "@marcosvela",
    avatarTone: 1,
    image: "/images/rutiva/route-cathedral.jpg",
    imageAlt: "Catedral de Catacaos",
    text: "Combiné la catedral con los talleres de cerámica. Es un plan corto pero muy productivo para un día en Catacaos. Almuerzo después en el centro.",
    location: "Catacaos, Piura",
    time: "5 h",
    likes: 86,
    comments: 9,
    shares: 4,
    tags: ["cultura", "catacaos", "artesanía"],
    kind: "explorador",
  },
  {
    id: "p3",
    author: "Sofía Ríos",
    handle: "@sofiarios",
    avatarTone: 2,
    image: "/images/rutiva/playas.jpg",
    imageAlt: "Playa de Verloren",
    text: "El atardecer en Verloren es otra historia. Llegué con mi botella de agua y una manta. Recomiendo ir antes de las 4 pm para tener sombra.",
    location: "La Arena, Piura",
    time: "1 d",
    likes: 214,
    comments: 22,
    shares: 11,
    tags: ["playas", "atardecer", "descanso"],
    kind: "explorador",
  },
  {
    id: "p4",
    author: "Jorge Paredes",
    handle: "@jorgeparedes",
    avatarTone: 3,
    image: "/images/rutiva/motero.jpg",
    imageAlt: "Motociclista en una ruta",
    text: "Ruta costera en moto hoy. El tramo hacia el mirador está bien señalizado, pero lleva ropa de protección y revisa el clima antes de salir.",
    location: "Carretera PI-34",
    time: "3 h",
    likes: 97,
    comments: 18,
    shares: 8,
    tags: ["motero", "ruta", "aventura"],
    kind: "explorador",
  },
  {
    id: "p5",
    author: "Lucía Mamani",
    handle: "@luciamamani",
    avatarTone: 4,
    image: "/images/rutiva/gastronomia.jpg",
    imageAlt: "Plato típico piurano",
    text: "El menú del día en el centro es una buena opción para comer rico y sin gastar de más. Pregunta por el plato del chef; cambia según el día.",
    location: "Piura centro",
    time: "4 h",
    likes: 74,
    comments: 11,
    shares: 3,
    tags: ["gastronomia", "comida", "presupuesto"],
    kind: "explorador",
  },
  {
    id: "p6",
    author: "Andrés Córdova",
    handle: "@andres.cordova",
    avatarTone: 0,
    text: "Saludo a todos los que están planeando su primer viaje a Piura. La recomendación es empezar por el centro histórico a la mañana y dejar la sierra para otro día.",
    location: "Piura, Perú",
    time: "6 h",
    likes: 203,
    comments: 31,
    shares: 17,
    tags: ["comunidad", "consejos", "viaje"],
    kind: "comunidad",
    pinned: true,
  },
  {
    id: "p7",
    author: "Camila Núñez",
    handle: "@camilanunez",
    avatarTone: 1,
    image: "/images/rutiva/album-iglesia.jpg",
    imageAlt: "Iglesia colonial en el norte del Perú",
    text: "La casona de los Grau es más bonita de lo que parece. La visita es corta pero muy bien explicada. Ideal para combinar con el centro histórico.",
    location: "Piura centro",
    time: "8 h",
    likes: 65,
    comments: 7,
    shares: 2,
    tags: ["cultura", "museo", "arquitectura"],
    kind: "comunidad",
  },
  {
    id: "p8",
    author: "Tomas Rea",
    handle: "@tomasrea",
    avatarTone: 2,
    text: "Plan para un día completo: plaza a la mañana, museo después, comida en el centro y catarata al atardecer. No intentes todo; elige dos cosas y disfrútalas.",
    location: "Piura, Perú",
    time: "1 d",
    likes: 142,
    comments: 19,
    shares: 9,
    tags: ["planificador", "itinerario", "piura"],
    kind: "comunidad",
  },
];

export const BUSINESSES: Business[] = [
  {
    slug: "tarapaca-centro",
    name: "Tarapacá Centro",
    type: "Restaurante",
    category: "gastronomia",
    image: "/images/rutiva/gastronomia.jpg",
    alt: "Interior y platos de Tarapacá Centro",
    rating: 4.9,
    reviews: 310,
    price: "S/ 60–120",
    address: "Jr. San Martín 245, Piura",
    hours: "Lun–Sáb 8:00–22:00 · Dom 10:00–20:00",
    description: "Cocina criolla y norteña con platos del día, menús ejecutivos y una terraza para grupos pequeños.",
    tags: ["Comida", "Norteño", "Grupos"],
    services: ["Menú del día", "Cena", "Pedidos para grupos"],
  },
  {
    slug: "mototaxi-piura",
    name: "Mototaxi Piura",
    type: "Transporte",
    category: "motero",
    image: "/images/rutiva/motero.jpg",
    alt: "Mototaxi en la ciudad de Piura",
    rating: 4.7,
    reviews: 184,
    price: "S/ 8–25",
    address: "Zona central y urbes",
    hours: "24 h",
    description: "Transporte local con conductores de confianza. Ideal para moverte por la ciudad y combinar con rutas cortas.",
    tags: ["Transporte", "Ciudad", "Rápido"],
    services: ["Viajes urbanos", "Rutas cortas", "Transporte de equipaje"],
  },
  {
    slug: "turismo-chacal",
    name: "Turismo Chacal",
    type: "Operador turístico",
    category: "naturaleza",
    image: "/images/rutiva/naturaleza.jpg",
    alt: "Paisaje natural de Piura",
    rating: 4.8,
    reviews: 96,
    price: "S/ 150–350",
    address: "Calle Los Olivos 780, Piura",
    hours: "Lun–Dom 7:00–18:00",
    description: "Tours a Morropón, miradores y rutas de naturaleza con guías locales y transporte incluido.",
    tags: ["Tours", "Naturaleza", "Guía"],
    services: ["Tours a cataratas", "Miradores", "Transporte"],
  },
  {
    slug: "taller-arte",
    name: "Taller del Arte",
    type: "Taller artesanal",
    category: "cultura",
    image: "/images/rutiva/album-iglesia.jpg",
    alt: "Taller artesanal con piezas tradicionales",
    rating: 4.9,
    reviews: 72,
    price: "S/ 40–90",
    address: "Calle Las Flores 310, Catacaos",
    hours: "Mar–Sáb 10:00–19:00",
    description: "Talleres de cerámica y bordado para visitantes. Puedes aprender una técnica y llevarte tu pieza.",
    tags: ["Artesanía", "Taller", "Catacaos"],
    services: ["Taller de cerámica", "Bordado", "Compra de piezas"],
  },
  {
    slug: "hotel-arenales",
    name: "Hotel Arenales",
    type: "Alojamiento",
    category: "playas",
    image: "/images/rutiva/playas.jpg",
    alt: "Alojamiento cerca de la playa",
    rating: 4.6,
    reviews: 210,
    price: "S/ 180–380",
    address: "Km 12 Carretera a Verloren, La Arena",
    hours: "24 h · Recepción",
    description: "Alojamiento sencillo cerca de la playa, con desayuno incluido y opciones de transporte para tours.",
    tags: ["Alojamiento", "Playa", "Desayuno"],
    services: ["Habitación", "Desayuno", "Transporte"],
  },
  {
    slug: "cafecito-centro",
    name: "Cafecito Centro",
    type: "Cafetería",
    category: "gastronomia",
    image: "/images/rutiva/cultura.jpg",
    alt: "Cafetería en el centro de Piura",
    rating: 4.7,
    reviews: 132,
    price: "S/ 15–40",
    address: "Av. Encosta 890, Piura",
    hours: "Lun–Dom 7:00–21:00",
    description: "Café, repostería y un espacio tranquilo para descansar entre una visita y otra.",
    tags: ["Café", "Desayuno", "Wi-Fi"],
    services: ["Café", "Desayuno", "Snacks"],
  },
  {
    slug: "biblioteca-orores",
    name: "Biblioteca de los Órculos",
    type: "Punto cultural",
    category: "cultura",
    image: "/images/rutiva/album-catarata.jpg",
    alt: "Espacio cultural con libros y arquitectura",
    rating: 4.8,
    reviews: 58,
    price: "Gratis",
    address: "Calle Los Ángeles 520, Piura",
    hours: "Mar–Sáb 9:00–18:00",
    description: "Espacio cultural con libros, exposiciones pequeñas y actividades para familias.",
    tags: ["Cultura", "Libros", "Familia"],
    services: ["Exposiciones", "Talleres", "Consulta de libros"],
  },
];

export const ALBUMS: Album[] = [
  {
    id: "a1",
    title: "Costa y ciudad",
    trip: "Piura y Verloren",
    date: "Oct 2026",
    cover: "/images/rutiva/album-costa.jpg",
    photos: [
      "/images/rutiva/album-costa.jpg",
      "/images/rutiva/playas.jpg",
      "/images/rutiva/album-catarata.jpg",
      "/images/rutiva/cultura.jpg",
      "/images/rutiva/hero.jpg",
      "/images/rutiva/album-iglesia.jpg",
    ],
  },
  {
    id: "a2",
    title: "Sierra de Morropón",
    trip: "Caminata y catarata",
    date: "Sep 2026",
    cover: "/images/rutiva/album-catarata.jpg",
    photos: [
      "/images/rutiva/album-catarata.jpg",
      "/images/rutiva/naturaleza.jpg",
      "/images/rutiva/playas.jpg",
      "/images/rutiva/album-costa.jpg",
      "/images/rutiva/motero.jpg",
    ],
  },
  {
    id: "a3",
    title: "Gastronomía piurana",
    trip: "Sabores del centro",
    date: "Ago 2026",
    cover: "/images/rutiva/gastronomia.jpg",
    photos: [
      "/images/rutiva/gastronomia.jpg",
      "/images/rutiva/cultura.jpg",
      "/images/rutiva/album-iglesia.jpg",
      "/images/rutiva/route-cathedral.jpg",
      "/images/rutiva/album-costa.jpg",
    ],
  },
];

export const STICKERS: Sticker[] = [
  { id: "s1", name: "Corazón Piurano", description: "Da primer paso en Rutiva.", icon: "heart", unlocked: true, category: "Inicial" },
  { id: "s2", name: "Maestro Artesano", description: "Visita un taller de artesanía.", icon: "star", unlocked: true, category: "Cultura" },
  { id: "s3", name: "El Navegante", description: "Planifica tu primera ruta.", icon: "navigation", unlocked: true, category: "Rutas" },
  { id: "s4", name: "Guardián del Mar", description: "Visita una playa.", icon: "anchor", unlocked: false, category: "Playas" },
  { id: "s5", name: "Ruta del Chabé", description: "Completa la ruta del Chabé.", icon: "route", unlocked: false, category: "Rutas" },
  { id: "s6", name: "Primer Sendero", description: "Realiza una caminata.", icon: "mountain", unlocked: false, category: "Naturaleza" },
  { id: "s7", name: "Cronista Local", description: "Publica tres descubrimientos.", icon: "camera", unlocked: false, category: "Comunidad" },
  { id: "s8", name: "Amante del Café", description: "Disfruta tres cafés del centro.", icon: "utensils", unlocked: false, category: "Gastronomía" },
  { id: "s9", name: "Guardian de la Plaza", description: "Visita la Plaza de Armas.", icon: "landmark", unlocked: false, category: "Cultura" },
];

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

export const ROUTE_CATEGORY_META: Record<
  RouteCategory,
  { label: string; icon: IconName; className: string }
> = {
  cultura: {
    label: "Cultura",
    icon: "landmark",
    className: "bg-amber-vivid text-forest-deep",
  },
  naturaleza: {
    label: "Naturaleza",
    icon: "mountain",
    className: "bg-emerald-vivid text-on-primary",
  },
  playas: {
    label: "Playas",
    icon: "sun",
    className: "bg-sky-accent text-forest-deep",
  },
  gastronomia: {
    label: "Gastronomía",
    icon: "utensils",
    className: "bg-amber-gold text-forest-deep",
  },
  motero: {
    label: "Modo Motero",
    icon: "motorcycle",
    className: "bg-purple-accent text-on-primary",
  },
  turismo: {
    label: "Turismo",
    icon: "users",
    className: "bg-sky-accent text-forest-deep",
  },
  publico: {
    label: "Transporte público",
    icon: "route",
    className: "bg-surface-container-low text-on-surface",
  },
};

export const ROUTE_MODE_OPTIONS = [
  "Todos",
  "Motero",
  "Auto",
  "Caminante",
  "Turismo",
  "Transporte público",
] as const;

export const ROUTE_DURATION_OPTIONS = [
  "Todas",
  "1–2 h",
  "Medio día",
  "Día completo",
] as const;

export const ROUTE_BUDGET_OPTIONS = [
  "Todos",
  "Gratis",
  "S/ 1–50",
  "S/ 51–150",
  "S/ 150+",
] as const;

export const ROUTE_INTERESTS = [
  "Naturaleza",
  "Cultura",
  "Gastronomía",
  "Playas",
  "Fotografía",
  "Historia",
];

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
      { time: "09:00", name: "Plaza de Armas de Catacaos", note: "Revisa el mapa y elige el orden." },
      { time: "10:30", name: "Taller de Filigrana", note: "Conoce la técnica y compra una pieza." },
      { time: "12:30", name: "Almuerzo típico", note: "Picantería cerca del centro." },
      { time: "14:30", name: "Complejo Arqueológico Narihualá", note: "Visita y fotos; lleva calzado cómodo." },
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
      { time: "08:00", name: "Salida temprana", note: "Evita el calor del mediodía." },
      { time: "10:30", name: "Caminata a la catarata", note: "Calzado adecuado y agua suficiente." },
      { time: "13:00", name: "Almuerzo en Morropón", note: "Prueba la comida local." },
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
      { time: "09:00", name: "Inicio en La Arena", note: "Revisa el mapa y la ruta." },
      { time: "10:00", name: "Mirador del Chabé", note: "Parada para fotos y descanso." },
      { time: "12:00", name: "Regreso", note: "Lleva agua y calzado para la caminata." },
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
      { time: "15:00", name: "Llegada a la playa", note: "Busca sombra y agua." },
      { time: "16:00", name: "Caminata costera", note: "Lleva calzado para la arena." },
      { time: "18:30", name: "Atardecer", note: "La mejor hora para quedarse." },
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
      { time: "10:00", name: "Taller de cerámica", note: "Aprende una técnica y lleva tu pieza." },
      { time: "12:00", name: "Almuerzo", note: "Prueba la comida local." },
      { time: "14:00", name: "Café y recorrido", note: "Descansa y observa el centro." },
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
      { time: "08:00", name: "Salida", note: "Revisa clima, vía y equipo." },
      { time: "10:00", name: "Mirador", note: "Parada corta y fotos." },
      { time: "13:00", name: "Almuerzo", note: "Lleva suficiente agua." },
      { time: "16:00", name: "Playa", note: "Descansa y cambia de ropa." },
      { time: "18:00", name: "Regreso", note: "Llega con margen para la noche." },
    ],
    cost: { transport: 90, guide: 60, lunch: 30, total: 180 },
    notes: [
      "Requiere experiencia y equipo de protección.",
      "Revisa el estado del asfalto y la señalización.",
      "El precio es una estimación de transporte, guía y almuerzo.",
    ],
  },
};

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

export type TransportMode =
  | "Motero"
  | "Auto"
  | "Caminante"
  | "Turismo"
  | "Transporte público";

export interface TransportModeData {
  slug: string;
  name: string;
  icon: IconName;
  description: string;
  idealFor: string;
  cost: string;
  time: string;
  comfort: string;
  safety: string;
  coverage: string;
  advantages: string[];
  warnings: string[];
}

export interface TransportRoute {
  slug: string;
  name: string;
  mode: TransportMode;
  description: string;
  stops: Stop[];
  duration: string;
  cost: string;
  image: string;
  alt: string;
}

export const TRANSPORT_MODES: TransportModeData[] = [
  {
    slug: "motero",
    name: "Motero",
    icon: "motorcycle",
    description:
      "Trayectos ágiles en ciudad y recorridos costeros para quienes conocen la ruta y traen equipo.",
    idealFor: "Recorridos costeros y trayectos ágiles en ciudad",
    cost: "S/ 15–40 por viaje",
    time: "15–40 min en ciudad",
    comfort: "Medio",
    safety: "Requiere equipo y experiencia",
    coverage: "Alta en ciudad y carretera",
    advantages: [
      "Rápido en tráfico",
      "Más barato para trayectos cortos",
      "Buena para miradores y paradas",
    ],
    warnings: [
      "Revisa clima y estado de la vía",
      "Usa equipo de protección",
      "No es la mejor opción para rutas de montaña sin experiencia",
    ],
  },
  {
    slug: "auto",
    name: "Auto",
    icon: "car",
    description:
      "Espacio, confort y flexibilidad para grupos, familias y rutas a la sierra.",
    idealFor: "Viajes en grupo, familia o rutas a la sierra como Morropón",
    cost: "S/ 60–150 por ruta",
    time: "30–90 min",
    comfort: "Alto",
    safety: "Alto con conductor profesional",
    coverage: "Media-alta según operador",
    advantages: [
      "Espacio y confort",
      "Acepta equipaje",
      "Bueno para grupos",
    ],
    warnings: [
      "Revisa el estado de la ruta",
      "Confirma precio y horario",
      "Puede haber tráfico en la costa",
    ],
  },
  {
    slug: "caminante",
    name: "Caminante",
    icon: "walking",
    description:
      "Un paseo a pie para disfrutar el centro histórico, los miradores y los senderos cortos.",
    idealFor: "Centros históricos, miradores y senderos cortos",
    cost: "Gratis",
    time: "1–4 h según recorrido",
    comfort: "Medio",
    safety: "Depende del recorrido",
    coverage: "Barrio y rutas cercanas",
    advantages: [
      "Sin costo",
      "Flexible y a tu ritmo",
      "Cerca del detalle local",
    ],
    warnings: [
      "Lleva agua y protección solar",
      "Evita las horas de mucho sol",
      "No te alejes de rutas conocidas",
    ],
  },
  {
    slug: "turismo",
    name: "Turismo",
    icon: "users",
    description:
      "Experiencias guiadas con logística resuelta para conocer zonas sin organizar todo.",
    idealFor: "Experiencias guiadas sin preocuparte por la logística",
    cost: "S/ 150–350 por tour",
    time: "Medio día o día completo",
    comfort: "Alto",
    safety: "Alto con guía",
    coverage: "Según el tour",
    advantages: [
      "Guía local",
      "Transporte y logística incluidos",
      "Bueno para grupos",
    ],
    warnings: [
      "Confirma qué incluye el tour",
      "Los horarios pueden cambiar",
      "Los precios son estimaciones",
    ],
  },
  {
    slug: "publico",
    name: "Transporte público",
    icon: "bus",
    description:
      "La opción económica para moverte entre distritos y combinarla con caminatas.",
    idealFor: "Moverte entre distritos con presupuesto bajo",
    cost: "S/ 3–15",
    time: "Frecuencia variable",
    comfort: "Bajo-medio",
    safety: "Depende del horario y la ruta",
    coverage: "Red urbana y rutas intermunicipales",
    advantages: [
      "Muy económico",
      "Cubre tramos urbanos",
      "Bueno para presupuesto bajo",
    ],
    warnings: [
      "Frecuencia variable",
      "Puede estar lleno",
      "No es ideal para rutas de sierra complicadas",
    ],
  },
];

export const TRANSPORT_COMPARISON = TRANSPORT_MODES.map((mode) => ({
  mode: mode.name,
  bestFor: mode.idealFor,
  cost: mode.cost,
  time: mode.time,
  comfort: mode.comfort,
  safety: mode.safety,
  coverage: mode.coverage,
}));

export const TRANSPORT_ROUTES: TransportRoute[] = [
  {
    slug: "ruta-costera-moto",
    name: "Ruta costera en moto",
    mode: "Motero",
    description:
      "Miradores, almuerzo y regreso por la carretera costera con paradas programadas.",
    stops: [
      { time: "08:00", name: "Salida", note: "Revisa clima, vía y equipo." },
      { time: "10:00", name: "Mirador", note: "Parada corta y fotos." },
      { time: "13:00", name: "Almuerzo", note: "Lleva suficiente agua." },
      { time: "16:00", name: "Regreso", note: "Llega con margen." },
    ],
    duration: "Día completo",
    cost: "S/ 180 aprox.",
    image: "/images/rutiva/motero.jpg",
    alt: "Motociclista en una ruta costera",
  },
  {
    slug: "catarata-auto",
    name: "Catarata de Morropón en auto",
    mode: "Auto",
    description:
      "Salida temprana, caminata a la catarata y almuerzo local con transporte organizado.",
    stops: [
      { time: "07:30", name: "Salida", note: "Evita el calor del mediodía." },
      { time: "10:00", name: "Caminata", note: "Calzado adecuado y agua." },
      { time: "13:00", name: "Almuerzo", note: "Prueba la comida local." },
      { time: "15:00", name: "Regreso", note: "Llega con margen." },
    ],
    duration: "Día completo",
    cost: "S/ 220 aprox.",
    image: "/images/rutiva/album-catarata.jpg",
    alt: "Catarata en la sierra de Piura",
  },
  {
    slug: "chabe-caminata",
    name: "Ruta del Chabé a pie",
    mode: "Caminante",
    description:
      "Un paseo por el valle con paradas para fotos, descanso y conversación con la zona.",
    stops: [
      { time: "09:00", name: "Inicio", note: "Revisa el mapa y la ruta." },
      { time: "10:00", name: "Mirador", note: "Parada para fotos." },
      { time: "12:00", name: "Regreso", note: "Lleva agua y calzado." },
    ],
    duration: "3 h",
    cost: "Gratis",
    image: "/images/rutiva/naturaleza.jpg",
    alt: "Cerro y paisaje natural de Piura",
  },
];

export const TRANSPORT_TIPS = [
  {
    title: "Clima y agua",
    text: "Revisa el pronóstico antes de salir. Lleva agua, protección solar y una prenda de cambio si vas a la playa.",
  },
  {
    title: "Calzado",
    text: "Usa calzado cómodo para caminar o subir; en rutas de tierra, mejor algo con agarre.",
  },
  {
    title: "Equipo de protección",
    text: "Si vas en moto, usa casco, guantes y chaqueta. En auto o turismo, revisa que el conductor use seguridad.",
  },
  {
    title: "Transporte público",
    text: "Confirma la frecuencia y la ruta en un local o aplicación de transporte antes de salir; los horarios pueden cambiar.",
  },
  {
    title: "Conversar con el local",
    text: "Pregunta por condiciones, precios y recomendaciones. La información local ayuda a ajustar el plan.",
  },
  {
    title: "Horarios y presupuesto",
    text: "Reserva margen para tráfico y paradas. Los precios son estimaciones; confirma el total antes de iniciar.",
  },
];

export const CATEGORY_FILTERS = Array.from(new Set(DESTINOS.map((destination) => destination.category)));

export const getDestination = (slug: string) => DESTINOS.find((destination) => destination.slug === slug);

export interface BusinessOffer {
  slug: string;
  title: string;
  text: string;
  icon: IconName;
}

export const BUSINESS_OFFERS: BusinessOffer[] = [
  {
    slug: "ficha",
    title: "Ficha con tu información",
    text: "Presenta qué ofreces, dónde estás y cómo contactarte en una ficha clara y actualizable.",
    icon: "bookmark",
  },
  {
    slug: "visitas",
    title: "Visitas que ya buscan",
    text: "Aparece ante viajeros que están comparando restaurantes, transporte, tours, alojamiento y talleres.",
    icon: "search",
  },
  {
    slug: "sin-costo",
    title: "Sin costo para empezar",
    text: "Publica tu ficha en la versión básica sin pago; ajusta el formato cuando tu negocio crezca.",
    icon: "wallet",
  },
];

export interface BusinessStep {
  number: string;
  title: string;
  text: string;
}

export const BUSINESS_STEPS: BusinessStep[] = [
  {
    number: "01",
    title: "Crea tu perfil",
    text: "Completa el nombre, la categoría, la ubicación y los datos de contacto de tu negocio.",
  },
  {
    number: "02",
    title: "Sube fotos y servicios",
    text: "Agrega imágenes, servicios, horarios y notas que ayuden a quien te visite.",
  },
  {
    number: "03",
    title: "Recibe consultas",
    text: "Comparte tu ficha y recibe interés de viajeros que ya planifican su visita.",
  },
  {
    number: "04",
    title: "Mejora con feedback",
    text: "Actualiza tu información y usa los comentarios para pulir la experiencia.",
  },
];

export interface BusinessCategory {
  name: string;
  icon: IconName;
  services: string[];
}

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  {
    name: "Restaurantes",
    icon: "utensils",
    services: ["Carta regional", "Reservas", "Horarios"],
  },
  {
    name: "Transporte",
    icon: "motorcycle",
    services: ["Traslados", "Rutas locales", "Tarifas referenciales"],
  },
  {
    name: "Tours",
    icon: "route",
    services: ["Guiados de día completo", "Salidas grupales", "Lugares emblemáticos"],
  },
  {
    name: "Alojamiento",
    icon: "pin",
    services: ["Hospedajes", "Cabañas", "Disponibilidad"],
  },
  {
    name: "Artesanía",
    icon: "landmark",
    services: ["Cerámica", "Paja toquilla", "Punto de venta"],
  },
  {
    name: "Talleres",
    icon: "users",
    services: ["Clases vivenciales", "Experiencias culturales", "Talleres grupales"],
  },
];

export interface BusinessFormat {
  name: string;
  description: string;
  includes: string[];
  highlighted?: boolean;
  cta: string;
}

export const BUSINESS_FORMATS: BusinessFormat[] = [
  {
    name: "Ficha básica",
    description: "Para empezar a presentar tu negocio con la información esencial.",
    includes: ["Nombre y categoría", "Descripción breve", "Datos de contacto", "Hasta 3 fotos"],
    cta: "Elegir este formato",
  },
  {
    name: "Ficha completa",
    description: "Una ficha más rica para quienes reciben visitas con frecuencia.",
    includes: ["Todo lo de la ficha básica", "Servicios y horarios", "Galería ampliada", "Notas de acceso"],
    highlighted: true,
    cta: "Elegir este formato",
  },
  {
    name: "Taller o tour",
    description: "Para experiencias programadas con lugar y horario definidos.",
    includes: ["Nombre y descripción", "Punto de encuentro", "Duración y horarios", "Fotos y condiciones"],
    cta: "Elegir este formato",
  },
];

export interface HelpCategory {
  name: string;
  icon: IconName;
  description: string;
  count: number;
}

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    name: "Cuenta y acceso",
    icon: "user",
    description: "Cuentas, contraseñas y solicitudes de acceso como negocio.",
    count: 2,
  },
  {
    name: "Viajes e itinerarios",
    icon: "route",
    description: "Guardar rutas, álbumes, reservas y cambios de plan.",
    count: 2,
  },
  {
    name: "Pagos y precios",
    icon: "wallet",
    description: "Precios referenciales, formas de pago y dudas de costos.",
    count: 2,
  },
  {
    name: "Contenido y comunidad",
    icon: "album",
    description: "Publicar negocios, álbumes y reportar contenido.",
    count: 2,
  },
  {
    name: "Accesibilidad y privacidad",
    icon: "lock",
    description: "Idiomas, reportes, privacidad y accesibilidad.",
    count: 2,
  },
];

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
  actionLabel?: string;
  actionHref?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: "Cuenta y acceso",
    question: "¿Cómo solicito acceso como negocio?",
    answer:
      "Envía una solicitud desde el apartado Para negocios. En esta demo el formulario es simulado; en producción revisaríamos los datos del negocio y el formato de ficha antes de publicarlo.",
    defaultOpen: true,
    actionLabel: "Solicitar acceso",
    actionHref: "/para-negocios",
  },
  {
    category: "Viajes e itinerarios",
    question: "¿Cómo guardo un destino o ruta?",
    answer:
      "Usa el corazón en la ficha del destino o la ruta para guardarlo en Favoritos. Desde ahí puedes ordenar tus planes y volver a ellos cuando quieras.",
    defaultOpen: true,
  },
  {
    category: "Pagos y precios",
    question: "¿Los precios son oficiales?",
    answer:
      "Los precios y tiempos de Rutiva son estimaciones de ejemplo. Confirma siempre el costo final con el negocio, el operador o el local antes de reservar.",
  },
  {
    category: "Contenido y comunidad",
    question: "¿Puedo publicar un negocio?",
    answer:
      "Sí, desde Para negocios puedes enviar una solicitud de acceso. La ficha se revisa antes de publicarse en el explorador de negocios.",
    actionLabel: "Solicitar acceso",
    actionHref: "/para-negocios",
  },
  {
    category: "Contenido y comunidad",
    question: "¿Cómo comparto un álbum?",
    answer:
      "Abre un álbum desde tu perfil o Mi Álbum y usa la acción de compartir para generar un enlace o publicarlo en tus redes.",
  },
  {
    category: "Viajes e itinerarios",
    question: "¿Qué hago si mi reserva cambia?",
    answer:
      "Revisa la ficha o el contacto del proveedor para coordinar el cambio. Si la reserva fue en Rutiva, guarda el comprobante y avisa con antelación.",
  },
  {
    category: "Accesibilidad y privacidad",
    question: "¿Están disponibles los idiomas?",
    answer:
      "La demo está en español; los contenidos y las interfaces pueden ampliarse a otros idiomas en el futuro. Los precios se muestran en soles.",
  },
  {
    category: "Accesibilidad y privacidad",
    question: "¿Cómo reporto contenido inapropiado?",
    answer:
      "Usa la opción de reporte en la ficha o el contenido y elige la razón. En esta demo el reporte es simulado; en producción se enviaría al equipo de moderación.",
    actionLabel: "Contactar",
    actionHref: "#contacto",
  },
  {
    category: "Cuenta y acceso",
    question: "¿Cómo cambio mi contraseña?",
    answer:
      "Desde la pantalla de cuenta usa la opción de cambiar contraseña con tu correo o teléfono. En esta demo no hay envío real de enlaces.",
  },
  {
    category: "Pagos y precios",
    question: "¿Cómo funcionan los precios en las fichas?",
    answer:
      "Cada ficha puede mostrar precios referenciales o la opción de consultar. Los valores son ejemplos y cambian según temporada, ruta y operador.",
  },
];

export interface ContactChannel {
  name: string;
  icon: IconName;
  value: string;
  hours: string;
  description: string;
}

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    name: "Chat en línea",
    icon: "comment",
    value: "En la app",
    hours: "Lunes a viernes, 9:00–18:00 (ejemplo)",
    description: "Resuelve dudas rápidas con el equipo de soporte.",
  },
  {
    name: "Correo",
    icon: "send",
    value: "ayuda@rutiva.example",
    hours: "Respondemos en un día hábil",
    description: "Envía tu mensaje desde el formulario o por correo.",
  },
  {
    name: "WhatsApp",
    icon: "users",
    value: "WhatsApp de soporte",
    hours: "Lunes a viernes, 9:00–18:00 (ejemplo)",
    description: "Para consultas rápidas por mensaje.",
  },
];

export const HELP_SUGGESTIONS = [
  "Cómo guardo un destino",
  "Precios oficiales",
  "Publicar un negocio",
  "Compartir un álbum",
];

export interface HelpLink {
  title: string;
  text: string;
  icon: IconName;
}

export const HELP_LINKS: HelpLink[] = [
  {
    title: "Privacidad",
    text: "Qué datos usamos y cómo protegemos tu información.",
    icon: "lock",
  },
  {
    title: "Términos",
    text: "Reglas de uso y condiciones de la plataforma.",
    icon: "bookmark",
  },
  {
    title: "Accesibilidad",
    text: "Cómo usar Rutiva con distintas necesidades y dispositivos.",
    icon: "users",
  },
  {
    title: "Reporte de contenido",
    text: "Reporta contenido inapropiado o errores de la ficha.",
    icon: "flag",
  },
];

export interface OnboardingStep {
  number: string;
  title: string;
  text: string;
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    number: "01",
    title: "Crea tu perfil",
    text: "Completa tu nombre y los datos básicos para personalizar tu experiencia.",
  },
  {
    number: "02",
    title: "Elige tus intereses",
    text: "Selecciona qué te motiva explorar: naturaleza, cultura, gastronomía, playas, fotografía o motero.",
  },
  {
    number: "03",
    title: "Listo para explorar",
    text: "Revisa tu plan inicial y empieza a descubrir rutas y negocios en Piura.",
  },
];

export const AUTH_INTERESTS = [
  "Naturaleza",
  "Cultura",
  "Gastronomía",
  "Playas",
  "Fotografía",
  "Motero",
] as const;

export interface AuthSocial {
  provider: string;
  icon: IconName;
}

export const AUTH_SOCIALS: AuthSocial[] = [
  { provider: "Google", icon: "google" },
  { provider: "Facebook", icon: "facebook" },
];