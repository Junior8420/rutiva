import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/app/Icon";
import { Rating } from "@/components/ui/Rating";
import type { Business } from "@/lib/rutivaData";

export function BusinessCard({ business }: { business: Business }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant/70 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={`/empresas/${business.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
      >
        <Image
          src={business.image}
          alt={business.alt}
          fill
          sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-tertiary shadow-sm">
          <Icon name="store" className="h-5 w-5" />
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-label-sm font-semibold text-on-surface">
          {business.type}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-title-md text-on-surface">{business.name}</h3>
          <Rating value={business.rating} reviews={business.reviews} />
        </div>
        <p className="text-body-sm text-on-surface-variant">{business.description}</p>
        <p className="inline-flex items-start gap-1 text-label-sm text-on-surface-variant">
          <Icon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {business.address}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2">
          {business.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-surface-container-low px-2 py-0.5 text-label-sm text-on-surface-variant"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 border-t border-outline-variant/60 pt-3">
          <span className="text-label-sm text-on-surface-variant">{business.price}</span>
          <div className="flex items-center gap-2">
            {business.whatsapp ? (
              <a
                href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hola, los contacto desde Rutiva sobre ${business.name}`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-emerald-vivid px-3 text-label-sm font-semibold text-white transition hover:opacity-90"
              >
                <Icon name="comment" className="h-4 w-4" />
                WhatsApp
              </a>
            ) : null}
            <Link
              href={`/empresas/${business.slug}`}
              className="inline-flex items-center gap-1 text-label-sm font-semibold text-tertiary hover:underline"
            >
              Ver perfil
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}