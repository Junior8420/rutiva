import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/app/Icon";

/**
 * Página de presentación para visitantes (sin sesión): qué es Rutiva,
 * su enfoque, misión, visión y cómo ayuda. La app completa aparece al
 * crear cuenta o iniciar sesión.
 */
export function LandingPresentacion() {
  return (
    <div className="flex flex-col gap-10 sm:gap-14">
      {/* Hero con foto real de Piura */}
      <section className="relative flex min-h-[420px] flex-col items-start justify-center overflow-hidden rounded-3xl shadow-sm sm:min-h-[480px]">
        <Image
          src="/images/rutiva/playas.jpg"
          alt="Playa de Piura, Perú"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-deep/70 to-forest-deep/25" />
        <div className="relative z-10 flex max-w-2xl flex-col gap-4 p-6 sm:p-10">
          <p className="text-label-sm font-semibold uppercase tracking-[0.2em] text-amber-gold">
            Turismo y rutas · Piura, Perú
          </p>
          <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            Descubre Piura{" "}
            <span className="text-amber-gold">como nunca antes</span>
          </h1>
          <p className="max-w-xl text-body-md text-on-primary-container">
            Rutiva es la plataforma que te ayuda a explorar los destinos reales
            de Piura, planear tus rutas con transporte y presupuesto, y
            coleccionar recuerdos de cada viaje. Crea tu cuenta gratis para
            entrar.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href="/auth?modo=registro"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-amber-vivid px-6 text-label-lg font-semibold text-forest-deep shadow-md transition hover:opacity-90"
            >
              Crear cuenta gratis
            </Link>
            <Link
              href="/auth"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 text-label-lg font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Ya tengo cuenta
            </Link>
          </div>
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

      {/* Cómo ayuda */}
      <section className="rounded-3xl border border-outline-variant/70 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-label-sm font-semibold uppercase tracking-[0.2em] text-tertiary">
          Cómo te ayuda Rutiva
        </p>
        <h2 className="mt-2 font-display text-3xl leading-snug text-on-surface">
          De la idea al recorrido, paso a paso
        </h2>
        <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: "01",
              icon: "compass" as const,
              title: "Descubre",
              text: "Explora destinos reales con fotos, ubicación en el mapa y detalles de cada lugar.",
            },
            {
              n: "02",
              icon: "route" as const,
              title: "Planifica",
              text: "Elige qué visitar y cómo moverte; Rutiva te arma la ruta con tiempo y presupuesto.",
            },
            {
              n: "03",
              icon: "heart" as const,
              title: "Guarda",
              text: "Marca tus favoritos, guarda el plan y llévalo contigo el día del viaje.",
            },
            {
              n: "04",
              icon: "camera" as const,
              title: "Comparte",
              text: "Sube tus fotos al álbum, coleciona estampitas y deja tu reseña para otros viajeros.",
            },
          ].map((step) => (
            <li
              key={step.n}
              className="rounded-2xl border border-outline-variant/60 bg-surface-cream p-5"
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
            </li>
          ))}
        </ol>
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
