"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { AUTH_INTERESTS, ONBOARDING_STEPS } from "@/lib/rutivaData";

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [interests, setInterests] = useState<string[]>(["Cultura"]);
  const [finished, setFinished] = useState(false);

  function toggleInterest(interest: string) {
    setInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest],
    );
  }

  function next() {
    if (step < ONBOARDING_STEPS.length - 1) setStep(step + 1);
  }

  function back() {
    if (step > 0) setStep(step - 1);
  }

  if (finished) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-8">
        <div className="w-full max-w-md rounded-3xl border border-outline-variant/70 bg-white p-6 text-center shadow-sm sm:p-8">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
            <Icon name="check" className="h-7 w-7" />
          </span>
          <h1 className="mt-3 text-headline-md text-on-surface">
            ¡Listo, {name.trim() || "viajero"}!
          </h1>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Tu plan inicial está listo. Explora rutas, favoritos y negocios en
            Piura.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button href="/explorar">Explorar Piura</Button>
            <Button href="/" variant="outline">
              Volver al inicio
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="flex items-center justify-between gap-3 border-b border-outline-variant bg-surface/95 px-4 py-3 sm:px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-forest-deep">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-deep text-white">
            <Icon name="mountain" className="h-5 w-5" />
          </span>
          <span className="font-display text-2xl">Rutiva</span>
        </Link>
        <Link
          href="/auth"
          className="inline-flex min-h-11 items-center text-label-sm font-semibold text-tertiary underline"
        >
          Volver a inicio de sesión
        </Link>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 py-6 sm:px-6 lg:items-center">
        <div className="w-full max-w-2xl">
          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-8">
            <p className="text-label-sm font-semibold uppercase tracking-[0.18em] text-tertiary">
                Paso {step + 1} de {ONBOARDING_STEPS.length}
              </p>

            <ol className="mt-4 grid grid-cols-3 gap-2">
              {ONBOARDING_STEPS.map((item, index) => {
                const active = index === step;
                const complete = index < step;
                return (
                  <li
                    key={item.number}
                    className={`flex items-center gap-2 text-xs ${
                      active || complete
                        ? "font-semibold text-on-surface"
                        : "text-on-surface-variant"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        complete
                          ? "bg-tertiary text-white"
                          : active
                            ? "bg-amber-vivid text-forest-deep"
                            : "bg-surface-container-low text-on-surface-variant"
                      }`}
                    >
                      {complete ? (
                        <Icon name="check" className="h-3.5 w-3.5" />
                      ) : (
                        item.number
                      )}
                    </span>
                    <span className="hidden sm:inline">{item.title}</span>
                  </li>
                );
              })}
            </ol>

            <div className="mt-6">
              {step === 0 ? (
                <>
                  <h2 className="text-headline-md text-on-surface">
                    Crea tu perfil
                  </h2>
                  <p className="mt-1 text-body-sm text-on-surface-variant">
                    Usa un nombre con el que quieras que te reconozcan.
                  </p>
                  <label
                    htmlFor="onboarding-name"
                    className="mt-4 block text-label-sm font-semibold text-on-surface"
                  >
                    Nombre
                  </label>
                  <input
                    id="onboarding-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Tu nombre"
                    autoFocus
                    className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2.5 text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
                  />
                  <p className="mt-1 text-label-sm text-on-surface-variant">
                    {name.trim()
                      ? "Listo para continuar."
                      : "Escribe tu nombre para habilitar Siguiente."}
                  </p>
                </>
              ) : null}

              {step === 1 ? (
                <>
                  <h2 className="text-headline-md text-on-surface">
                    Elige tus intereses
                  </h2>
                  <p className="mt-1 text-body-sm text-on-surface-variant">
                    Selecciona una o más categorías para personalizar tus
                    recomendaciones.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {AUTH_INTERESTS.map((interest) => {
                      const active = interests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => toggleInterest(interest)}
                          aria-pressed={active}
                          className={`min-h-11 rounded-full border px-3 text-sm font-semibold transition ${
                            active
                              ? "border-amber-vivid bg-amber-vivid text-forest-deep"
                              : "border-outline-variant bg-white text-on-surface-variant hover:border-amber-vivid hover:text-on-surface"
                          }`}
                        >
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-label-sm text-on-surface-variant">
                    {interests.length} intereses seleccionados.
                  </p>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <h2 className="text-headline-md text-on-surface">
                    Listo para explorar
                  </h2>
                  <p className="mt-1 text-body-sm text-on-surface-variant">
                    Revisa tu plan inicial antes de continuar.
                  </p>
                  <div className="mt-4 rounded-2xl bg-surface-container-low p-4">
                    <p className="text-label-sm font-semibold text-tertiary">
                      Tu perfil
                    </p>
                    <p className="mt-1 text-sm font-semibold text-on-surface">
                      {name.trim() || "Viajero"}
                    </p>
                    <p className="mt-2 text-label-sm text-on-surface-variant">
                      Intereses: {interests.join(", ")}
                    </p>
                    <p className="mt-2 text-label-sm text-on-surface-variant">
                      Plan inicial: Aventura Cultural en Catacaos · 4 h ·
                      S/ 90 aprox.
                    </p>
                  </div>
                </>
              ) : null}
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              {step > 0 ? (
                <Button type="button" variant="outline" onClick={back}>
                  Volver
                </Button>
              ) : null}
              {step < ONBOARDING_STEPS.length - 1 ? (
                <Button
                  type="button"
                  onClick={next}
                  disabled={step === 0 && name.trim().length === 0}
                  icon={<Icon name="arrow-right" className="h-4 w-4" />}
                >
                  Siguiente
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => setFinished(true)}
                  icon={<Icon name="check" className="h-4 w-4" />}
                >
                  Finalizar
                </Button>
              )}
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-on-surface-variant">
            Demo; no se guardan datos reales.
          </p>
        </div>
      </main>
    </div>
  );
}