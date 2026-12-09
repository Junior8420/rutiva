import { Icon } from "@/components/app/Icon";
import { StickerTile } from "@/components/modules/StickerTile";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getStickers } from "@/lib/api";

export const instant = false;

export default async function EstampitasPage() {
  const stickers = await getStickers();
  const unlocked = stickers.filter((sticker) => sticker.unlocked).length;
  const total = stickers.length;
  const progress = Math.round((unlocked / total) * 100);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Logros"
        title="Estampitas"
        description="Insignias disponibles y colección de logros de cada usuario. Completa rutas, visita destinos y comparte descubrimientos para desbloquear nuevas estampitas."
        actions={
          <Button variant="outline" icon={<Icon name="share" className="h-4 w-4" />}>
            Compartir colección
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-headline-md text-on-surface">Tu colección</h2>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                {unlocked} de {total} estampitas desbloqueadas
              </p>
            </div>
            <Badge variant="green">
              <Icon name="check" className="h-3.5 w-3.5" />
              {unlocked} desbloqueadas
            </Badge>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-surface-container-high">
            <div
              className="h-full rounded-full bg-amber-vivid transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge>Rutas</Badge>
            <Badge>Naturaleza</Badge>
            <Badge>Cultura</Badge>
            <Badge>Comunidad</Badge>
          </div>
        </div>

        <div className="rounded-3xl bg-primary p-5 text-on-primary shadow-md">
          <h2 className="text-title-md text-white">Siguiente meta</h2>
          <p className="mt-1 text-body-sm text-on-primary-container">
            Visita una playa para desbloquear “Guardián del Mar”.
          </p>
          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white/10 p-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
              <Icon name="anchor" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-label-sm text-white">Guardián del Mar</p>
              <p className="text-label-sm text-on-primary-container">Playas · 1 estampita</p>
            </div>
          </div>
          <Button
            className="mt-4 w-full"
            variant="secondary"
            icon={<Icon name="arrow-right" className="h-4 w-4" />}
            href="/explorar?categoria=playas"
          >
            Explorar playas
          </Button>
        </div>
      </div>

      <section>
        <SectionHeader
          title="Todas las estampitas"
          description="Cada logro está vinculado a una experiencia real en Rutiva."
          icon="sticker"
          actionLabel="Colección completa"
          href="/estampitas"
        />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {stickers.map((sticker) => (
            <StickerTile key={sticker.id} sticker={sticker} />
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-tertiary-container text-tertiary">
            <Icon name="pin" className="h-5 w-5" />
          </span>
          <h2 className="mt-3 text-title-md text-on-surface">Visita un destino</h2>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Cada ficha visitada puede desbloquear una estampita de exploración.
          </p>
        </div>
        <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-gold/20 text-amber-vivid">
            <Icon name="camera" className="h-5 w-5" />
          </span>
          <h2 className="mt-3 text-title-md text-on-surface">Publica un descubrimiento</h2>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Comparte una foto y un consejo para sumar puntos en la comunidad.
          </p>
        </div>
        <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-accent/10 text-purple-accent">
            <Icon name="route" className="h-5 w-5" />
          </span>
          <h2 className="mt-3 text-title-md text-on-surface">Completa una ruta</h2>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Termina un itinerario y recibe una estampita de aventura.
          </p>
        </div>
      </section>
    </div>
  );
}