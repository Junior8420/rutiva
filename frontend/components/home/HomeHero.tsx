import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/app/Icon";

export function HomeHero({ authenticated = false }: { authenticated?: boolean }) {
  return (
    <section className="relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl shadow-sm sm:min-h-[320px] lg:min-h-[290px]">
      <Image
        src="/images/rutiva/hero.jpg"
        alt="Motociclista frente a la costa y playas de Piura"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-base/70 to-forest-deep/20" />

      <div className="relative z-10 flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-8">
        <div className="flex max-w-xl flex-col gap-3">
          <p className="text-label-sm font-semibold uppercase tracking-[0.2em] text-amber-gold">
            Plataforma de turismo y rutas de Piura, Perú
          </p>
          <h1 className="font-display italic text-[30px] leading-[34px] text-white sm:text-[36px] sm:leading-[40px] lg:text-display-lg lg:leading-[48px]">
            Tu próxima aventura <span className="text-amber-gold">comienza aquí</span>
          </h1>
          <p className="max-w-lg text-body-md text-on-primary-container">
            Rutiva te ayuda a descubrir destinos reales de Piura, armar rutas
            con transporte y presupuesto, guardar tus favoritos y coleccionar
            recuerdos de cada viaje. Crea tu cuenta gratis y empieza a
            planificar.
          </p>

          <form
            action="/explorar"
            method="get"
            role="search"
            className="flex max-w-lg items-center gap-2 rounded-full border border-outline-variant bg-white p-1.5 pl-4 shadow-md"
          >
            <Icon
              name="search"
              className="h-5 w-5 shrink-0 text-on-surface-variant"
            />
            <label htmlFor="hero-search" className="sr-only">
              Buscar destinos, restaurantes, rutas
            </label>
            <input
              id="hero-search"
              name="q"
              type="search"
              placeholder="Buscar destinos, restaurantes, rutas..."
              className="min-w-0 flex-1 border-0 bg-transparent text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tertiary text-on-tertiary hover:opacity-90"
            >
              <Icon name="search" className="h-5 w-5" />
            </button>
          </form>

          {authenticated ? null : (
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <Link
                href="/auth?modo=registro"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-amber-vivid px-5 text-label-lg font-semibold text-forest-deep shadow-md transition hover:opacity-90"
              >
                Crear cuenta gratis
              </Link>
              <Link
                href="/auth"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 text-label-lg font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Iniciar sesión
              </Link>
            </div>
          )}
        </div>

        <div className="hidden w-full max-w-[230px] shrink-0 flex-col gap-3 rounded-2xl border border-white/20 bg-forest-base/90 p-4 text-on-primary shadow-md md:flex">
          <div className="flex items-start gap-3">
            <Icon
              name="pin"
              className="mt-0.5 h-6 w-6 shrink-0 text-amber-gold"
            />
            <div>
              <p className="text-title-md text-white">Estás en Piura</p>
              <p className="text-body-sm text-on-primary-container">
                Explora los lugares cercanos
              </p>
            </div>
          </div>
          <Link
            href="/mapa"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-tertiary text-label-lg text-on-tertiary"
          >
            Ver en mapa <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}