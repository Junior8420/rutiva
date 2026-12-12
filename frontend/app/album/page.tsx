import { MyAlbumPhotos } from "@/components/modules/MyAlbumPhotos";
import { PageHeader } from "@/components/ui/PageHeader";

export const instant = false;

export default async function AlbumPage() {
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Recuerdos"
        title="Mi Álbum"
        description="Tus fotos de viaje. Agrega las tuyas con el botón «Agregar foto»: son privadas y solo tú las ves."
      />

      <MyAlbumPhotos />

      <div className="rounded-2xl bg-amber-gold/15 p-4 text-sm text-forest-deep">
        <p className="font-semibold">Privacidad</p>
        <p className="mt-1 text-body-sm">
          Tus fotos son privadas: solo tú las ves en tu cuenta. Toca una foto
          para verla en grande con su descripción, y quítala cuando quieras.
        </p>
      </div>
    </div>
  );
}
