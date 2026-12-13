/** Módulo compartido (sin "use client"): el servidor y el cliente pueden
 * importar el tipo MapPlace y colorForCategory sin errores de frontera. */

export type MapPlace = {
  key: string;
  name: string;
  lat: number;
  lng: number;
  color: string;
  href?: string;
  subtitle?: string;
};

const CATEGORY_COLORS: Record<string, string> = {
  cultura: "#B8860B",
  gastronomia: "#C2410C",
  playas: "#0E7490",
  naturaleza: "#15803D",
  negocio: "#7C3AED",
};

export function colorForCategory(category: string): string {
  return CATEGORY_COLORS[category] ?? "#1B7A5E";
}
