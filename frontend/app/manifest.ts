import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rutiva — Explora Piura",
    short_name: "Rutiva",
    description:
      "Descubre destinos reales de Piura, arma rutas con transporte y presupuesto, guarda favoritos y colecciona recuerdos.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf9f2",
    theme_color: "#062726",
    lang: "es",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
