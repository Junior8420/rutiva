"use client";

import { useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { CONTACT_CHANNELS } from "@/lib/rutivaData";

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  terms: boolean;
}

const initialForm: ContactFormState = {
  name: "",
  email: "",
  subject: "Viaje o reserva",
  message: "",
  terms: false,
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function update(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const target = event.target;
    const name = target.name as keyof ContactFormState;

    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      setForm((previous) =>
        ({ ...previous, [name]: target.checked }) as ContactFormState,
      );
      return;
    }

    setForm((previous) =>
      ({ ...previous, [name]: target.value }) as ContactFormState,
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim() ||
      !form.terms
    ) {
      setError(
        "Completa nombre, correo, mensaje y la casilla de aceptación para continuar.",
      );
      return;
    }
    setError("");
    setSubmitted(true);
  }

  function reset() {
    setForm(initialForm);
    setError("");
    setSubmitted(false);
  }

  return (
    <section id="contacto" className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
                <Icon name="check" className="h-7 w-7" />
              </span>
              <h2 className="mt-3 text-headline-md text-on-surface">
                Mensaje recibido
              </h2>
              <p className="mt-1 max-w-md text-body-sm text-on-surface-variant">
                Gracias, mensaje recibido. Te contactaremos.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={reset}
                className="mt-4"
              >
                Enviar otro mensaje
              </Button>
            </div>
          ) : (
            <>
              <p className="text-label-sm font-semibold uppercase tracking-[0.18em] text-tertiary">
                Contacto
              </p>
              <h2 className="mt-1 text-headline-md text-on-surface">
                Escríbenos
              </h2>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Cuéntanos qué necesitas y te responderemos.
              </p>

              <form
                className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
                onSubmit={handleSubmit}
                noValidate
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-label-sm font-semibold text-on-surface"
                  >
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={update}
                    placeholder="Tu nombre"
                    className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 text-base sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-label-sm font-semibold text-on-surface"
                  >
                    Correo
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update}
                    placeholder="tucorreo@ejemplo.com"
                    className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 text-base sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-subject"
                    className="text-label-sm font-semibold text-on-surface"
                  >
                    Asunto
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={update}
                    className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 pr-9 text-base sm:text-sm text-on-surface focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
                  >
                    <option>Cuenta y acceso</option>
                    <option>Viaje o reserva</option>
                    <option>Precios y pagos</option>
                    <option>Contenido y comunidad</option>
                    <option>Negocios</option>
                    <option>Otro</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="text-label-sm font-semibold text-on-surface"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    value={form.message}
                    onChange={update}
                    placeholder="Cuéntanos brevemente qué necesitas."
                    className="mt-1 w-full resize-y rounded-xl border border-outline-variant bg-white px-3 py-2 text-base sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
                  />
                </div>

                <label className="flex items-start gap-2 text-label-sm text-on-surface-variant sm:col-span-2">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={form.terms}
                    onChange={update}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-outline-variant accent-amber-vivid"
                  />
                  <span>
                    Acepto que este es un ejemplo de contacto y que mis datos se
                    usarán para responder.
                  </span>
                </label>

                {error ? (
                  <p
                    className="text-sm font-medium text-error sm:col-span-2"
                    role="alert"
                  >
                    {error}
                  </p>
                ) : null}

                <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-label-sm text-on-surface-variant">
                    Este es un ejemplo; los datos no se envían a un servidor real.
                  </p>
                  <Button
                    type="submit"
                    icon={<Icon name="send" className="h-4 w-4" />}
                  >
                    Enviar mensaje
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>

        <aside className="flex flex-col gap-3">
          <h2 className="text-headline-md text-on-surface">
            Canales de atención
          </h2>
          {CONTACT_CHANNELS.map((channel) => (
            <div
              key={channel.name}
              className="rounded-2xl border border-outline-variant/70 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-tertiary">
                  <Icon name={channel.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-label-sm font-semibold text-on-surface">
                  {channel.name}
                </h3>
              </div>
              <p className="mt-2 text-sm font-semibold text-on-surface">
                {channel.value}
              </p>
              <p className="mt-1 text-label-sm text-on-surface-variant">
                {channel.description}
              </p>
              <p className="mt-2 inline-flex items-center gap-1 text-label-sm text-on-surface-variant">
                <Icon name="clock" className="h-4 w-4" />
                {channel.hours}
              </p>
            </div>
          ))}
          <div className="rounded-2xl bg-amber-gold/15 p-4 text-sm text-forest-deep">
            <p className="font-semibold">Horario de atención</p>
            <p>Lunes a viernes, 9:00–18:00 (ejemplo).</p>
          </div>
        </aside>
      </div>
    </section>
  );
}