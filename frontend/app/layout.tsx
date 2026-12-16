import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Playfair_Display, Poppins } from "next/font/google";
import { RutivaShell } from "@/components/app/RutivaShell";
import { createClient } from "@/lib/supabase/server";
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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://rutiva.vercel.app"
  ),
  title: {
    default: "Rutiva — Explora, descubre y comparte",
    template: "%s · Rutiva",
  },
  description:
    "Página web para descubrir destinos del Perú, planificar recorridos y compartir experiencias de viaje. Piloto en Piura.",
  openGraph: {
    type: "website",
    siteName: "Rutiva",
    locale: "es_PE",
    title: "Rutiva — Explora, descubre y comparte",
    description:
      "Descubre destinos, arma rutas y comparte experiencias en Piura, Perú.",
    url: "/",
    images: [
      {
        url: "/images/rutiva/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Rutiva, piloto de viajes en Piura",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rutiva — Explora, descubre y comparte",
    description:
      "Descubre destinos, arma rutas y comparte experiencias en Piura, Perú.",
    images: ["/images/rutiva/hero.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

// El shell depende de la sesion (visitante = solo portada, sin sidebar).
export const instant = false;

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  // El shell depende de la sesion (visitante = solo portada, sin sidebar).
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return (
    <html
      lang="es"
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface text-on-surface">
        <RutivaShell authenticated={Boolean(session?.user)}>
          {children}
        </RutivaShell>
        <Analytics />
      </body>
    </html>
  );
}