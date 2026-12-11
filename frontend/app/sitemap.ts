import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://rutiva.vercel.app";

const routes: Array<[path: string, priority: number]> = [
  ["/", 1],
  ["/explorar", 0.9],
  ["/destinos", 0.9],
  ["/rutas", 0.9],
  ["/planificador", 0.8],
  ["/mapa", 0.7],
  ["/comunidad", 0.7],
  ["/exploradores", 0.6],
  ["/estampitas", 0.5],
  ["/album", 0.5],
  ["/como-moverte", 0.6],
  ["/para-negocios", 0.5],
  ["/ayuda", 0.4],
  ["/privacidad", 0.3],
  ["/terminos", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(([path, priority]) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "weekly",
    priority,
  }));
}