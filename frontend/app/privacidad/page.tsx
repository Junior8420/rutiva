import type { Metadata } from "next";
import Link from "next/link";

// El layout lee la sesion (visitante vs app), asi que esta pagina es dinamica.
export const instant = false;


export const metadata: Metadata = {
  title: "Privacidad",
  description: "Política de privacidad de Rutiva.",
};

export default function PrivacidadPage() {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-4 px-6 py-12">
      <p className="text-label-sm uppercase tracking-[0.2em] text-tertiary">
        Rutiva · Piura
      </p>
      <h1 className="font-display text-4xl font-bold text-on-surface">
        Privacidad
      </h1>
      <p className="text-body-sm text-on-surface-variant">
        Última actualización: 11 de diciembre de 2026. Esta política explica qué
        datos trata Rutiva cuando usas el piloto en Piura.
      </p>

      <section className="flex flex-col gap-2">
        <h2 className="text-title-md text-on-surface">Qué datos guardamos</h2>
        <ul className="list-disc pl-5 text-body-sm text-on-surface-variant">
          <li>Tu correo y los metadatos de tu cuenta de Supabase Auth (por ejemplo, el nombre que indicas al registrarte).</li>
          <li>Tus favoritos, publicaciones de la comunidad y los ajustes que decides enviar desde la app.</li>
          <li>Registros técnicos de uso necesarios para operar el servicio (errores, seguridad y límites de peticiones).</li>
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-title-md text-on-surface">Para qué usamos tus datos</h2>
        <p className="text-body-sm text-on-surface-variant">
          Para autenticarte, guardar lo que seleccionas, mostrar tu actividad
          a otros usuarios de la comunidad y operar/mejorar el piloto. No
          vendemos datos personales ni los usamos para publicidad.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-title-md text-on-surface">Tus derechos</h2>
        <p className="text-body-sm text-on-surface-variant">
          Puedes pedir acceso, corrección o eliminación de tus datos escribiendo
          a{" "}
          <a className="text-teal-700 underline" href="mailto:privacidad@rutiva.dev">
            privacidad@rutiva.dev
          </a>
          . Al eliminar tu cuenta, removemos tus datos personales salvo los
          registros obligatorios para mantener el servicio.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-title-md text-on-surface">Seguridad y terceros</h2>
        <p className="text-body-sm text-on-surface-variant">
          La autenticación y la base de datos se gestionan con Supabase. Los
          datos viajan por HTTPS. Aun así, ningún sistema es 100% seguro; te
          pedimos usar una contraseña única y no compartir tus credenciales.
        </p>
      </section>

      <p className="mt-4 text-body-sm text-on-surface-variant">
        ¿Dudas? Escribe a{" "}
        <a className="text-teal-700 underline" href="mailto:hola@rutiva.dev">
          hola@rutiva.dev
        </a>
        .{" "}
        <Link href="/ayuda" className="text-teal-700 underline">
          Ver ayuda
        </Link>
      </p>
    </article>
  );
}