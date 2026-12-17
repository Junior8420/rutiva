import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/app/Icon";
import { getBusinesses, getDestinations, getRoutesWithDetails } from "@/lib/api";

/**
 * Página de presentación para visitantes (sin sesión). Modelo basado en la
 * investigación de landings de viaje que convierten: promesa específica +
 * prueba real (números de la plataforma) + una sola acción principal.
 * La app completa aparece al crear cuenta o iniciar sesión.
 */
export async function LandingPresentacion() {
  // Prueba real: los números salen de la base de datos, no se inventan.
  const [destinations, businesses, routesWithDetails] = await Promise.all([
    getDestinations(),
    getBusinesses(),
    getRoutesWithDetails(),
  ]);

  const stats = [
    { value: `${destinations.length}`, label: "destinos con ubicación exacta" },
    { value: `${businesses.length}`, label: "negocios locales verificados" },
    { value: `${routesWithDetails.length}`, label: "rutas listas para recorrer" },
    { value: "100%", label: "datos reales de Piura" },
  ];

  // Teaser de destinos destacados (fotos y fichas públicas).
  const featuredSlugs = ["mancora", "catacaos", "colan"];
  const featured = featuredSlugs
    .map((slug) => destinations.find((d) => d.slug === slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <div className="flex flex-col gap-10 sm:gap-14">
      {/* HERO cinematográfico estilo parallax: a sangre, texto sobre la
          foto, capas que se mueven a distinta velocidad al hacer scroll */}
      <section className="relative -mx-4 flex min-h-[560px] flex-col justify-end overflow-hidden sm:-mx-6 sm:min-h-[640px] lg:min-h-[680px]">
        <div className="parallax-layer absolute inset-0">
          <Image
            src="/images/rutiva/playas.jpg"
            alt="Playa de Piura, Perú"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 pb-14 sm:px-10 sm:pb-20">
          <p className="text-label-sm font-semibold uppercase tracking-[0.35em] text-white/80">
            Turismo y rutas · Piura, Perú
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Descubre la Piura real
          </h1>
          <p className="mt-2 max-w-3xl font-display text-5xl italic leading-[1.05] text-amber-gold sm:text-6xl lg:text-7xl">
            donde el verano nunca termina
          </p>
          <p className="mt-5 max-w-md text-body-md leading-6 text-white/85">
            Un viaje por playas, desiertos y bosques secos con rutas listas,
            transporte y presupuesto — todo con datos reales.
          </p>
          <div className="mt-7 flex items-center gap-4">
            <Link
              href="/auth?modo=registro"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-amber-gold px-7 text-label-lg font-semibold text-forest-deep shadow-lg transition hover:scale-[1.03] hover:opacity-95"
            >
              Crear mi cuenta gratis
              <Icon name="arrow-right" className="h-4 w-4 -rotate-45" />
            </Link>
            <Link
              href="#como-te-ayuda"
              aria-label="Ver cómo funciona"
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/50 text-white backdrop-blur transition hover:scale-[1.06] hover:bg-white/10"
            >
              <Icon name="arrow-down" className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FRANJA DE PRUEBA: números reales de la plataforma */}
      <section className="grid grid-cols-2 gap-3 rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:grid-cols-4 sm:p-6">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
            <span className="font-display text-3xl font-bold text-forest-deep sm:text-4xl">
              {stat.value}
            </span>
            <span className="text-label-sm leading-4 text-on-surface-variant">
              {stat.label}
            </span>
          </div>
        ))}
      </section>

      {/* TEASER: destinos que ya están en el mapa */}
      <section>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-label-sm font-semibold uppercase tracking-[0.2em] text-tertiary">
              Ya están en el mapa
            </p>
            <h2 className="mt-1 font-display text-3xl leading-snug text-on-surface">
              Un adelanto de lo que vas a explorar
            </h2>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {featured.map((destination) => (
            <Link
              key={destination.slug}
              href={`/destinos/${destination.slug}`}
              className="group overflow-hidden rounded-3xl border border-outline-variant/70 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={destination.image}
                  alt={destination.alt}
                  fill
                  sizes="(min-width:640px) 33vw, 100vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-title-md text-on-surface">
                  {destination.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-body-sm text-on-surface-variant">
                  {destination.subtitle}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-label-sm font-semibold text-tertiary">
                  Ver destino
                  <Icon name="arrow-right" className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Qué es Rutiva */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="text-label-sm font-semibold uppercase tracking-[0.2em] text-tertiary">
            Qué es Rutiva
          </p>
          <h2 className="mt-2 font-display text-3xl leading-snug text-on-surface">
            Tu compañero de viaje por Piura
          </h2>
          <p className="mt-4 text-body-md leading-7 text-on-surface-variant">
            Rutiva es una plataforma digital de turismo pensada para Piura:
            reúne destinos reales —playas, cultura, naturaleza y gastronomía—
            con información verificada, mapas interactivos y herramientas para
            planificar tu recorrido de principio a fin.
          </p>
          <p className="mt-3 text-body-md leading-7 text-on-surface-variant">
            No es un catálogo más: es una comunidad donde los viajeros guardan
            sus lugares favoritos, coleccionan recuerdos, dejan reseñas
            reales y apoyan a los negocios locales.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tertiary-container text-forest-deep">
              <Icon name="map" className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-title-md text-on-surface">
              Destinos con mapa real
            </h3>
            <p className="mt-1 text-body-sm leading-5 text-on-surface-variant">
              Playas, huacas, cataratas y pueblos con ubicación exacta y cómo
              llegar.
            </p>
          </div>
          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-gold/30 text-forest-deep">
              <Icon name="route" className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-title-md text-on-surface">
              Rutas con presupuesto
            </h3>
            <p className="mt-1 text-body-sm leading-5 text-on-surface-variant">
              Arma tu recorrido eligiendo qué visitar y cómo moverte, con costo
              estimado.
            </p>
          </div>
          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tertiary-container text-forest-deep">
              <Icon name="album" className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-title-md text-on-surface">
              Recuerdos de viaje
            </h3>
            <p className="mt-1 text-body-sm leading-5 text-on-surface-variant">
              Sube tus fotos, crea tu álbum privado y colecciona estampitas de
              cada lugar.
            </p>
          </div>
          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-gold/30 text-forest-deep">
              <Icon name="community" className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-title-md text-on-surface">
              Comunidad real
            </h3>
            <p className="mt-1 text-body-sm leading-5 text-on-surface-variant">
              Reseñas de viajeros con cuenta —nada de opiniones anónimas
              falsas— y negocios locales.
            </p>
          </div>
        </div>
      </section>

      {/* Misión y visión */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
        <div className="rounded-3xl bg-forest-deep p-6 sm:p-8">
          <p className="text-label-sm font-semibold uppercase tracking-[0.2em] text-amber-gold">
            Misión
          </p>
          <p className="mt-3 text-body-md leading-7 text-on-primary-container">
            Acercar a locales y visitantes a lo mejor de Piura con información
            real y verificada, rutas que cualquiera puede planificar y una
            comunidad que comparte sus experiencias sin filtros.
          </p>
        </div>
        <div className="rounded-3xl border border-outline-variant/70 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-label-sm font-semibold uppercase tracking-[0.2em] text-tertiary">
            Visión
          </p>
          <p className="mt-3 text-body-md leading-7 text-on-surface-variant">
            Ser la plataforma de referencia del turismo en Piura y expandirnos
            a todo el Perú, conectando a los viajeros con los destinos y los
            negocios locales que hacen única cada región.
          </p>
        </div>
      </section>

      {/* Cómo ayuda — BENTO GRID (celdas de distintos tamaños) */}
      <section
        id="como-te-ayuda"
        className="rounded-3xl border border-outline-variant/70 bg-white p-6 shadow-sm sm:p-8"
      >
        <p className="text-label-sm font-semibold uppercase tracking-[0.2em] text-tertiary">
          Cómo te ayuda Rutiva
        </p>
        <h2 className="mt-2 font-display text-3xl leading-snug text-on-surface">
          De la idea al recorrido, paso a paso
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Celda grande con foto: Descubre (con parallax) */}
          <div className="reveal relative min-h-[280px] overflow-hidden rounded-3xl md:col-span-3 md:row-span-2">
            <div className="parallax-layer absolute inset-0">
              <Image
                src="/images/rutiva/playas.jpg"
                alt="Playa de Piura"
                fill
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/40 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-end p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur">
                <Icon name="compass" className="h-5 w-5" />
              </span>
              <span className="mt-3 font-display text-2xl text-white/70">
                01
              </span>
              <h3 className="mt-1 font-display text-3xl text-white">
                Descubre
              </h3>
              <p className="mt-1 max-w-xs text-body-sm leading-5 text-white/85">
                Explora destinos reales con fotos, ubicación en el mapa y
                detalles de cada lugar.
              </p>
            </div>
          </div>
          {/* Celdas complementarias */}
          {[
            {
              n: "02",
              icon: "route" as const,
              title: "Planifica",
              text: "Elige qué visitar y cómo moverte; Rutiva te arma la ruta con tiempo y presupuesto.",
              span: "md:col-span-3",
            },
            {
              n: "03",
              icon: "heart" as const,
              title: "Guarda",
              text: "Marca tus favoritos y lleva tu plan el día del viaje.",
              span: "md:col-span-2",
            },
            {
              n: "04",
              icon: "camera" as const,
              title: "Comparte",
              text: "Sube tus fotos, coleciona estampitas y deja tu reseña.",
              span: "md:col-span-1",
            },
          ].map((step) => (
            <div
              key={step.n}
              className={`reveal rounded-3xl border border-outline-variant/60 bg-surface-cream p-5 transition hover:-translate-y-0.5 hover:shadow-md ${step.span}`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary-container text-forest-deep">
                  <Icon name={step.icon} className="h-5 w-5" />
                </span>
                <span className="font-display text-2xl text-outline-variant">
                  {step.n}
                </span>
              </div>
              <h3 className="mt-3 text-title-md text-on-surface">{step.title}</h3>
              <p className="mt-1 text-body-sm leading-5 text-on-surface-variant">
                {step.text}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl bg-forest-deep p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="text-body-md font-semibold text-white">
            ¿Listo para tu próxima aventura en Piura?
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/auth?modo=registro"
              className="inline-flex min-h-[44px] items-center rounded-full bg-amber-vivid px-5 text-label-lg font-semibold text-forest-deep transition hover:opacity-90"
            >
              Crear cuenta gratis
            </Link>
            <Link
              href="/auth"
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 bg-white/10 px-5 text-label-lg font-semibold text-white transition hover:bg-white/20"
            >
              Iniciar sesión
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
