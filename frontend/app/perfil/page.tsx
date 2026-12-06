import Image from "next/image";
import { Icon } from "@/components/app/Icon";
import { DestinationCard } from "@/components/modules/DestinationCard";
import { StickerTile } from "@/components/modules/StickerTile";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { ALBUMS, DESTINOS, STICKERS } from "@/lib/rutivaData";

const tabs = [
  { href: "#rutas", label: "Mis rutas" },
  { href: "#album", label: "Álbum" },
  { href: "#estampitas", label: "Estampitas" },
  { href: "#favoritos", label: "Favoritos" },
];

const saved = DESTINOS.filter((destination, index) => index < 2);
const favorites = DESTINOS.slice(3, 6);
const albumPhotos = ALBUMS[0]?.photos.slice(0, 4) ?? [];
const myStickers = STICKERS.filter((sticker) => sticker.unlocked).slice(0, 4);

const activity = [
  { icon: "route" as const, text: "Planificaste la ruta a la catarata de Morropón", time: "Hace 2 h" },
  { icon: "camera" as const, text: "Añadiste 4 fotos al álbum Costa y ciudad", time: "Ayer" },
  { icon: "check" as const, text: "Completaste la estampita Corazón Piurano", time: "3 días" },
  { icon: "bookmark" as const, text: "Guardaste 3 destinos para tu próximo viaje", time: "1 semana" },
];

export default function PerfilPage() {
  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-lg">
              <Image
                src="/images/rutiva/avatar.jpg"
                alt="Foto de perfil de Junior"
                fill
                sizes="96px"
                className="object-cover"
              />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[32px] leading-[36px] font-bold tracking-tight text-on-surface sm:text-[40px] sm:leading-[44px]">
                  Junior
                </h1>
                <Badge variant="green">
                  <Icon name="check" className="h-3.5 w-3.5" />
                  Explorador verificado
                </Badge>
              </div>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Piura, Perú · Explorador desde 2025
              </p>
              <p className="mt-2 max-w-xl text-body-sm leading-5 text-on-surface-variant">
                Me gusta caminar, probar comida norteña y dejar rastros de los lugares que visito.
                Aquí comparto rutas, fotos y consejos para que otros viajen mejor.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" icon={<Icon name="edit" className="h-4 w-4" />}>
              Editar perfil
            </Button>
            <Button icon={<Icon name="share" className="h-4 w-4" />}>
              Compartir perfil
            </Button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <StatCard label="Rutas" value="12" icon="route" hint="completadas" />
          <StatCard label="Álbumes" value="3" icon="album" hint="activos" />
          <StatCard label="Estampitas" value="3" icon="sticker" hint="de 9" />
          <StatCard label="Fotos" value="24" icon="camera" hint="guardadas" />
        </div>
      </section>

      <nav
        aria-label="Secciones del perfil"
        className="flex gap-2 overflow-x-auto pb-1"
      >
        {tabs.map((tab) => (
          <a
            key={tab.href}
            href={tab.href}
            className="min-h-[40px] shrink-0 rounded-full border border-outline-variant bg-white px-4 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
          >
            {tab.label}
          </a>
        ))}
      </nav>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8">
          <section id="rutas">
            <SectionHeader
              title="Mis rutas"
              description="Itinerarios que has guardado o planificado."
              icon="route"
              actionLabel="Ver planificador"
              href="/planificador"
            />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {saved.map((destination) => (
                <DestinationCard key={destination.slug} destination={destination} />
              ))}
            </div>
          </section>

          <section id="album">
            <SectionHeader
              title="Álbum reciente"
              description="Los últimos recuerdos que añadiste."
              icon="album"
              actionLabel="Ver álbum"
              href="/album"
            />
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {albumPhotos.map((photo, index) => (
                <div
                  key={`${photo}-${index}`}
                  className="relative aspect-square overflow-hidden rounded-2xl border border-outline-variant/60 bg-surface-container-low"
                >
                  <Image
                    src={photo}
                    alt={`Recuerdo ${index + 1}`}
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-4 lg:col-span-4">
          <section id="estampitas">
            <SectionHeader
              title="Estampitas"
              icon="sticker"
              actionLabel="Ver todas"
              href="/estampitas"
            />
            <div className="mt-4 grid grid-cols-2 gap-3">
              {myStickers.map((sticker) => (
                <StickerTile key={sticker.id} sticker={sticker} />
              ))}
            </div>
          </section>

          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <h2 className="text-headline-md text-on-surface">Actividad reciente</h2>
            <ol className="mt-3 flex flex-col gap-3">
              {activity.map((item) => (
                <li key={item.text} className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tertiary-container text-tertiary">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-body-sm leading-5 text-on-surface">{item.text}</p>
                    <p className="text-label-sm text-on-surface-variant">{item.time}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <h2 className="text-headline-md text-on-surface">Preferencias</h2>
            <div className="mt-3 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-body-sm text-on-surface">Notificaciones de viaje</span>
                <span className="relative flex h-6 w-11 items-center rounded-full bg-amber-vivid">
                  <span className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white" />
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-body-sm text-on-surface">Modo oscuro</span>
                <span className="relative flex h-6 w-11 items-center rounded-full bg-outline-variant">
                  <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white" />
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <section id="favoritos">
        <SectionHeader
          title="Favoritos"
          description="Destinos que guardaste para tu próximo viaje."
          icon="heart"
          actionLabel="Explorar más"
          href="/explorar"
        />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((destination) => (
            <DestinationCard key={destination.slug} destination={destination} />
          ))}
        </div>
      </section>
    </div>
  );
}