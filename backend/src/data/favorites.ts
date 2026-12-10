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