import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/app/Icon";
import { Rating } from "@/components/ui/Rating";
import { FavoriteButton } from "@/components/modules/FavoriteButton";
import { CATEGORY_META, type Destination, type Favorite } from "@/lib/rutivaData";

export function DestinationCard({
  destination,
  savedFavorite = null,
}: {
  destination: Destination;
  savedFavorite?: Favorite | null;
}) {
  const category = CATEGORY_META[destination.category];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant/70 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={`/destinos/${destination.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <Image
          src={destination.image}
          alt={destination.alt}
          fill
          sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-label-sm ${category.className}`}
        >
          <Icon name={category.icon} className="h-3.5 w-3.5" />
          {category.label}
        </span>
      </Link>

      <FavoriteButton
        variant="icon"
        savedFavorite={savedFavorite}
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
      />

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <Link
          href={`/destinos/${destination.slug}`}
          className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-vivid"
        >
          <h3 className="text-title-md text-on-surface transition group-hover:text-tertiary">
            {destination.name}
          </h3>
        </Link>
        <p className="text-body-sm text-on-surface-variant">{destination.subtitle}</p>
        <p className="inline-flex items-center gap-1 text-label-sm text-on-surface-variant">
          <Icon name="pin" className="h-3.5 w-3.5 shrink-0" />
          {destination.location}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-outline-variant/60 pt-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-label-sm text-on-surface-variant">
            <span className="inline-flex items-center gap-1">
              <Icon name="clock" className="h-3.5 w-3.5" />
              {destination.duration}
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon name="wallet" className="h-3.5 w-3.5" />
              {destination.price}
            </span>
          </div>
          <Rating value={destination.rating} reviews={destination.reviews} />
        </div>
      </div>
    </article>
  );
}