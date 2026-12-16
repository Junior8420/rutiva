"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { LogoMark } from "./LogoMark";
import { NavLink } from "./NavLink";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Cierra el drawer al navegar (incluye clics en sus enlaces y el botón atrás).
  // Ajuste de estado en render (patrón React para derivar de props/ruta):
  // evita el setState en useEffect que marca react-hooks/set-state-in-effect.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    // Bloquea el scroll de fondo mientras el drawer está abierto.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const drawer = open ? (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <div
        className="absolute inset-0 bg-forest-deep/80"
        onClick={() => setOpen(false)}
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        className="absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col gap-4 overflow-y-auto bg-primary p-4 text-on-primary shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-xl"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container">
              <LogoMark className="h-9 w-9" />
            </span>
            <span className="font-display text-lg font-bold">Rutiva</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar menú"
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"
          >
            <Icon name="close" />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          <NavLink href="/" label="Inicio" icon="home" />
          <NavLink href="/explorar" label="Explorar" icon="compass" />
          <NavLink href="/mapa" label="Mapa" icon="map" />
          <NavLink href="/rutas" label="Rutas" icon="route" />
          <NavLink
            href="/como-moverte"
            label="Cómo moverte"
            icon="navigation"
          />
          <NavLink href="/exploradores" label="Exploradores" icon="users" />
          <NavLink href="/para-negocios" label="Para negocios" icon="store" />
          <NavLink href="/ayuda" label="Ayuda" icon="comment" />
          <NavLink href="/auth" label="Cuenta" icon="user" />
          <NavLink href="/album" label="Mi Álbum" icon="album" />
          <NavLink href="/favoritos" label="Favoritos" icon="heart" />
          <NavLink href="/estampitas" label="Estampitas" icon="sticker" />
          <NavLink href="/comunidad" label="Comunidad" icon="community" />
          <NavLink href="/perfil" label="Perfil" icon="user" />
        </nav>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir menú"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-white text-on-surface lg:hidden"
      >
        <Icon name="menu" />
      </button>

      {typeof document !== "undefined" && drawer
        ? createPortal(drawer, document.body)
        : null}
    </>
  );
}