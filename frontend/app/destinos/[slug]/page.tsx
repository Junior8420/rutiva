import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/app/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Rating } from "@/components/ui/Rating";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DestinationCard } from "@/components/modules/DestinationCard";
import { DestinationReviews } from "@/components/modules/DestinationReviews";
import { PlacesMap } from "@/components/modules/PlacesMap";
import { FavoriteButton } from "@/components/modules/FavoriteButton";
import { CATEGORY_META } from "@/lib/rutivaData";
import { getFavorites, getDestinationBySlug, getDestinations } from "@/lib/api";
import { createClient } from "@/lib/supabase/server";
import type { Favorite } from "@/lib/rutivaData";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getDestinationBySlug(slug);
  const destination = result?.destination;
  return {
    title: destination ? `${destination.name} · Rutiva` : "Destino · Rutiva",
    description: destination?.description,
  };
}

function Fact({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-surface-container-low p-3">
      <div className="flex items-center gap-2 text-on-surface-variant">
        <Icon name={icon} className="h-4 w-4 shrink-0" />
        <span className="text-label-sm">{label}</span>
      </div>
      <p className="mt-1 text-sm font-semibold text-on-surface">{value}</p>
    </div>
  );
}

export const instant = false;

export default async function DestinoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [result, destinations] = await Promise.all([
    getDestinationBySlug(slug),
    getDestinations(),
  ]);
  if (!result) notFound();

  const { destination, detail: fetchedDetail } = result;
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
  const currentSavedFavorite =
    savedFavorites[`/destinos/${destination.slug}`] ?? null;
  const detail = fetchedDetail ?? {
    stops: [],
    gallery: [destination.image],
    reviews: [],
  };
  const category = CATEGORY_META[destination.category];
  const gallery = detail.gallery.length > 0 ? detail.gallery : [destination.image];
  // "Cercanos": misma categoría primero, luego el resto (comparables entre sí).
  const related = [
    ...destinations.filter(
      (item) => item.slug !== destination.slug && item.category === destination.category,
    ),
    ...destinations.filter(
      (item) => item.slug !== destination.slug && item.category !== destination.category,
    ),
  ].slice(0, 3);

  // SEO: datos estructurados de atractivo turístico para Google.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: destination.name,
    description: destination.description,
    image: destination.image,
    ...(destination.lat != null && destination.lng != null
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: destination.lat,
            longitude: destination.lng,
          },
        }
      : {}),
    address: {
      "@type": "PostalAddress",
      addressRegion: "Piura",
      addressCountry: "PE",
    },
  };

  return (
    <div className="flex flex-col gap-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        backHref="/destinos"
        backLabel="Destinos"
        eyebrow={category.label}
        title={destination.name}
        description={destination.description}
        actions={
          <>
            <Button
              href={`/rutas?destino=${destination.slug}`}
              icon={<Icon name="route" className="h-4 w-4" />}
            >
              Ver rutas
            </Button>
            <Button href="/mapa" variant="outline" icon={<Icon name="map" className="h-4 w-4" />}>
              Mapa
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {gallery.length === 1 ? (
            // Una sola imagen: héroe a todo el ancho (evita media grilla vacía).
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              <Image
                src={gallery[0]}
                alt={destination.alt}
                fill
                priority
                sizes="(min-width:1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:row-span-2">
                <Image
                  src={gallery[0]}
                  alt={destination.alt}
                  fill
                  priority
                  sizes="(min-width:1024px) 66vw, 100vw"
                  className="object-cover"
                />
              </div>
              {gallery.slice(1, 3).map((src, index) => (
                <div
                  key={`${src}-${index}`}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={src}
                    alt={`${destination.name} · vista ${index + 2}`}
                    fill
                    sizes="(min-width:1024px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="flex flex-col gap-4 lg:col-span-4">
          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="amber">
                <Icon name={category.icon} className="h-3.5 w-3.5" />
                {category.label}
              </Badge>
              <Rating value={destination.rating} reviews={destination.reviews} />
            </div>
            <h2 className="mt-3 text-title-md text-on-surface">{destination.subtitle}</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              {destination.location} · {destination.duration}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Fact icon="clock" label="Duración" value={destination.duration} />
              <Fact icon="wallet" label="Presupuesto" value={destination.price ?? "Sin precio"} />
              <Fact icon="pin" label="Ubicación" value={destination.location} />
              <Fact
                icon="star"
                label="Calificación"
                value={
                  destination.rating === null || destination.rating === undefined
                    ? "Sin calificación"
                    : `${destination.rating} · ${destination.reviews ?? 0}`
                }
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {destination.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface-container-low px-2.5 py-1 text-label-sm text-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-4">
              <FavoriteButton
                variant="text"
                savedFavorite={currentSavedFavorite}
                type="destino"
                title={destination.name}
                detail={destination.subtitle}
                location={destination.location}
                image={destination.image}
                alt={destination.alt}
                meta={[destination.duration, destination.price].filter(Boolean).join(" · ") || "Destino"}
                rating={destination.rating}
                reviews={destination.reviews}
                href={`/destinos/${destination.slug}`}
                className="w-full"
              />
            </div>
          </div>

          <div className="rounded-3xl bg-primary p-5 text-on-primary shadow-md">
            <h2 className="text-title-md text-white">Ruta sugerida</h2>
            <p className="mt-1 text-body-sm text-on-primary-container">
              Revisa la propuesta de itinerario y guárdala en tus favoritos.
            </p>
            <Button
              className="mt-4 w-full"
              href={`/rutas?destino=${destination.slug}`}
              icon={<Icon name="route" className="h-4 w-4" />}
            >
              Ver ruta
            </Button>
          </div>
        </aside>
      </div>

      {detail.stops.length > 0 ? (
        <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeader
            title="Itinerario sugerido"
            description="Una propuesta flexible para organizar tu visita."
            icon="route"
            actionLabel="Ver rutas"
            href={`/rutas?destino=${destination.slug}`}
          />
          <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {detail.stops.map((stop, index) => (
              <li
                key={`${stop.time}-${stop.name}`}
                className="rounded-2xl border border-outline-variant/60 bg-surface-cream p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-tertiary-container text-label-sm font-semibold text-on-tertiary-container">
                    {index + 1}
                  </span>
                  <span className="text-label-sm font-semibold text-on-surface-variant">{stop.time}</span>
                </div>
                <p className="mt-2 text-title-md text-on-surface">{stop.name}</p>
                {stop.note ? (
                  <p className="mt-1 text-body-sm text-on-surface-variant">{stop.note}</p>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {destination.lat != null && destination.lng != null ? (
        <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeader
            title="Ubicación"
            description="Encuéntralo en el mapa y navega hasta el lugar."
            icon="pin"
          />
          <div className="mt-4">
            <PlacesMap
              places={[
                {
                  key: `destino-${destination.slug}`,
                  name: destination.name,
                  lat: destination.lat,
                  lng: destination.lng,
                  color: CATEGORY_META[destination.category]?.className?.includes("amber")
                    ? "#B8860B"
                    : "#1B7A5E",
                },
              ]}
              height="300px"
            />
          </div>
          <div className="mt-3">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${destination.lat},${destination.lng}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-amber-vivid px-4 text-sm font-semibold text-forest-deep"
            >
              <span aria-hidden>↗</span> Cómo llegar (Google Maps)
            </a>
          </div>
        </section>
      ) : null}

      <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6">
        <SectionHeader
          title="Reseñas de viajeros"
          description="Opiniones reales de usuarios con cuenta en Rutiva."
          icon="star"
        />
        <div className="mt-4">
          <DestinationReviews slug={destination.slug} />
        </div>
      </section>

      <section>
        <SectionHeader
          title="Destinos cercanos"
          description="Ideas para combinar con esta visita."
          icon="compass"
          actionLabel="Ver todos"
          href="/destinos"
        />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <DestinationCard
              key={item.slug}
              destination={item}
              savedFavorite={savedFavorites[`/destinos/${item.slug}`] ?? null}
            />
          ))}
        </div>
      </section>
    </div>
  );
}