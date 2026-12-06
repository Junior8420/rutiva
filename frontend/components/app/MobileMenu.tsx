"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import { LogoMark } from "./LogoMark";
import { NavLink } from "./NavLink";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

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

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-forest-deep/80"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            className="relative flex h-full w-72 max-w-[85vw] flex-col gap-4 overflow-y-auto bg-primary p-4 text-on-primary shadow-2xl"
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
              <NavLink href="/estampitas" label="Stickers" icon="sticker" />
              <NavLink href="/comunidad" label="Comunidad" icon="community" />
              <NavLink href="/perfil" label="Perfil" icon="user" />
            </nav>

            <div className="mt-auto rounded-2xl bg-white/10 p-4">
              <p className="text-label-lg">Modo Motero</p>
              <p className="mt-1 text-xs leading-5 text-on-primary-container">
                Rutas y paradas para tu aventura
              </p>
              <Link
                href="/planificador"
                onClick={() => setOpen(false)}
                className="mt-3 flex h-11 w-full items-center justify-center rounded-full bg-amber-vivid text-xs font-semibold text-forest-deep"
              >
                Activar →
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}