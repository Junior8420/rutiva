import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/app/Icon";

const itinerary = [
  { number: 1, name: "Plaza de Armas", time: "09:00" },
  { number: 2, name: "Casa Museo Miguel Grau", time: "10:00" },
  { number: 3, name: "Catacaos", time: "12:00" },
];

export function RouteCard() {
  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl border border-outline-variant bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Icon name="compass" className="h-5 w-5 shrink-0 text-tertiary" />
          <h2 className="text-headline-md text-on-surface">
            Explora rutas sugeridas
          </h2>
        </div>
        <Link
          href="/rutas"
          className="shrink-0 text-label-lg text-tertiary hover:underline"
        >
          Ver todas →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="relative min-h-[240px] overflow-hidden rounded-2xl sm:col-span-5">
          <Image
            src="/images/rutiva/route-cathedral.jpg"
            alt="Catedral de Catacaos bajo cielo soleado en Piura"
            fill
            sizes="(min-width:640px) 280px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4">
            <span className="self-start rounded-full bg-tertiary px-3 py-1 text-label-sm text-on-tertiary">
              Ruta de 1 día
            </span>
            <div>
              <h3 className="text-title-md text-white">
                Aventura Cultural en Catacaos
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-body-sm text-on-primary-container">
                <span className="inline-flex items-center gap-1">
                  <Icon name="motorcycle" className="h-4 w-4" />
                  8 h
                </span>
                <span className="inline-flex items-center gap-1">
                  <Icon name="wallet" className="h-4 w-4" />
                  S/ 67 aprox.
                </span>
                <span className="inline-flex items-center gap-1 text-amber-gold">
                  <Icon
                    name="star"
                    className="h-4 w-4 fill-amber-gold"
                  />
                  4.8 (124)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-surface-container-low p-4 sm:col-span-7">
          <ol className="flex flex-col gap-4">
            {itinerary.map((stop) => (
              <li key={stop.name} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tertiary text-label-sm text-on-tertiary">
                  {stop.number}
                </span>
                <div>
                  <p className="text-label-sm text-on-surface">{stop.name}</p>
                  <p className="text-body-sm text-on-surface-variant tabular-nums">
                    {stop.time}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/rutas?destino=aventura-cultural-catacaos"
            className="mt-4 inline-flex min-h-[44px] items-center justify-center border-t border-outline-variant pt-3 text-center text-label-sm text-tertiary hover:underline"
          >
            Ver itinerario completo <span aria-hidden>↓</span>
          </Link>
        </div>
      </div>
    </article>
  );
}