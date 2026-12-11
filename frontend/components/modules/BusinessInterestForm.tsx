"use client";

import { useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { BUSINESS_CATEGORIES, BUSINESS_STEPS } from "@/lib/rutivaData";

interface BusinessInterestFormState {
  name: string;
  category: string;
  email: string;
  whatsapp: string;
  description: string;
  terms: boolean;
}

const initialForm: BusinessInterestFormState = {
  name: "",
  category: BUSINESS_CATEGORIES[0].name,
  email: "",
  whatsapp: "",
  description: "",
  terms: false,
};

export function BusinessInterestForm() {
  const [form, setForm] = useState<BusinessInterestFormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  function update(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const target = event.target;
    const name = target.name as keyof BusinessInterestFormState;

    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      setForm((previous) =>
        ({ ...previous, [name]: target.checked }) as BusinessInterestFormState,
      );
      return;
    }

    setForm((previous) =>
      ({ ...previous, [name]: target.value }) as BusinessInterestFormState,
    );
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.terms) {
      setError(
        "Completa el nombre, el correo y la casilla de aceptación para continuar.",
      );
      return;
    }

    setSending(true);
    setError("");

    try {
      const payload = {
        business_name: form.name.trim(),
        category: form.category,
        contact_email: form.email.trim(),
        ...(form.whatsapp.trim() ? { whatsapp: form.whatsapp.trim() } : {}),
        ...(form.description.trim()
          ? { description: form.description.trim() }
          : {}),
      };
      const response = await fetch("/api/business-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let message = "No pudimos enviar la solicitud. Intenta nuevamente.";
        try {
          const payload = await response.json();
          const details = Array.isArray(payload?.error?.details)
            ? payload.error.details
            : [];
          message =
            details[0]?.message ??
            payload?.error?.message ??
            message;
        } catch {
          // La respuesta no era JSON: se conserva el mensaje genérico.
        }
        setError(message);
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        "No hay conexión con el servidor. Revisa tu conexión e intenta nuevamente.",
      );
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setForm(initialForm);
    setError("");
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-amber-vivid/40 bg-amber-gold/10 p-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h2 className="mt-3 text-headline-md text-on-surface">
          Solicitud recibida
        </h2>
        <p className="mx-auto mt-1 max-w-md text-body-sm text-on-surface-variant">
          Gracias, revisaremos tu solicitud y te contactaremos.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={reset}
          className="mt-4"
        >
          Enviar otra solicitud
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-label-sm font-semibold uppercase tracking-[0.18em] text-tertiary">
            Solicitud de acceso
          </p>
          <h2 className="mt-1 text-headline-md text-on-surface">
            Deja tus datos y te contactaremos
          </h2>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Cuéntanos qué ofrece tu negocio y cómo contactarte.
          </p>

          <form
            className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
            onSubmit={handleSubmit}
            noValidate
          >
            <div>
              <label
                htmlFor="business-name"
                className="text-label-sm font-semibold text-on-surface"
              >
                Nombre del negocio
              </label>
              <input
                id="business-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={update}
                placeholder="Ej. Café Chabé"
                className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 text-base sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
              />
            </div>

            <div>
              <label
                htmlFor="business-category"
                className="text-label-sm font-semibold text-on-surface"
              >
                Categoría
              </label>
              <select
                id="business-category"
                name="category"
                value={form.category}
                onChange={update}
                className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 pr-9 text-base sm:text-sm text-on-surface focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
              >
                {BUSINESS_CATEGORIES.map((category) => (
                  <option key={category.name} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="business-email"
                className="text-label-sm font-semibold text-on-surface"
              >
                Correo
              </label>
              <input
                id="business-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={update}
                placeholder="hola@negocio.com"
                className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 text-base sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
              />
            </div>

            <div>
              <label
                htmlFor="business-whatsapp"
                className="text-label-sm font-semibold text-on-surface"
              >
                WhatsApp
              </label>
              <input
                id="business-whatsapp"
                name="whatsapp"
                type="tel"
                value={form.whatsapp}
                onChange={update}
                placeholder="+51 999 000 000"
                className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 text-base sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="business-description"
                className="text-label-sm font-semibold text-on-surface"
              >
                Descripción breve
              </label>
              <textarea
                id="business-description"
                name="description"
                rows={3}
                value={form.description}
                onChange={update}
                placeholder="Cuénta qué ofrece tu negocio y qué recuerda mejor a un viajero."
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
                Acepto que mis datos se usarán para contactarme y revisar esta solicitud.
              </span>
            </label>

            {error ? (
              <p className="text-sm font-medium text-error sm:col-span-2" role="alert">
                {error}
              </p>
            ) : null}

            <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-label-sm text-on-surface-variant">
                Tus datos se usan solo para contactarte y revisar la solicitud.
              </p>
              <Button
                type="submit"
                disabled={sending}
                icon={<Icon name="send" className="h-4 w-4" />}
              >
                {sending ? "Enviando..." : "Enviar solicitud"}
              </Button>
            </div>
          </form>
        </div>

        <aside className="rounded-2xl bg-surface-container-low p-4">
          <h3 className="text-title-sm text-on-surface">Qué pasa después</h3>
          <ol className="mt-2 flex flex-col gap-3 text-label-sm text-on-surface-variant">
            {BUSINESS_STEPS.slice(0, 3).map((step) => (
              <li key={step.number} className="flex gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-label-sm font-semibold text-tertiary">
                  {step.number}
                </span>
                <span>{step.title}</span>
              </li>
            ))}
          </ol>
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-white p-3 text-label-sm text-on-surface-variant">
            <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-tertiary" />
            <span>
              Horario de respuesta: lunes a viernes, 9:00–18:00.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}