import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { MobileMenu } from "./MobileMenu";
import { FAVORITES } from "@/lib/rutivaData";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-outline-variant bg-surface/95 px-4 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <MobileMenu />
        <button
          type="button"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm sm:px-4"
        >
          <Icon name="pin" className="h-4 w-4 shrink-0 text-amber-vivid" />
          <span className="truncate">Piura, Perú</span>
          <Icon
            name="chevron-down"
            className="h-4 w-4 shrink-0 text-on-surface-variant"
          />
        </button>
      </div>

      <Link
        href="/rutas"
        className="hidden items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm transition hover:bg-surface-container-low sm:inline-flex"
      >
        <Icon name="route" className="h-4 w-4 shrink-0 text-tertiary" />
        Rutas
      </Link>

      <Link
        href="/como-moverte"
        className="hidden items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm transition hover:bg-surface-container-low lg:inline-flex"
      >
        <Icon name="navigation" className="h-4 w-4 shrink-0 text-tertiary" />
        Moverte
      </Link>

      <Link
        href="/para-negocios"
        className="hidden items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm transition hover:bg-surface-container-low lg:inline-flex"
      >
        <Icon name="store" className="h-4 w-4 shrink-0 text-tertiary" />
        Negocios
      </Link>

      <Link
        href="/ayuda"
        className="hidden items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm transition hover:bg-surface-container-low lg:inline-flex"
      >
        <Icon name="comment" className="h-4 w-4 shrink-0 text-tertiary" />
        Ayuda
      </Link>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href="/favoritos"
          aria-label={`Favoritos, ${FAVORITES.length} guardados`}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-white text-on-surface transition hover:bg-surface-container-low"
        >
          <Icon name="heart" className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-error px-1 text-[10px] font-semibold text-on-error">
            {FAVORITES.length}
          </span>
        </Link>
        <button
          type="button"
          aria-label="Notificaciones, 2 sin leer"
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-white text-on-surface hover:bg-surface-container-low"
        >
          <Icon name="bell" />
          <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-error px-1 text-[10px] font-semibold text-on-error">
            2
          </span>
        </button>
        <button
          type="button"
          aria-label="Menú de usuario"
          className="flex items-center gap-2 rounded-full p-1 hover:bg-surface-container-low"
        >
          <Image
            src="/images/rutiva/avatar.jpg"
            alt="Foto de perfil"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full border-2 border-white object-cover"
          />
          <Icon
            name="chevron-down"
            className="hidden h-4 w-4 text-on-surface-variant sm:block"
          />
        </button>
      </div>
    </header>
  );
}