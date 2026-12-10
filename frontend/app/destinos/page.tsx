import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/app/Icon";
import { DestinationCard } from "@/components/modules/DestinationCard";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CATEGORY_META, type Category, type Favorite } from "@/lib/rutivaData";
import { getFavorites, getDestinations } from "@/lib/api";
import { createClient } from "@/lib/supabase/server";

const categories = Object.entries(CATEGORY_META) as Array<[Category, (typeof CATEGORY_META)[Category]]>;

export const instant = false;

export default async function DestinosPage() {
  const destinations = await getDestinations();

  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  let favorites: Favorite[] = [];
  if (session?.access_token) {
    try {
      favorites = await getFavorites(session.access_token);
    } catch {
      favorites = [];
    }
  }
  const savedFavorites = Object.fromEntries(
    favorites.map((favorite) => [favorite.href, favorite]),
  );

  const featured = destinations.find((destination) => destination.featured) ?? destinations[0];
  const rest = destinations.filter((destination) => destination.slug !== featured.slug).slice(0, 6);
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Catálogo"
        title="Destinos"
        description="Fichas de atractivos, playas, paisajes, sitios culturales y servicios con ubicación y estado de verificación. Explora por categorías o encuentra tu próximo plan."
        actions={
          <Button href="/explorar" icon={<Icon name="search" className="h-4 w-4" />}>
            Buscar destino
          </Button>
        }
      />

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Link
          href={`/destinos/${featured.slug}`}
          className="relative col-span-1 block min-h-[280px] overflow-hidden rounded-3xl lg:col-span-8"
        >
          <Image
            src={featured.image}
            alt={featured.alt}
            fill
            sizes="(min-width:1024px) 66vw, 100vw"
            className="object-cover transition duration-300 hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-label-sm backdrop-blur">
              <Icon name={CATEGORY_META[featured.category].icon} className="h-3.5 w-3.5" />
              {CATEGORY_META[featured.category].label}
            </span>
            <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight sm:text-4xl">
              {featured.name}
            </h2>
            <p className="mt-1 max-w-lg text-body-sm text-on-primary-container">
              {featured.subtitle} · {featured.location}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-label-sm font-semibold text-amber-gold">
              Ver ficha
              <Icon name="arrow-right" className="h-4 w-4" />
            </span>
          </div>
        </Link>

        <div className="flex flex-col gap-3 rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm lg:col-span-4">
          <h2 className="text-headline-md text-on-surface">Explora por categoría</h2>
          <p className="text-body-sm text-on-surface-variant">
            Elige un estilo de viaje y nosotros ordenamos las opciones para ti.
          </p>
          <div className="grid grid-cols-1 gap-2">
            {categories.map(([value, meta]) => (
              <Link
                key={value}
                href={`/explorar?categoria=${value}`}
                className="flex min-h-[44px] items-center gap-3 rounded-2xl border border-outline-variant/70 px-3 text-sm font-semibold text-on-surface transition hover:bg-surface-container-low"
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${meta.className}`}>
                  <Icon name={meta.icon} className="h-4 w-4" />
                </span>
                <span className="flex-1">{meta.label}</span>
                <Icon name="chevron-right" className="h-4 w-4 text-on-surface-variant" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionHeader
          title="Destinos destacados"
          description="Una selección de planes para empezar, con duración y presupuesto aproximado."
          icon="compass"
          actionLabel="Ver todos"
          href="/explorar"
        />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((destination) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              savedFavorite={savedFavorites[`/destinos/${destination.slug}`] ?? null}
            />
          ))}
        </div>
      </section>
    </div>
  );
}