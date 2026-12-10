import Link from "next/link";
import { LogoMark } from "./LogoMark";
import { NavLink, NavSection } from "./NavLink";

export function AppSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col gap-6 overflow-y-auto border-r border-white/10 bg-gradient-to-b from-primary to-forest-deep p-4 text-on-primary lg:flex">
      <Link
        href="/"
        className="flex flex-col items-center gap-1 rounded-2xl px-2 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-container">
          <LogoMark />
        </span>
        <span className="font-display text-xl font-bold leading-tight">Rutiva</span>
        <span className="text-center text-xs text-on-primary-container">
          Explora. Descubre. Comparte.
        </span>
      </Link>

      <NavSection>
        <NavLink href="/" label="Inicio" icon="home" />
        <NavLink href="/explorar" label="Explorar" icon="compass" />
        <NavLink href="/mapa" label="Mapa" icon="map" />
        <NavLink href="/rutas" label="Rutas" icon="route" />
        <NavLink
          href="/como-moverte"
          label="Cómo moverte"
          icon="navigation"
        />
        <NavLink
          href="/exploradores"
          label="Exploradores"
          icon="users"
          badge="Nuevo"
        />
        <NavLink href="/para-negocios" label="Para negocios" icon="store" />
        <NavLink href="/ayuda" label="Ayuda" icon="comment" />
        <NavLink href="/auth" label="Cuenta" icon="user" />
      </NavSection>

      <NavSection label="Descubrir">
        <NavLink href="/album" label="Mi Álbum" icon="album" />
        <NavLink href="/favoritos" label="Favoritos" icon="heart" />
        <NavLink href="/estampitas" label="Stickers" icon="sticker" />
        <NavLink href="/comunidad" label="Comunidad" icon="community" />
        <NavLink href="/empresas" label="Empresas" icon="store" />
        <NavLink href="/perfil" label="Perfil" icon="user" />
      </NavSection>
    </aside>
  );
}