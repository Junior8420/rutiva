"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { AUTH_INTERESTS } from "@/lib/rutivaData";

export function OnboardingFlow() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;
    const supabase = createClient();

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isActive) {
        return;
      }

      setReady(true);

      if (!session?.access_token) {
        setUser(null);
        return;
      }

      setUser(session.user);

      const current = session.user.user_metadata?.intereses;
      if (Array.isArray(current)) {
        setInterests(
          current.filter((item): item is string => typeof item === "string"),
        );
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  function toggleInterest(interest: string) {
    setInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest],
    );
  }

  async function handleSave() {
    if (interests.length === 0) {
      setError("Selecciona al menos un interés para personalizar tu experiencia.");
      return;
    }

    setSaving(true);
    setError("");

    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({
      data: { intereses: interests },
    });

    setSaving(false);

    if (updateError) {
      setError(updateError.message || "No pudimos guardar tus intereses.");
      return;
    }

    setSaved(true);
  }

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-4">
        <p className="text-body-sm text-on-surface-variant">Cargando tu cuenta…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-8">
        <div className="w-full max-w-md rounded-3xl border border-outline-variant/70 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
            <Icon name="user" className="h-7 w-7" />
          </span>
          <h1 className="mt-4 text-headline-md text-on-surface">
            Inicia sesión para personalizar tu experiencia
          </h1>
          <p className="mt-2 text-body-sm text-on-surface-variant">
            Tus intereses se guardan en tu cuenta y se usan para recomendarte
            rutas y destinos. Crea una cuenta o inicia sesión para continuar.
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button href="/auth">Iniciar sesión</Button>
            <Button variant="outline" href="/explorar">
              Explorar sin cuenta
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (saved) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-8">
        <div className="w-full max-w-md rounded-3xl border border-outline-variant/70 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
            <Icon name="check" className="h-7 w-7" />
          </span>
          <h1 className="mt-4 text-headline-md text-on-surface">
            ¡Intereses guardados!
          </h1>
          <p className="mt-2 text-body-sm text-on-surface-variant">
            Guardamos {interests.length}{" "}
            {interests.length === 1 ? "interés" : "intereses"} en tu cuenta.
            Ya podemos usarlas para recomendarte experiencias.
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button href="/explorar">Explorar Piura</Button>
            <Button href="/perfil" variant="outline">
              Ver mi perfil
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
          href="/"
          className="inline-flex min-h-11 items-center text-label-sm font-semibold text-tertiary underline"
        >
          Volver al inicio
        </Link>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 py-6 sm:px-6 lg:items-center">
        <div className="w-full max-w-2xl">
          <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-8">
            <p className="text-label-sm font-semibold uppercase tracking-[0.18em] text-tertiary">
              Personalización · 1 de 1
            </p>

            <h1 className="mt-3 text-headline-md text-on-surface">
              Elige tus intereses
            </h1>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Selecciona una o más categorías para personalizar tus
              recomendaciones. Esto se guarda en tu cuenta.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {AUTH_INTERESTS.map((interest) => {
                const active = interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    aria-pressed={active}
                    className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition ${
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

            <div className="mt-4 flex flex-col gap-1">
              <p className="text-label-sm text-on-surface-variant">
                {interests.length}{" "}
                {interests.length === 1 ? "interés seleccionado" : "intereses seleccionados"}
              </p>
              {user.email ? (
                <p className="text-label-sm text-on-surface-variant">
                  Cuenta: {user.email}
                </p>
              ) : null}
            </div>

            {error ? (
              <p className="mt-3 rounded-xl bg-error/10 p-3 text-sm font-medium text-error" role="alert">
                {error}
              </p>
            ) : null}

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setInterests([])}
                disabled={saving}
              >
                Limpiar
              </Button>
              <Button
                type="button"
                onClick={handleSave}
                disabled={saving || interests.length === 0}
                icon={<Icon name="check" className="h-4 w-4" />}
              >
                {saving ? "Guardando…" : "Guardar intereses"}
              </Button>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-on-surface-variant">
            Solo tu cuenta puede ver estos datos. Puedes cambiarlos cuando quieras
            desde tu perfil.
          </p>
        </div>
      </main>
    </div>
  );
}