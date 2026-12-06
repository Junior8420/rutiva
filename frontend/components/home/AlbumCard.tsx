import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/app/Icon";

const photos = [
  {
    src: "/images/rutiva/album-catarata.jpg",
    alt: "Catarata en la sierra de Piura",
  },
  {
    src: "/images/rutiva/album-iglesia.jpg",
    alt: "Iglesia colonial en el norte del Perú",
  },
  {
    src: "/images/rutiva/album-costa.jpg",
    alt: "Atardecer en la costa desértica de Piura",
  },
];

export function AlbumCard() {
  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl border border-outline-variant bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Icon name="camera" className="h-5 w-5 shrink-0 text-on-surface" />
          <h2 className="text-headline-md text-on-surface">
            Tu álbum de viajes
          </h2>
        </div>
        <Link
          href="/album"
          className="shrink-0 text-label-lg text-tertiary hover:underline"
        >
          Ver álbum →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {photos.map((photo) => (
          <div
            key={photo.src}
            className="relative aspect-[4/3] overflow-hidden rounded-xl"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width:640px) 130px, 45vw"
              className="object-cover"
            />
          </div>
        ))}
        <button
          type="button"
          className="flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-low text-label-sm text-on-surface"
        >
          <Icon name="camera" className="h-6 w-6" />
          Agregar foto
        </button>
      </div>
    </article>
  );
}