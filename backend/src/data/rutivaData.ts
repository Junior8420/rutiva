type IconName = string;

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
  userId?: string;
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
  /** Número de WhatsApp del negocio (solo si él lo compartió). */
  whatsapp?: string | null;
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

type NullableDestination = Omit<
  Destination,
  "rating" | "reviews" | "price"
> & {
  rating: number | null;
  reviews: number | null;
  price: string | null;
};

// El JSON real deja rating/reviews/price en null cuando no hay fuente.
// Las interfaces públicas no se tocan: se normaliza aquí con un cast acotado.
const DESTINOS_RAW: NullableDestination[] = [
  {"slug": "plaza-armas-piura", "name": "Plaza de Armas de Piura", "category": "cultura", "subtitle": "El corazón histórico de la Ciudad Heroica", "location": "Centro histórico de Piura, Piura", "image": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Plaza_de_Armas_de_Piura.jpg", "alt": "Plaza de Armas de Piura con sus edificios coloniales y la estatua de «La Pola»", "rating": null, "reviews": null, "duration": "1-2 h", "price": null, "description": "La plaza mayor de Piura, fundada sobre la traza colonial de la ciudad, es el punto de partida del centro histórico. Alrededor están la Catedral, la Municipalidad Provincial y la estatua de mármol de Carrara conocida como «La Pola» o «Alegoría de la Libertad», colocada en 1870 como regalo del presidente José Balta. La zona fue declarada Patrimonio Cultural de la Nación el 9 de noviembre de 1987 y se recorre a pie en una ciudad plana y compacta.", "tags": ["Cultura"], "featured": false},
  {"slug": "catedral-piura", "name": "Catedral Basílica de San Miguel Arcángel", "category": "cultura", "subtitle": "Catedral de Piura, del siglo XVI y estilo neorrenaciente", "location": "Jirón Huancavelica, centro de Piura", "image": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Catedral_de_Piura.jpg", "alt": "Torre de la Catedral de Piura, templo neorrenaciente de fachada de piedra", "rating": null, "reviews": null, "duration": "45-60 min", "price": null, "description": "La catedral de Piura, dedicada a San Miguel Arcángel, se levantó en 1588 y es la sede de la Arquidiócesis de Piura (la diócesis se creó en 1940 y se elevó a arquidiócesis en 1966). De estilo neorrenaciente, conserva un altar de pan de oro y lienzos de Ignacio Merino; dentro se venera al Señor de los Milagros. La visita es gratuita y se hace a pie desde la Plaza de Armas.", "tags": ["Cultura"], "featured": false},
  {"slug": "catacaos", "name": "Catacaos", "category": "cultura", "subtitle": "Pueblo artesanal de la filigrana y la paja toquilla", "location": "12 km al suroeste de Piura, provincia de Piura", "image": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Catacaos.jpg", "alt": "Plaza principal de Catacaos con la catedral al fondo y locales de artesanía", "rating": null, "reviews": null, "duration": "Medio día", "price": null, "description": "Catacaos es el corazón artesanal de la región: en su Calle Comercio se venden y fabrican dormilonas de filigrana de oro y plata, sombreros de paja toquilla, cerámica, tallados en madera y talabartería. Su zona monumental fue declarada Patrimonio Histórico el 18 de mayo de 1988 y su Semana Santa es Patrimonio Cultural de la Nación. En las picanterías locales se sirve chicha de jora en un mate llamado poto, junto con platos como el seco de chavelo y los siete potajes de Semana Santa.", "tags": ["Cultura"], "featured": false},
  {"slug": "narihuala", "name": "Huaca Narihualá", "category": "cultura", "subtitle": "Centro ceremonial de la cultura tallán", "location": "Distrito de Narihualá, provincia de Piura (a 2-5 km de Catacaos)", "image": "https://upload.wikimedia.org/wikipedia/commons/2/24/Narihuala.jpg", "alt": "Estructura de adobe de la huaca de Narihualá en el valle del Bajo Piura", "rating": null, "reviews": null, "duration": "2 h", "price": null, "description": "Narihualá fue el principal asentamiento político y religioso de los tallanes y está constituido por promontorios de adobe con argamasa de barro. El sector III es una pirámide truncada de tres plataformas superpuestas; el complejo fue declarado Patrimonio Cultural de la Nación el 19 de febrero de 2003. Su museo de sitio, con cerámica, metal, piedra y hueso prehispánicos, reabrió tras cerrar por las lluvias del ciclón Yaku.", "tags": ["Cultura"], "featured": false},
  {"slug": "chulucanas", "name": "Chulucanas", "category": "cultura", "subtitle": "Cerámica bruñida con Denominación de Origen", "location": "Provincia de Morropón, Piura (50 km al este de Piura)", "image": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Cer%C3%A1mica_de_Chulucanas.jpg", "alt": "Piezas de cerámica de Chulucanas, con diseños costumbristas y superficie bruñida", "rating": null, "reviews": null, "duration": "2 h", "price": null, "description": "Chulucanas es la cuna de la cerámica bruñida en negro y tierra, elaborada sobre todo en el caserío de La Encantada, a 5 km al sur. La pieza se ahuma después de cocer con hojas de mango, una técnica que rescata procesos prehispánicos de las culturas tallán y vicús. La cerámica de Chulucanas cuenta con Denominación de Origen otorgada por el Indecopi y es la única cerámica del Perú con esta distinción.", "tags": ["Cultura"], "featured": false},
  {"slug": "mancora", "name": "Máncora", "category": "playas", "subtitle": "Balneario de surf y ceviche del norte", "location": "Provincia de Talara, Piura (187 km al norte de Piura)", "image": "https://upload.wikimedia.org/wikipedia/commons/c/ce/M%C3%A1ncora_Beach.jpg", "alt": "Playa de Máncora con arena dorada, agua turquesa y el mar del Pacífico", "rating": null, "reviews": null, "duration": "1 día o 1 noche", "price": null, "description": "Máncora es el balneario más conocido del norte peruano: arena blanca, aguas cálidas todo el año y un pueblo de pescadores reconvertido en parada de surf y ceviche. Hay escuelas de surf, deportes náuticos, bares en la arena y cebicherías a pie de playa. Está a 187 km de Piura por la Panamericana Norte y sirve de base para El Ñuro, Los Órganos y Vichayito.", "tags": ["Playas"], "featured": false},
  {"slug": "vichayito", "name": "Vichayito", "category": "playas", "subtitle": "Playa tranquila entre Máncora y Los Órganos", "location": "Provincia de Talara, Piura (9.7 km de Máncora)", "image": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Vichayito_Beach.jpg", "alt": "Playa de Vichayito con arena clara, agua tranquila y el horizonte del Pacífico", "rating": null, "reviews": null, "duration": "Día completo", "price": null, "description": "Vichayito es una playa de arena de grano fino y aguas cristalinas, más silenciosa que Máncora, ideal para relajarse, practicar kitesurf y windsurf o hacer buceo y snorkel. Su entorno de bungalows y glamping entre dunas lo hace conveniente para estadías cortas y viajes familiares. Queda a pocos minutos de Máncora para salir a comer o salir de noche.", "tags": ["Playas"], "featured": false},
  {"slug": "los-organos", "name": "Los Órganos", "category": "naturaleza", "subtitle": "Muelle artesanal y ballenas jorobadas", "location": "Provincia de Talara, Piura (12-13 km al sur de Máncora)", "image": "https://upload.wikimedia.org/wikipedia/commons/5/52/Los_%C3%93rganos.jpg", "alt": "Acantilado y playa de Los Órganos en la costa norte de Perú", "rating": null, "reviews": null, "duration": "Día completo", "price": null, "description": "Los Órganos es un pueblo de pescadores con un muelle artesanal que es el punto de partida de las salidas para avistar ballenas jorobadas entre julio y octubre; la temporada 2026 fue del 15 de julio al 15 de octubre según la Dirección de Turismo de Piura. También se observan tortugas, lobos marinos y, con suerte, delfines. El agua suele ser más tranquila que en Máncora y hay snorkel, buceo y surf.", "tags": ["Naturaleza"], "featured": false},
  {"slug": "colan", "name": "Colán", "category": "playas", "subtitle": "Balneario de casas de madera sobre pilotes", "location": "Provincia de Paita, Piura (15 km al norte de Paita, ~1 h de Piura)", "image": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Col%C3%A1n.jpg", "alt": "Playa de Colán con aguas tranquilas y casas de madera sobre pilotes", "rating": null, "reviews": null, "duration": "Medio día", "price": null, "description": "Colán es un balneario histórico de arena fina y aguas tranquilas, con una larga fila de casas de madera levantadas sobre pilotes de algarrobo frente a una bahía. En el barranco que domina la playa está la Iglesia de San Lucas, cuya construcción comenzó en 1535 sobre un templo tallán y es una de las iglesias coloniales más antiguas del Pacífico sur; tiene torre de madera e imágenes del siglo XVI. Cerca están las Salineras de Colán y las playas de Los Cangrejos y Yacila.", "tags": ["Playas"], "featured": false},
  {"slug": "cabo-blanco", "name": "Cabo Blanco", "category": "playas", "subtitle": "Punto de surf con leyenda de merlín", "location": "Provincia de Talara, Piura (cerca de Talara)", "image": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Cabo_Blanco_Talara.jpg", "alt": "Caleta de Cabo Blanco, en Talara, con el mar y las barcas de pescadores", "rating": null, "reviews": null, "duration": "Día completo", "price": null, "description": "Cabo Blanco fue en los años cincuenta la meca mundial de la pesca de altura: en 1953 Alfred Glassell pescó un merlín negro de 1.560 libras, récord del mundo, y las imágenes se usaron en la película de 1958 «El viejo y el mar». Hoy atrae sobre todo por su rompiente de izquierda, surfado desde finales de los setenta, y por la historia de Ernest Hemingway, que se dice pesqué aquí hacia 1956. Es una caleta pequeña de barcas de pescadores y un rompiente potente.", "tags": ["Playas"], "featured": false},
  {"slug": "punta-veleros", "name": "Punta Veleros", "category": "playas", "subtitle": "Playita tranquila entre Los Órganos y Máncora", "location": "Provincia de Talara, Piura", "image": "https://upload.wikimedia.org/wikipedia/commons/7/75/Punta_Veleros.jpg", "alt": "Playa de Punta Veleros con agua tranquila y la costa de Talara", "rating": null, "reviews": null, "duration": "Medio día", "price": null, "description": "Punta Veleros es una playita de aguas calmadas entre Los Órganos y Máncora, apta para snorkel, kayak y descanso. El muelle de Los Órganos está a unos 15 minutos a pie, de donde salen las embarcaciones para el avistamiento de ballenas en temporada. Es una opción de baja intensidad para combinar con una estadía en la zona o con un día de playa.", "tags": ["Playas"], "featured": false},
  {"slug": "el-nuro", "name": "El Ñuro", "category": "naturaleza", "subtitle": "Caleta de tortugas verdes", "location": "Provincia de Talara, Piura (sur de Los Órganos)", "image": "https://upload.wikimedia.org/wikipedia/commons/5/56/El_%C3%91uro.jpg", "alt": "Playa de El Ñuro al atardecer, con la caleta y el mar del Pacífico", "rating": null, "reviews": null, "duration": "2 h", "price": null, "description": "El Ñuro es una caleta de pescadores conocida por las tortugas verdes que frecuentan el muelle y las barcas de pesca durante todo el año. Las salidas de snorkel y natación con tortugas cuestan entre S/ 15 y S/ 35 por persona y duran unas 2 horas. No es una playa de olas suaves para todo público; conviene seguir las indicaciones de los guías locales y no interferir con las tortugas.", "tags": ["Naturaleza"], "featured": false},
  {"slug": "ayabaca", "name": "Ayabaca", "category": "cultura", "subtitle": "Sierra piurana y el Señor Cautivo", "location": "Provincia de Ayabaca, Piura (5 h de Piura, 2.715 m s. n. m.)", "image": "https://upload.wikimedia.org/wikipedia/commons/a/a7/AyabacaTown.jpg", "alt": "Iglesia y plaza de Ayabaca en la sierra piurana, con montañas al fondo", "rating": null, "reviews": null, "duration": "1 día o 1 noche", "price": null, "description": "Ayabaca es una ciudad de altura a 2.715 metros, con la ciudadela de Aypate, paisajes de neblina y una devoción fuerte: cada octubre se celebra al Señor Cautivo con una de las peregrinaciones más grandes del Perú, muchas veces a pie y durante días. La ciudad cuenta con su catedral y un paisaje andino distinto a la costa. Se recomienda pernoctar y llevar ropa de abrigo.", "tags": ["Cultura"], "featured": false},
  {"slug": "sechura", "name": "Sechura", "category": "naturaleza", "subtitle": "Desierto, pesca y la Catedral de la Arena", "location": "Provincia de Sechura, Piura (50 km al suroeste de Piura)", "image": "https://upload.wikimedia.org/wikipedia/commons/9/91/Catedral_de_Sechura.jpg", "alt": "Catedral de Sechura, conocida como la Catedral de la Arena", "rating": null, "reviews": null, "duration": "Medio día", "price": null, "description": "Sechura combina desierto costero, pesca artesanal y arquitectura colonial. Su catedral, conocida como «Catedral de la Arena» por la arena que rodea la ciudad, es la iglesia más antigua de Piura y una de las más antiguas del Perú. El desierto de Sechura permite sandboard y pesca deportiva, y cerca están los manglares de San Pedro (Vice), con flamencos y aves migratorias.", "tags": ["Naturaleza"], "featured": false},
];

export const DESTINOS: Destination[] = DESTINOS_RAW.map((item) => ({
  ...item,
  rating: item.rating as number,
  reviews: item.reviews as number,
  price: item.price as string,
}));


export const DESTINATION_DETAIL: Record<string, DestinationDetail> = {
  "plaza-armas-piura": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/2/2e/Plaza_de_Armas_de_Piura.jpg"],
    reviews: [],
  },
  "catedral-piura": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/f/fb/Catedral_de_Piura.jpg"],
    reviews: [],
  },
  "catacaos": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/1/1b/Catacaos.jpg"],
    reviews: [],
  },
  "narihuala": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/2/24/Narihuala.jpg"],
    reviews: [],
  },
  "chulucanas": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/d/d4/Cer%C3%A1mica_de_Chulucanas.jpg"],
    reviews: [],
  },
  "mancora": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/c/ce/M%C3%A1ncora_Beach.jpg"],
    reviews: [],
  },
  "vichayito": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/f/f5/Vichayito_Beach.jpg"],
    reviews: [],
  },
  "los-organos": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/5/52/Los_%C3%93rganos.jpg"],
    reviews: [],
  },
  "colan": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/9/9f/Col%C3%A1n.jpg"],
    reviews: [],
  },
  "cabo-blanco": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/f/f4/Cabo_Blanco_Talara.jpg"],
    reviews: [],
  },
  "punta-veleros": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/7/75/Punta_Veleros.jpg"],
    reviews: [],
  },
  "el-nuro": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/5/56/El_%C3%91uro.jpg"],
    reviews: [],
  },
  "ayabaca": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/a/a7/AyabacaTown.jpg"],
    reviews: [],
  },
  "sechura": {
    stops: [],
    gallery: ["https://upload.wikimedia.org/wikipedia/commons/9/91/Catedral_de_Sechura.jpg"],
    reviews: [],
  },
};


