import { AlbumCard } from "@/components/home/AlbumCard";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { HomeHero } from "@/components/home/HomeHero";
import { MapCard } from "@/components/home/MapCard";
import { PlannerCard } from "@/components/home/PlannerCard";
import { RouteCard } from "@/components/home/RouteCard";
import { StickerCollection } from "@/components/home/StickerCollection";
import { LandingPresentacion } from "@/components/home/LandingPresentacion";
import { createClient } from "@/lib/supabase/server";
import { getDestinations } from "@/lib/api";

export const instant = false;

export default async function Home() {
  // La portada explica qué es Rutiva y ofrece registro/inicio de sesión
  // (patrón tipo NetAcad). Con sesión activa, los CTAs de auth desaparecen.
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const authenticated = Boolean(session?.user);

  // Visitantes sin sesion ven la presentacion (que es Rutiva, mision,
  // vision, como ayuda) antes que la app completa.
  if (!authenticated) {
    return <LandingPresentacion />;
  }

  const destinations = await getDestinations();
  const searchItems = destinations.map((d) => ({
    slug: d.slug,
    name: d.name,
    category: d.category,
  }));

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <HomeHero authenticated={authenticated} searchItems={searchItems} />
      <CategoryGrid />

      <section className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <RouteCard />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-6 lg:gap-6">
          <MapCard />
          <PlannerCard />
        </div>
      </section>

      <section className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <StickerCollection />
        </div>
        <div className="lg:col-span-6">
          <AlbumCard />
        </div>
      </section>
    </div>
  );
}
