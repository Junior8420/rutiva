import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PostCard } from "@/components/modules/PostCard";
import { PostComposer } from "@/components/modules/PostComposer";
import { Icon } from "@/components/app/Icon";
import { getPosts } from "@/lib/api";

const groups = [
  { name: "Rutas de la sierra", members: "1,248", icon: "mountain" as const },
  { name: "Gastronomía piurana", members: "2,860", icon: "utensils" as const },
  { name: "Modo Motero", members: "874", icon: "motorcycle" as const },
];

export const instant = false;

export default async function ComunidadPage() {
  const posts = (await getPosts()).filter((post) => post.kind === "comunidad");

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Comunidad"
        title="Comunidad"
        description="Publicaciones, comentarios, reacciones, favoritos y reportes de la comunidad. Compara experiencias y descubre rutas con otros viajeros."
        actions={
          <>
            <Button href="/exploradores" variant="outline" icon={<Icon name="users" className="h-4 w-4" />}>
              Exploradores
            </Button>
            <Button href="#nueva-publicacion" icon={<Icon name="plus" className="h-4 w-4" />}>
              Crear publicación
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8" id="nueva-publicacion">
          <PostComposer />

          <section>
            <SectionHeader
              title="Últimas publicaciones"
              description="Consejos, rutas y experiencias compartidas por la comunidad."
              icon="community"
              actionLabel="Exploradores"
              href="/exploradores"
            />
            <div className="mt-4 flex flex-col gap-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-4 lg:col-span-4">
          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-headline-md text-on-surface">Grupos</h2>
              <Badge variant="green">{groups.length} activos</Badge>
            </div>
            <div className="mt-3 flex flex-col gap-2">
              {groups.map((group) => (
                <div
                  key={group.name}
                  className="flex items-center gap-3 rounded-2xl border border-outline-variant/60 p-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tertiary-container text-tertiary">
                    <Icon name={group.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-label-sm text-on-surface">{group.name}</p>
                    <p className="text-label-sm text-on-surface-variant">{group.members} miembros</p>
                  </div>
                  <Button size="sm" variant="ghost">
                    Unir
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-primary p-5 text-on-primary shadow-md">
            <h2 className="text-title-md text-white">Tendencias de la semana</h2>
            <div className="mt-3 flex flex-col gap-2">
              {["Ruta costera", "Cataratas", "Comida norteña", "Fotografía"].map((topic, index) => (
                <div
                  key={topic}
                  className="flex items-center justify-between gap-2 rounded-xl bg-white/10 px-3 py-2"
                >
                  <span className="text-label-sm text-white">
                    {index + 1}. {topic}
                  </span>
                  <Icon name="trend" className="h-4 w-4 text-amber-gold" />
                </div>
              ))}
            </div>
            <Button className="mt-4 w-full" variant="secondary" size="sm">
              Ver tendencias
            </Button>
          </div>

          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
            <h2 className="text-headline-md text-on-surface">Tu impacto</h2>
            <div className="mt-3 flex items-center gap-3">
              <Avatar name="Junior" tone={0} className="h-11 w-11 text-xs" />
              <div className="min-w-0">
                <p className="text-label-sm text-on-surface">Miembro activo</p>
                <p className="text-label-sm text-on-surface-variant">
                  3 publicaciones · 12 favoritos
                </p>
              </div>
            </div>
            <p className="mt-3 text-body-sm text-on-surface-variant">
              Sigue compartiendo descubrimientos para desbloquear más estampitas.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}