export const POSTS: Post[] = [
  {
    id: "tres-dias-en-mancora-playa-surf-y-la-temporada-de-ballenas",
    author: "Tomi — Los Viajes de Tomi",
    handle: "@tomi-los-viajes-de-tomi",
    avatarTone: 0,
    text: "Llegué a Máncora desde Piura en auto por la Panamericana Norte: salimos a las 5:50, pasamos por Sullana a las 6:30 y a las 9 ya estábamos en el hotel. Estuve tres días después de cinco en Piura, y la playa me pareció lo que esperaba: arena blanca, agua cálida y un pueblo que se anda en mototaxi. La ruta está bastante descuidada, pero fue una gran experiencia. Si vas por ballenas, la temporada 2026 fue del 15 de julio al 15 de octubre, con salidas desde el muelle de Los Órganos; en otra fecha, el plan es surf, snorkel y atardecer. La noche del 28 fuimos a un bar con techo de palma y guirnaldas. Recomiendo combinar Máncora con Vichayito y Los Órganos y no llenar el itinerario.",
    location: "Máncora, Talara, Piura",
    time: "Reciente",
    likes: 0,
    comments: 0,
    shares: 0,
    tags: [],
    kind: "explorador",
  },
  {
    id: "los-organos-a-las-06-40-el-tour-de-ballenas-que-sale-del-muelle",
    author: "Gus — Viaja con Gus",
    handle: "@gus-viaja-con-gus",
    avatarTone: 1,
    text: "El avistamiento de ballenas jorobadas sale del muelle artesanal de Los Órganos a las 06:40 y dura unas 2.5 horas. El tour compartido costó S/ 130 por persona y los privados arrancan en S/ 2.400; la temporada va de julio a octubre, y en 2026 el rango fue del 15 de julio al 15 de octubre. Salen con guías biólogos y capitanes experimentados, y algunos usan hidrófono para escuchar el canto de las ballenas. No se nada con las ballenas: está prohibido para proteger la especie. Después del paseo se puede nadar con tortugas en El Ñuro por unas S/ 15-35. Reserva con un día de anticipación, sobre todo entre julio y septiembre.",
    location: "Los Órganos, Talara, Piura",
    time: "Reciente",
    likes: 0,
    comments: 0,
    shares: 0,
    tags: [],
    kind: "explorador",
  },
  {
    id: "mancora-sin-prisas-playas-kitesurf-en-vichayito-y-la-energia-del-pueblo",
    author: "MontaniSta Blog",
    handle: "@montanista-blog",
    avatarTone: 2,
    text: "La fórmula que funciona es tres días de playa, un día de ballenas o surf y uno más si pasas por Piura. Máncora es la parte más animada: tablas en el agua, bares en la arena y cebicherías a pie de playa. Vichayito, a 9.7 km, es más silenciosa, con arena de grano fino y viento que la hacen buena para kitesurf. Los Órganos, a 12-13 km, es el pueblo del muelle y de las ballenas, con aguas más tranquilas. La clave es no recorrer todo con prisa: elegir una base, dejar una mañana libre y salir temprano a las actividades de mar.",
    location: "Máncora y Vichayito, Talara, Piura",
    time: "Reciente",
    likes: 0,
    comments: 0,
    shares: 0,
    tags: [],
    kind: "explorador",
  },
  {
    id: "vichayito-el-nuro-y-la-costa-que-se-recorre-en-poco-tiempo",
    author: "Y tú qué planes?",
    handle: "@y-tu-que-planes",
    avatarTone: 3,
    text: "Vichayito es una playa familiar de arena fina y aguas cristalinas, ideal para descansar o practicar kitesurf, windsurf y snorkel. Al sur, El Ñuro es una caleta de pescadores donde las tortugas verdes aparecen junto al muelle; las salidas de snorkel cuestan entre S/ 15 y S/ 35 y duran unas dos horas. Los Órganos, a 12 km de Máncora, conserva un ambiente más tranquilo y su muelle es el punto de salida de los tours de ballenas. Un día bien aprovechado es: mañana de playa en Vichayito, tarde de snorkel en El Ñuro y atardecer en Los Órganos.",
    location: "Vichayito y El Ñuro, Talara, Piura",
    time: "Reciente",
    likes: 0,
    comments: 0,
    shares: 0,
    tags: [],
    kind: "comunidad",
  },
  {
    id: "piura-en-cinco-dias-centro-a-pie-catacaos-y-un-ceviche-que-se-recuerda",
    author: "Tomi — Los Viajes de Tomi",
    handle: "@tomi-los-viajes-de-tomi",
    avatarTone: 4,
    text: "Estuve cinco días en Piura, del 21 al 26 de octubre de 2023, con la familia de un amigo: caminé el centro, anduve en mototaxi y fui al Club Grau. La ciudad es plana y compacta, pero calurosa; lleva ropa ligera, sombrero y protector solar. El centro se recorre a pie desde la Plaza de Armas, y Catacaos queda a 12 km para la artesanía: filigrana, sombreros de paja toquilla y la huaca de Narihualá al lado. Lo que más se recuerda es el ceviche y la calidez de la comida norteña. Las mototaxis no usan taxímetro, así que acuerda el precio antes de subir.",
    location: "Piura y Catacaos, Piura",
    time: "Reciente",
    likes: 0,
    comments: 0,
    shares: 0,
    tags: [],
    kind: "explorador",
  },
  {
    id: "colan-la-playa-de-las-casas-sobre-pilotes-y-la-iglesia-de-los-siglos-xvi",
    author: "Redacción Rutiva",
    handle: "@redaccion-rutiva",
    avatarTone: 0,
    text: "Colán se reconoce por su larga fila de casas de madera sobre pilotes de algarrobo frente a una bahía tranquila. En el barranco que domina la playa está la Iglesia de San Lucas, cuya construcción comenzó en 1535 sobre un templo tallán; es una de las iglesias coloniales más antiguas del Pacífico sur, con torre de madera e imágenes del siglo XVI. Combina la playa con las Salineras de Colán y los atardeceres, y sirve de base para las playas de Los Cangrejos y Yacila. Está a unos 15 km al norte de Paita y a cerca de una hora de Piura.",
    location: "Colán, Paita, Piura",
    time: "Reciente",
    likes: 0,
    comments: 0,
    shares: 0,
    tags: [],
    kind: "comunidad",
  },
];


