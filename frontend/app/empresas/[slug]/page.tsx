import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Icon } from "@/components/app/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BusinessCard } from "@/components/modules/BusinessCard";
import { FavoriteButton } from "@/components/modules/FavoriteButton";
import { getFavorites, getBusinessBySlug, getBusinesses } from "@/lib/api";
import { createClient } from "@/lib/supabase/server";
import type { Favorite } from "@/lib/rutivaData";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);
  return {
    title: business ? `${business.name} · Rutiva` : "Negocio · Rutiva",
    description: business?.description,
  };
}

const reviews = [
  {
    name: "Ana Torres",
    tone: 0,
    rating: 5,
    date: "12 nov 2026",
    text: "Muy buen atendimiento y lugar bien cuidado. La experiencia superó mi expectativa.",
  },
  {
    name: "Marcos Vela",
    tone: 1,
    rating: 4,
    date: "28 oct 2026",
    text: "Buena opción. Recomiendo confirmar horarios antes de ir, sobre todo en fin de semana.",
  },
  {
    name: "Sofía Ríos",
    tone: 2,
    rating: 5,
    date: "09 oct 2026",
    text: "El equipo fue amable y la información clara. Volvería con la familia.",
  },
];

interface Review {
  name: string;
  tone: number;
  rating: number;
  date: string;
  text: string;
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-2xl border border-outline-variant/60 bg-surface-cream p-4">
      <div className="flex items-center gap-2">
        <Avatar name={review.name} tone={review.tone} className="h-9 w-9 text-[10px]" />
        <div className="min-w-0">
          <p className="text-label-sm text-on-surface">{review.name}</p>
          <Rating value={review.rating} />
        </div>
      </div>
      <p className="mt-2 text-body-sm leading-5 text-on-surface">{review.text}</p>
      <p className="mt-1 text-label-sm text-on-surface-variant">{review.date}</p>
    </div>
  );
}

export const instant = false;

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [business, businesses] = await Promise.all([
    getBusinessBySlug(slug),
    getBusinesses(),
  ]);
  if (!business) notFound();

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
  const savedFavorite =
    favorites.find(
      (favorite) =>
        favorite.type === "negocio" &&
        favorite.href === `/empresas/${business.slug}`,
    ) ?? null;

  const similar = businesses.filter((item) => item.slug !== business.slug).slice(0, 3);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative h-64 overflow-hidden rounded-3xl sm:h-80">
        <Image
          src={business.image}
          alt={business.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/25 to-transparent" />
        <Link
          href="/empresas"
          className="absolute left-4 top-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/95 px-3 text-label-sm font-semibold text-on-surface shadow-sm"
        >
          <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
          Empresas
        </Link>
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
          <Badge variant="amber" className="bg-white/95 text-amber-vivid">
            <Icon name="store" className="h-3.5 w-3.5" />
            {business.type}
          </Badge>
          <h1 className="mt-2 max-w-3xl text-[32px] leading-[36px] font-bold tracking-tight sm:text-[40px] sm:leading-[44px]">
            {business.name}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-body-sm text-on-primary-container">
            <span className="inline-flex items-center gap-1">
              <Icon name="pin" className="h-4 w-4" />
              {business.address}
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon name="clock" className="h-4 w-4" />
              {business.hours}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8">
          <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <SectionHeader title="Sobre el negocio" icon="store" />
            <p className="mt-3 text-body-md leading-6 text-on-surface-variant">
              {business.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {business.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface-container-low px-2.5 py-1 text-label-sm text-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <SectionHeader title="Servicios" icon="check" />
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {business.services.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-2 rounded-2xl bg-surface-cream px-3 py-2.5 text-body-sm text-on-surface"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tertiary-container text-tertiary">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  {service}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <SectionHeader
              title="Reseñas"
              icon="star"
              actionLabel="Escribir reseña"
              href="/perfil"
            />
            <div className="mt-4 flex flex-col gap-3">
              {reviews.map((review) => (
                <ReviewCard key={review.name} review={review} />
              ))}
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-4 lg:col-span-4">
          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <h2 className="text-headline-md text-on-surface">Contacto</h2>
            <div className="mt-3 flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-on-surface-variant" />
                <div>
                  <p className="text-label-sm text-on-surface-variant">Dirección</p>
                  <p className="text-body-sm text-on-surface">{business.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-on-surface-variant" />
                <div>
                  <p className="text-label-sm text-on-surface-variant">Horario</p>
                  <p className="text-body-sm text-on-surface">{business.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Icon name="wallet" className="mt-0.5 h-4 w-4 shrink-0 text-on-surface-variant" />
                <div>
                  <p className="text-label-sm text-on-surface-variant">Presupuesto</p>
                  <p className="text-body-sm text-on-surface">{business.price}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Icon name="star" className="mt-0.5 h-4 w-4 shrink-0 text-on-surface-variant" />
                <div>
                  <p className="text-label-sm text-on-surface-variant">Calificación</p>
                  <Rating value={business.rating} reviews={business.reviews} />
                </div>
              </div>
            </div>
            <div className="mt-4">
              <FavoriteButton
                variant="text"
                savedFavorite={savedFavorite}
                type="negocio"
                title={business.name}
                detail={[business.type, business.price].filter(Boolean).join(" · ") || "Negocio"}
                location={business.address}
                image={business.image}
                alt={business.alt}
                meta={
                  [
                    business.hours,
                    business.rating !== null && business.rating !== undefined
                      ? `${business.rating}/5`
                      : null,
                    business.reviews ? `${business.reviews} reseñas` : null,
                  ]
                    .filter(Boolean)
                    .join(" · ") || "Sin datos adicionales"
                }
                rating={business.rating}
                reviews={business.reviews}
                href={`/empresas/${business.slug}`}
                className="w-full"
              />
            </div>
          </div>

          <div className="relative h-48 overflow-hidden rounded-3xl border border-outline-variant/70 bg-surface-variant">
            <svg
              viewBox="0 0 400 200"
              preserveAspectRatio="xMidYMid slice"
              className="h-full w-full"
              aria-label="Mapa aproximado del negocio"
            >
              <rect width="400" height="200" fill="#EAE8E1" />
              <path d="M0 0H160C120 60 180 120 130 200H0Z" fill="#C8E9E7" />
              <path d="M200 20 320 10 400 40V200H200V20Z" fill="#DDE4E3" />
              <path d="M40 160 150 90 260 120 370 50" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
              <path d="M40 160 150 90 260 120 370 50" fill="none" stroke="#1B7A5E" strokeWidth="3" strokeDasharray="8 4" />
            </svg>
            <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-amber-vivid text-forest-deep shadow-lg">
              <Icon name="pin" className="h-5 w-5" />
            </span>
            <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2 py-1 text-label-sm text-on-surface">
              {business.address}
            </span>
          </div>
        </aside>
      </div>

      <section>
        <SectionHeader
          title="Negocios similares"
          icon="store"
          actionLabel="Ver todos"
          href="/empresas"
        />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {similar.map((item) => (
            <BusinessCard key={item.slug} business={item} />
          ))}
        </div>
      </section>
    </div>
  );
}