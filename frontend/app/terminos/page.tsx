import type { Metadata } from "next";
import Link from "next/link";

// El layout lee la sesion (visitante vs app), asi que esta pagina es dinamica.
export const instant = false;


export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Términos de uso de Rutiva.",
};

export default function TerminosPage() {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-4 px-6 py-12">
      <p className="text-label-sm uppercase tracking-[0.2em] text-tertiary">
        Rutiva · Piura
      </p>
      <h1 className="font-display text-4xl font-bold text-on-surface">
        Términos de uso
      </h1>
      <p className="text-body-sm text-on-surface-variant">
        Última actualización: 11 de diciembre de 2026. Al usar Rutiva aceptas
        estos términos.
      </p>

      <section className="flex flex-col gap-2">
        <h2 className="text-title-md text-on-surface">Piloto</h2>
        <p className="text-body-sm text-on-surface-variant">
          Rutiva es un proyecto piloto en Piura. Los contenidos (destinos,
          rutas, precios, horarios y recomendaciones) se recopilan de fuentes
          públicas y pueden cambiar; confirma siempre la información con el
          local, el operador o fuentes oficiales antes de viajar.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-title-md text-on-surface">Tu cuenta</h2>
        <p className="text-body-sm text-on-surface-variant">
          Debes proporcionar datos válidos y mantener tu contraseña en
          confidencia. Puedes cerrar sesión y eliminar tu cuenta desde tu
          perfil. Nos responsabilizamos del tratamiento de los datos que
          autorizas en la plataforma según nuestra política de privacidad.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-title-md text-on-surface">Contenido y conducta</h2>
        <p className="text-body-sm text-on-surface-variant">
          Puedes publicar experiencias y comentarios. No se permite contenido
          ilegal, abusivo, spam, publicidad engañosa ni información personal
          de terceros sin su consentimiento. Podemos moderar o eliminar
          contenidos que violen estas normas.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-title-md text-on-surface">Sin garantía ni responsabilidad</h2>
        <p className="text-body-sm text-on-surface-variant">
          La app se proporciona &quot;tal cual&quot; para uso piloto. No
          garantizamos disponibilidad sin interrupciones ni la exactitud total
          de los datos. No somos responsables de decisiones de viaje tomadas
          con esta información.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-title-md text-on-surface">Cambios y contacto</h2>
        <p className="text-body-sm text-on-surface-variant">
          Podemos actualizar estos términos; la versión publicada en la app
          rige desde su fecha. Consultas{" "}
          <a className="text-teal-700 underline" href="mailto:hola@rutiva.dev">
            hola@rutiva.dev
          </a>
          .{" "}
          <Link href="/ayuda" className="text-teal-700 underline">
            Ver ayuda
          </Link>
        </p>
      </section>
    </article>
  );
}