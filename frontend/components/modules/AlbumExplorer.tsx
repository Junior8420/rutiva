"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/app/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import type { Album } from "@/lib/rutivaData";

export function AlbumExplorer({ albums }: { albums: Album[] }) {
  const [activeId, setActiveId] = useState(albums[0]?.id);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const activeAlbum = albums.find((album) => album.id === activeId) ?? albums[0];

  if (!activeAlbum) {
    return (
      <div className="rounded-3xl border border-dashed border-outline-variant bg-white p-10 text-center">
        <p className="text-body-md text-on-surface-variant">Todavía no tienes álbumes.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="col-span-2 relative h-72 overflow-hidden rounded-3xl sm:h-96">
          <Image
            src={activeAlbum.cover}
            alt={`Portada del álbum ${activeAlbum.title}`}
            fill
            sizes="(min-width:1024px) 66vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <Badge variant="amber" className="bg-white/95 text-amber-vivid">
              Álbum de viaje
            </Badge>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              {activeAlbum.title}
            </h2>
            <p className="mt-1 text-body-sm text-on-primary-container">
              {activeAlbum.trip} · {activeAlbum.date}
            </p>
            <p className="mt-2 text-label-sm text-on-primary-container">
              {activeAlbum.photos.length} fotos · {new Set(activeAlbum.photos).size} lugares
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
          <h2 className="text-headline-md text-on-surface">Tus estadísticas</h2>
          <StatCard
            label="Fotos en álbum"
            value={String(activeAlbum.photos.length)}
            icon="camera"
          />
          <StatCard
            label="Viajes guardados"
            value={String(albums.length)}
            icon="route"
          />
          <StatCard
            label="Lugares visitados"
            value={String(new Set(activeAlbum.photos).size)}
            icon="pin"
          />
          <Button
            className="mt-1 w-full"
            variant="outline"
            icon={<Icon name="plus" className="h-4 w-4" />}
            onClick={() => {
              document
                .getElementById("mis-fotos")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Agregar foto
          </Button>
          <p className="text-label-sm text-on-surface-variant">
            Usa «Agregar foto» para guardar tus propias fotos en tu álbum
            privado.
          </p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {albums.map((album) => {
          const active = album.id === activeAlbum.id;
          return (
            <button
              key={album.id}
              type="button"
              onClick={() => setActiveId(album.id)}
              aria-pressed={active}
              className={`flex min-w-[180px] shrink-0 items-center gap-3 rounded-2xl border p-2 text-left transition ${
                active
                  ? "border-tertiary bg-white shadow-md ring-2 ring-tertiary/20"
                  : "border-outline-variant bg-white/70 hover:bg-white"
              }`}
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={album.cover}
                  alt={`Portada de ${album.title}`}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-label-sm text-on-surface">
                  {album.title}
                </span>
                <span className="block truncate text-label-sm text-on-surface-variant">
                  {album.trip}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {activeAlbum.photos.map((photo, index) => (
          <button
            key={`${activeAlbum.id}-${index}`}
            type="button"
            onClick={() => setSelectedPhoto(photo)}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-outline-variant/60 bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-vivid"
          >
            <Image
              src={photo}
              alt={`Foto ${index + 1} del álbum ${activeAlbum.title}`}
              fill
              sizes="(min-width:1024px) 25vw, 50vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
            <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-full bg-forest-deep/70 text-white opacity-0 transition group-hover:opacity-100">
              <Icon name="search" className="h-4 w-4" />
            </span>
          </button>
        ))}
        <button
          type="button"
          className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-outline-variant bg-surface-container-low text-label-sm text-on-surface-variant transition hover:border-amber-vivid hover:text-amber-vivid"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-amber-vivid">
            <Icon name="plus" className="h-5 w-5" />
          </span>
          Agregar foto
        </button>
      </div>

      {selectedPhoto ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/95 p-4"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Vista previa de la foto"
        >
          <div
            className="relative h-[85vh] w-auto max-w-5xl overflow-hidden rounded-2xl bg-black"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={selectedPhoto}
              alt="Vista previa de la foto del álbum"
              fill
              sizes="100vw"
              className="object-contain"
            />
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Cerrar vista previa"
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-on-surface shadow-lg"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}