type NullableBusiness = Omit<
  Business,
  "rating" | "reviews" | "price" | "hours"
> & {
  rating: number | null;
  reviews: number | null;
  price: string | null;
  hours: string | null;
};

// El JSON real deja rating/reviews/price/hours en null cuando no hay fuente.
const BUSINESSES_RAW: NullableBusiness[] = [
  {"slug": "la-tomasita", "name": "La Tomasita", "type": "Restaurante", "category": "gastronomia", "image": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Seco_de_chavelo.jpg", "alt": "Seco de chavelo, guiso piurano de carne de res con plátano", "rating": 4.1, "reviews": 388, "price": null, "address": "Calle Tacna 853, Piura", "hours": null, "description": "Restaurante especialista en potajes y comidas criollas locales: ceviche fresco, majadito, seco de chavelo y platos de caza o cerdo. Tiene capacidad para unos 150 invitados, con cuatro áreas acogedoras, techos de paja y muebles rústicos de madera. Es una de las opciones clásicas para probar la cocina piurana en el centro.", "tags": [], "services": []},
  {"slug": "el-nuevo-ajicito", "name": "El Nuevo Ajicito", "type": "Restaurante", "category": "gastronomia", "image": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Arroz_con_mariscos.jpg", "alt": "Arroz con mariscos, plato de la gastronomía peruana", "rating": 4.0, "reviews": 167, "price": "S/ aprox 30", "address": "Mz. B LT05, Urb. La Providencia, Piura", "hours": null, "description": "Restaurante de zona residencial cerca del centro con ceviche, tiradito, seco de Chabelo, arroz con mariscos y chicharrón de pescado. Los comensales calculan un promedio de alrededor de S/ 30 por persona y lo recomiendan para probar la cocina norteña con amigos o en pareja.", "tags": [], "services": []},
  {"slug": "cevicheria-pedrito", "name": "Cevichería Pedrito", "type": "Restaurante", "category": "gastronomia", "image": "https://upload.wikimedia.org/wikipedia/commons/6/68/Ceviche_peruano.jpg", "alt": "Ceviche peruano preparado con pescado fresco y limón", "rating": null, "reviews": null, "price": null, "address": "Catacaos, Piura", "hours": null, "description": "Restaurante asociado al cocinero más famoso de Piura, Pedrito, cuya especialidad bandera es el ceviche. Se le atribuye una de las mejores preparaciones de la ciudad y ha sido mencionado por Gastón Acurio entre los lugares recomendados para el ceviche. En la carta conviven platos piuranos y mariscos frescos.", "tags": [], "services": []},
  {"slug": "el-estadio", "name": "El Estadio Restaurant & Cevichería", "type": "Restaurante", "category": "gastronomia", "image": "https://upload.wikimedia.org/wikipedia/commons/6/68/Ceviche_peruano.jpg", "alt": "Ceviche de pescado con mariscos y plátano verde", "rating": 3.9, "reviews": null, "price": null, "address": "Don Manuel, mz A lote 4, Urb. La Providencia, Piura", "hours": null, "description": "Lugar tradicional de la ciudad para ceviche de mero y mixtos con sarandaja, además de seco de chavelo y seco de cabrito de leche con frejoles. Los visitantes lo eligen para comer norteño en familia o en pareja; la atención se describe como acogedora y los precios algo más altos que la media del sector.", "tags": [], "services": []},
  {"slug": "la-bocca", "name": "La Bocca", "type": "Restaurante", "category": "gastronomia", "image": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Arroz_con_mariscos.jpg", "alt": "Arroz con mariscos servido en un plato de la cocina peruana", "rating": null, "reviews": null, "price": "S/ aprox 42-115 por plato", "address": "Av. Marcavelica 1, Piura", "hours": "Lunes 10:00-16:45", "description": "Restaurante de pescados y mariscos con menú que incluye ceviche de pescado del día, conchas negras, congrio rojo, seco de chavelo y una ronda criolla con majado, seco y tamales verdes. Ofrece almuerzos por la mañana y tiene precios publicados por plato, desde los S/ 42 hasta los S/ 115 de la ronda.", "tags": [], "services": []},
  {"slug": "pacifico-adventures", "name": "Pacífico Adventures", "type": "Operador turístico", "category": "naturaleza", "image": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Humpback_whale.jpg", "alt": "Ballena jorobada en el Pacífico", "rating": null, "reviews": null, "price": "S/ aprox 130 por persona", "address": "Av. Rivera del Mar 137, Los Órganos, Talara", "hours": "Salidas diarias a las 06:40 en temporada", "description": "Operador con base en Los Órganos especializado en avistamiento responsable de ballenas jorobadas, snorkel, pesca deportiva y paseos en yate. El tour compartido de ballenas cuesta S/ 130 por persona, sale a las 06:40 desde el muelle de pescadores y dura unas 2.5 horas; los privados arrancan en S/ 2.400. La temporada 2026 fue del 15 de julio al 15 de octubre.", "tags": [], "services": []},
  {"slug": "oceanica-expediciones", "name": "Oceánica Expediciones Perú", "type": "Operador turístico", "category": "naturaleza", "image": "https://upload.wikimedia.org/wikipedia/commons/5/52/Los_%C3%93rganos.jpg", "alt": "Costa de Los Órganos con el mar y la vegetación costera", "rating": null, "reviews": null, "price": null, "address": "Cl. Los Próceres 178, Los Órganos, Talara", "hours": null, "description": "Operador de turismo con base en Los Órganos que ofrece recorridos en bote para observar ballenas, tortugas y fauna marina, además de actividades de snorkel y pesca. Figura en los registros regionales de agencias que brindan el servicio de avistamiento de ballenas en Piura y Tumbes.", "tags": [], "services": []},
  {"slug": "turismo-zavaleta", "name": "Turismo Zavaleta", "type": "Operador turístico", "category": "naturaleza", "image": "https://upload.wikimedia.org/wikipedia/commons/c/ce/M%C3%A1ncora_Beach.jpg", "alt": "Playa de Máncora con el mar y la costa del norte peruano", "rating": null, "reviews": null, "price": null, "address": "Av. Piura 436, Máncora, Talara", "hours": null, "description": "Agencia de viajes con base en Máncora que ofrece excursiones y tours locales para playas, actividades acuáticas y desplazamientos por la costa de Talara. Está registrada en la lista regional de operadores turísticos de la zona.", "tags": [], "services": []},
  {"slug": "mancora-beach-hotel", "name": "Mancora Beach Hotel", "type": "Alojamiento", "category": "playas", "image": "https://upload.wikimedia.org/wikipedia/commons/c/ce/M%C3%A1ncora_Beach.jpg", "alt": "Playa de Máncora con el mar y la costa del norte peruano", "rating": null, "reviews": null, "price": null, "address": "Km 1215 Antigua Panamericana Norte, Máncora", "hours": null, "description": "Hotel de playa sobre la Antigua Panamericana Norte, a km 1215, con cocina gourmet en su Bistro Alma y acceso directo a la playa de Vichayito. Es una opción de tres estrellas con buena valoración de viajeros y una ubicación práctica para caminar a la playa y salir a Máncora centro.", "tags": [], "services": []},
  {"slug": "aranwa-vichayito", "name": "Aranwa Vichayito Beach Resort", "type": "Alojamiento", "category": "playas", "image": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Vichayito_Beach.jpg", "alt": "Playa de Vichayito con arena clara y agua tranquila", "rating": null, "reviews": null, "price": null, "address": "Km 1211 Antigua Panamericana Norte, Vichayito", "hours": null, "description": "Resort de cuatro estrellas sobre la Antigua Panamericana Norte, en km 1211, con habitaciones que suelen tener vistas al mar y balcón y acceso a una zona de playa privada. Es una opción de alojamiento más amplia para quienes buscan comodidad y playa en Vichayito.", "tags": [], "services": []},
  {"slug": "hotel-beso-de-sal", "name": "Hotel Beso de Sal Boutique", "type": "Alojamiento", "category": "playas", "image": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Col%C3%A1n.jpg", "alt": "Playa de Colán con aguas tranquilas y casas de madera sobre pilotes", "rating": null, "reviews": null, "price": null, "address": "Costanera Sur, Colán, Paita", "hours": null, "description": "Hotel boutique sobre la Costanera Sur de Colán, cerca de la playa y de las salineras, para quienes quieren alojarse en el balneario sin salir de la zona. La propiedad se describe como boutique y está entre las opciones recomendadas de Colán en portales de reservas.", "tags": [], "services": []},
  {"slug": "artesania-catacaos", "name": "Artesanía Catacaos", "type": "Artesanía", "category": "cultura", "image": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Cer%C3%A1mica_de_Chulucanas.jpg", "alt": "Cerámica artesanal peruana con diseños costumbristas", "rating": 4.2, "reviews": 22, "price": null, "address": "Calle Comercio 713, Catacaos 20006", "hours": "Lunes a sábado 08:00-19:30; domingo 08:00-16:30", "description": "Mercado de artesanías a tres calles de la Plaza de Armas de Catacaos, a unos 35 minutos en auto del centro de Piura. Se venden filigrana, cerámica, trabajo en madera, sombreros de paja toquilla, cuero y textiles, a precios de productor. Es una parada obligada para comprar recuerdos auténticos de la región.", "tags": [], "services": []},
  {"slug": "cafe-central", "name": "Cafe Central", "type": "Cafetería", "category": "gastronomia", "image": "https://upload.wikimedia.org/wikipedia/commons/6/68/Ceviche_peruano.jpg", "alt": "Ceviche peruano preparado con pescado fresco y limón", "rating": 4.55, "reviews": 5, "price": null, "address": "Av. Loreto 365, Piura", "hours": null, "description": "Café clásico del centro de Piura, popular para desayunos: café con leche de nata, queso cremoso, pan con lechón y leche de vaca. Los precios se describen como accesibles y el ambiente como central y rápido para una parada matutina.", "tags": [], "services": []},
];

export const BUSINESSES: Business[] = BUSINESSES_RAW.map((item) => ({
  ...item,
  rating: item.rating as number,
  reviews: item.reviews as number,
  price: item.price as string,
  hours: item.hours as string,
}));


export const ALBUMS: Album[] = [
  {"id": "album-costa-ciudad", "title": "Costa y ciudad", "trip": "Piura, Catacaos y Máncora", "date": "2026", "cover": "https://upload.wikimedia.org/wikipedia/commons/c/ce/M%C3%A1ncora_Beach.jpg", "photos": ["https://upload.wikimedia.org/wikipedia/commons/c/ce/M%C3%A1ncora_Beach.jpg", "https://upload.wikimedia.org/wikipedia/commons/f/f5/Vichayito_Beach.jpg", "https://upload.wikimedia.org/wikipedia/commons/1/1b/Catacaos.jpg", "https://upload.wikimedia.org/wikipedia/commons/2/2e/Plaza_de_Armas_de_Piura.jpg", "https://upload.wikimedia.org/wikipedia/commons/5/52/Los_%C3%93rganos.jpg"]},
  {"id": "album-sierra-arqueologia", "title": "Sierra y arqueología", "trip": "Ayabaca y Chulucanas", "date": "2026", "cover": "https://upload.wikimedia.org/wikipedia/commons/a/a7/AyabacaTown.jpg", "photos": ["https://upload.wikimedia.org/wikipedia/commons/a/a7/AyabacaTown.jpg", "https://upload.wikimedia.org/wikipedia/commons/d/d4/Cer%C3%A1mica_de_Chulucanas.jpg", "https://upload.wikimedia.org/wikipedia/commons/2/24/Narihuala.jpg", "https://upload.wikimedia.org/wikipedia/commons/5/56/El_%C3%91uro.jpg"]},
  {"id": "album-sabores-mar", "title": "Sabores y mar", "trip": "La Tomasita y el Nuevo Ajicito", "date": "2026", "cover": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Seco_de_chavelo.jpg", "photos": ["https://upload.wikimedia.org/wikipedia/commons/2/2e/Seco_de_chavelo.jpg", "https://upload.wikimedia.org/wikipedia/commons/f/f5/Arroz_con_mariscos.jpg", "https://upload.wikimedia.org/wikipedia/commons/6/68/Ceviche_peruano.jpg", "https://upload.wikimedia.org/wikipedia/commons/5/52/Los_%C3%93rganos.jpg"]}
];


export const STICKERS: Sticker[] = [
  { id: "sticker-primer-paso", name: "Primer paso en Piura", description: "Descubre la Plaza de Armas de Piura.", icon: "landmark", unlocked: true, category: "Inicial" },
  { id: "sticker-guardia-plaza", name: "Guardian de la Plaza", description: "Visita la Plaza de Armas de Piura.", icon: "star", unlocked: true, category: "Cultura" },
  { id: "sticker-explorador-catacaos", name: "Explorador de Catacaos", description: "Recorre Catacaos y sus talleres.", icon: "navigation", unlocked: true, category: "Rutas" },
  { id: "sticker-olas-cabo-blanco", name: "Olas de Cabo Blanco", description: "Conoce el rompiente de Cabo Blanco.", icon: "sun", unlocked: false, category: "Playas" },
  { id: "sticker-cronista-sierra", name: "Cronista de la sierra", description: "Documenta Ayabaca y la ciudadela de Aypate.", icon: "camera", unlocked: false, category: "Naturaleza" },
  { id: "sticker-fan-ceviche", name: "Fan del ceviche", description: "Prueba el ceviche de La Tomasita.", icon: "utensils", unlocked: false, category: "Gastronomía" },
  { id: "sticker-guardia-mar", name: "Guardian del mar", description: "Visita Los Órganos y su fauna marina.", icon: "anchor", unlocked: false, category: "Playas" },
  { id: "sticker-explorador-chulucanas", name: "Explorador de Chulucanas", description: "Descubre la cerámica de Chulucanas.", icon: "heart", unlocked: false, category: "Cultura" },
  { id: "sticker-navegante-costa", name: "Navegante de la costa", description: "Traza el corredor de playas de Talara.", icon: "route", unlocked: false, category: "Rutas" }
];


export const CATEGORY_FILTERS = Array.from(new Set(DESTINOS.map((destination) => destination.category)));

export const getDestination = (slug: string) => DESTINOS.find((destination) => destination.slug === slug);