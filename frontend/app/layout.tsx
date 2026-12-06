import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Poppins } from "next/font/google";
import { RutivaShell } from "@/components/app/RutivaShell";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Rutiva — Explora, descubre y comparte",
  description:
    "Página web para descubrir destinos del Perú, planificar recorridos y compartir experiencias de viaje. Piloto en Piura.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface text-on-surface">
        <RutivaShell>{children}</RutivaShell>
      </body>
    </html>
  );
}