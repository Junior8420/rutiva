import { Icon } from "@/components/app/Icon";
import { AlbumExplorer } from "@/components/modules/AlbumExplorer";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAlbums } from "@/lib/api";

export const instant = false;

export default async function AlbumPage() {
  const albums = await getAlbums();
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Recuerdos"
        title="Mi Álbum"
        description="Recuerdos y fotografías organizadas por viaje o destino. Álbumes privados por defecto, con opción de compartir cuando lo decidas."
        actions={
          <>
            <Button variant="outline" icon={<Icon name="share" className="h-4 w-4" />}>
              Compartir
            </Button>
            <Button icon={<Icon name="plus" className="h-4 w-4" />}>
              Agregar foto
            </Button>
          </>
        }
      />

      <AlbumExplorer albums={albums} />

      <div className="rounded-2xl bg-amber-gold/15 p-4 text-sm text-forest-deep">
        <p className="font-semibold">Privacidad</p>
        <p className="mt-1 text-body-sm">
          Las fotos de tus álbumes no se comparten públicamente hasta que actives el
          enlace de invitados. Puedes quitar el acceso en cualquier momento.
        </p>
      </div>
    </div>
  );
}