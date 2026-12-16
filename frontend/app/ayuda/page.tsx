import Link from "next/link";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/modules/ContactSection";
import { HelpExplorer } from "@/components/modules/HelpExplorer";
import { HELP_LINKS } from "@/lib/rutivaData";

// El layout lee la sesion (visitante vs app), asi que esta pagina es dinamica.
export const instant = false;


export default function AyudaPage() {
  return (
    <div className="flex flex-col gap-4 pb-24 lg:pb-0">
      <PageHeader
        eyebrow="Ayuda"
        title="Ayuda y contacto"
        description="Encuentra respuestas sobre cuentas, viajes, precios y contenido. Si no encuentras lo que buscas, escríbenos."
        actions={
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-end">
            <Button
              href="#reporte"
              variant="outline"
              icon={<Icon name="flag" className="h-4 w-4" />}
              className="w-full sm:w-auto"
            >
              Reportar contenido
            </Button>
            <Button
              href="#contacto"
              icon={<Icon name="send" className="h-4 w-4" />}
              className="w-full sm:w-auto"
            >
              Escríbenos
            </Button>
          </div>
        }
      />

      <HelpExplorer />
      <ContactSection />

      <section
        id="reporte"
        className="scroll-mt-24 rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="max-w-2xl">
          <p className="text-label-sm font-semibold uppercase tracking-[0.18em] text-tertiary">
            Información útil
          </p>
          <h2 className="mt-1 text-headline-md text-on-surface">
            Antes de escribir, revisa esto
          </h2>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Enlaces de referencia para esta demo. Si tu caso es un reporte,
            escríbenos desde el formulario de contacto.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HELP_LINKS.map((link) => (
            <div
              key={link.title}
              className="rounded-2xl border border-outline-variant/70 bg-surface-container-low/60 p-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-tertiary shadow-sm">
                <Icon name={link.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-2 text-label-sm font-semibold text-on-surface">
                {link.title}
              </h3>
              <p className="mt-1 text-label-sm text-on-surface-variant">
                {link.text}
              </p>
              <Link
                href="#contacto"
                className="mt-2 inline-flex items-center gap-1 text-label-sm font-semibold text-tertiary underline"
              >
                Ir al contacto
                <Icon name="arrow-right" className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-primary p-4 text-on-primary sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-label-sm uppercase tracking-wider text-on-primary-container">
              Equipo de soporte
            </p>
            <p className="mt-1 text-body-sm text-on-primary-container">
              Disponible de lunes a viernes, 9:00–18:00 (ejemplo).
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-label-sm text-white">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            En servicio
          </span>
        </div>
      </section>
    </div>
  );
}