import Link from "next/link";
import { Icon } from "@/components/app/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  BUSINESS_CATEGORIES,
  BUSINESS_FORMATS,
  BUSINESS_OFFERS,
  BUSINESS_STEPS,
} from "@/lib/rutivaData";

export function BusinessPartnerLanding() {
  return (
    <div className="flex flex-col gap-4">
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {BUSINESS_OFFERS.map((offer) => (
          <div
            key={offer.slug}
            className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-tertiary-container text-tertiary">
              <Icon name={offer.icon} className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-title-md text-on-surface">{offer.title}</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              {offer.text}
            </p>
          </div>
        ))}
      </section>

      <section>
        <SectionHeader
          title="Cómo funciona"
          description="Cuatro pasos para publicar tu ficha y mantenerla actualizada."
          icon="list"
          actionLabel="Solicitar acceso"
          href="#solicitud"
        />
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_STEPS.map((step, index) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-outline-variant/70 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-label-sm font-semibold text-tertiary">
                  {step.number}
                </span>
                {index < BUSINESS_STEPS.length - 1 ? (
                  <Icon
                    name="arrow-right"
                    className="hidden h-4 w-4 text-on-surface-variant lg:block"
                  />
                ) : null}
              </div>
              <h3 className="mt-2 text-title-sm text-on-surface">
                {step.title}
              </h3>
              <p className="mt-1 text-label-sm text-on-surface-variant">
                {step.text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-2xl bg-amber-gold/15 p-3 text-sm text-forest-deep">
          La ficha puede actualizarse cuando quieras. Los formatos y los pasos
          son una guía para empezar.
        </p>
      </section>

      <section id="ejemplos" className="scroll-mt-24">
        <SectionHeader
          title="Qué puedes publicar"
          description="Categorías para que tu negocio aparezca con la información que tus visitantes buscan."
          icon="grid"
          actionLabel="Explorar negocios"
          href="/empresas"
        />
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_CATEGORIES.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl border border-outline-variant/70 bg-white p-4 shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-tertiary">
                <Icon name={category.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-2 text-title-sm text-on-surface">
                {category.name}
              </h3>
              <ul className="mt-2 flex flex-col gap-1 text-label-sm text-on-surface-variant">
                {category.services.map((service) => (
                  <li key={service}>· {service}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          title="Elige el formato que necesitas"
          description="Opciones para empezar o ampliar tu ficha. Sin precios oficiales ni compromisos en esta demo."
          icon="bookmark"
        />
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {BUSINESS_FORMATS.map((format) => (
            <div
              key={format.name}
              className={`flex flex-col gap-3 rounded-3xl border p-5 ${
                format.highlighted
                  ? "border-amber-vivid bg-amber-gold/10 shadow-md"
                  : "border-outline-variant/70 bg-white shadow-sm"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-title-md text-on-surface">{format.name}</h3>
                {format.highlighted ? <Badge variant="amber">Más completo</Badge> : null}
              </div>
              <p className="text-body-sm text-on-surface-variant">
                {format.description}
              </p>
              <ul className="flex flex-col gap-1 text-label-sm text-on-surface-variant">
                {format.includes.map((item) => (
                  <li key={item} className="flex items-start gap-1">
                    <Icon
                      name="check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-tertiary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                href="#solicitud"
                variant={format.highlighted ? "primary" : "outline"}
                className="mt-auto"
              >
                {format.cta}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-primary p-5 text-on-primary sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-label-sm uppercase tracking-wider text-on-primary-container">
              ¿Ya eres viajero?
            </p>
            <h2 className="mt-1 font-display text-2xl leading-tight text-white">
              Explora los negocios publicados
            </h2>
            <p className="mt-1 text-body-sm text-on-primary-container">
              Descubre servicios, experiencias y lugares para tu próximo plan
              en Piura.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              href="/empresas"
              className="bg-white text-forest-deep hover:bg-surface-container-low"
            >
              Explorar negocios
            </Button>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Volver a Rutiva
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}