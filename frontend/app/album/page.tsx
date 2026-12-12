import { AlbumExplorer } from "@/components/modules/AlbumExplorer";
import { MyAlbumPhotos } from "@/components/modules/MyAlbumPhotos";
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
        description="Recuerdos y fotografías organizadas por viaje o destino. Abajo puedes agregar tus propias fotos: son privadas y solo tú las ves."
      />

      <AlbumExplorer albums={albums} />

      <MyAlbumPhotos />

      <div className="rounded-2xl bg-amber-gold/15 p-4 text-sm text-forest-deep">
        <p className="font-semibold">Privacidad</p>
        <p className="mt-1 text-body-sm">
          Tus fotos son privadas: solo tú las ves en tu cuenta. Puedes quitar
          cualquier foto cuando quieras con el botón ✕.
        </p>
      </div>
    </div>
  );
}
