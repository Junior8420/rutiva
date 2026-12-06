export interface NavLink {
  href: string;
  label: string;
}

export interface Module {
  title: string;
  href: string;
  description: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: "/destinos", label: "Destinos" },
  { href: "/explorar", label: "Explorar" },
  { href: "/mapa", label: "Mapa" },
  { href: "/planificador", label: "Planificador" },
  { href: "/exploradores", label: "Exploradores" },
  { href: "/comunidad", label: "Comunidad" },
];

export const MODULES: Module[] = [
  {
    title: "Destinos",
    href: "/destinos",
    description:
      "Fichas de atractivos, playas, paisajes, sitios culturales y servicios con ubicación y estado de verificación.",
  },
  {
    title: "Explorar",
    href: "/explorar",
    description:
      "Búsqueda y filtros por departamento, provincia, distrito, categoría, intereses, presupuesto, tiempo y transporte.",
  },
  {
    title: "Mapa",
    href: "/mapa",
    description:
      "Marcadores de destinos, negocios y descubrimientos, con enlaces a aplicaciones de mapas.",
  },
  {
    title: "Planificador",
    href: "/planificador",
    description:
      "Itinerarios sugeridos según origen, duración, transporte, presupuesto e intereses.",
  },
  {
    title: "Exploradores",
    href: "/exploradores",
    description:
      "Publicaciones de descubrimientos con fotografías, referencias y consejos, sujetas a revisión.",
  },
  {
    title: "Mi Álbum",
    href: "/album",
    description:
      "Recuerdos y fotografías organizados por viaje o destino.",
  },
  {
    title: "Estampitas",
    href: "/estampitas",
    description:
      "Insignias disponibles y colección de logros de cada usuario.",
  },
  {
    title: "Comunidad",
    href: "/comunidad",
    description:
      "Publicaciones, comentarios, reacciones, favoritos y reportes de la comunidad.",
  },
  {
    title: "Perfil y negocios",
    href: "/perfil",
    description:
      "Datos personales, favoritos, álbum y perfiles de prestadores turísticos.",
  },
];