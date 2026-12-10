import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PostCard } from "@/components/modules/PostCard";
import { PostComposer } from "@/components/modules/PostComposer";
import { Icon } from "@/components/app/Icon";
import { getPosts } from "@/lib/api";

const featured = [
  { name: "Ana Torres", location: "Morropón", routes: "6 rutas", tone: 0 },
  { name: "Marcos Vela", location: "Catacaos", routes: "4 rutas", tone: 1 },
  { name: "Sofía Ríos", location: "La Arena", routes: "3 rutas", tone: 2 },
];

export const instant = false;

export default async function ExploradoresPage() {
  const posts = (await getPosts()).filter((post) => post.kind === "explorador");

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Exploradores"
        title="Exploradores"
        description="Publicaciones de descubrimientos con fotografías, referencias de ubicación y consejos, sujetas a revisión antes de publicarse."
        actions={
          <>
            <Button href="/estampitas" variant="outline" icon={<Icon name="sticker" className="h-4 w-4" />}>
              Mis estampitas
            </Button>
            <Button href="#nueva-publicacion" icon={<Icon name="plus" className="h-4 w-4" />}>
              Nueva publicación
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8" id="nueva-publicacion">
          <PostComposer />

          <section>
            <SectionHeader
              title="Últimos descubrimientos"
              description="Aportes de viajeros y exploradores de Piura y alrededores."
              icon="camera"
              actionLabel="Ver comunidad"
              href="/comunidad"
            />
            <div className="mt-4 flex flex-col gap-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-4 lg:col-span-4">
          <div className="rounded-3xl bg-primary p-5 text-on-primary shadow-md">
            <h2 className="text-title-md text-white">Exploradores destacados</h2>
            <p className="mt-1 text-body-sm text-on-primary-container">
              Descubridores con buenos aportes y rutas recorridas.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {featured.map((person) => (
                <div key={person.name} className="flex items-center gap-3">
                  <Avatar name={person.name} tone={person.tone} className="h-10 w-10 text-[10px]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-label-sm text-white">{person.name}</p>
                    <p className="text-label-sm text-on-primary-container">{person.location}</p>
                  </div>
                  <Badge variant="green">{person.routes}</Badge>
                </div>
              ))}
            </div>
            <Button className="mt-4 w-full" variant="secondary" size="sm">
              Ver perfiles
            </Button>
          </div>

          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <h2 className="text-headline-md text-on-surface">Tendencias</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {["#piura", "#caminata", "#catacaos", "#naturaleza", "#gastronomia"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface-container-low px-3 py-1 text-label-sm text-tertiary"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-3 text-body-sm text-on-surface-variant">
              Estos temas están en auge entre los viajeros de la última semana.
            </p>
          </div>

          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <h2 className="text-headline-md text-on-surface">Reglas de la comunidad</h2>
            <ol className="mt-3 flex flex-col gap-2 text-body-sm text-on-surface-variant">
              <li>Publica con respeto y sin información sensible.</li>
              <li>Revisa las fotos antes de compartir su ubicación exacta.</li>
              <li>Reporta contenido inapropiado desde el menú de la publicación.</li>
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}