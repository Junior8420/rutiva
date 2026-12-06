"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import {
  AUTH_INTERESTS,
  AUTH_SOCIALS,
  ONBOARDING_STEPS,
} from "@/lib/rutivaData";

type Mode = "login" | "register";

export function AuthScreen() {
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [interests, setInterests] = useState<string[]>(["Cultura"]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleInterest(interest: string) {
    setInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest],
    );
  }

  function switchMode(next: Mode) {
    setMode(next);
    setSubmitted(false);
    setError("");
    setNotice("");
  }

  function reset() {
    setName("");
    setEmail("");
    setPassword("");
    setTerms(false);
    setError("");
    setNotice("");
    setSubmitted(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Completa tu correo y tu contraseña para continuar.");
      return;
    }
    if (mode === "register" && (!name.trim() || !terms)) {
      setError("Completa tu nombre y acepta los términos para crear la cuenta.");
      return;
    }
    setError("");
    setNotice("");
    setSubmitted(true);
  }

  return (
    <div className="flex min-h-screen bg-surface lg:h-screen">
      <aside className="relative hidden w-[48%] min-h-screen flex-col justify-between overflow-y-auto bg-forest-deep p-8 text-on-primary xl:p-12 lg:flex">
        <Image
          src="/images/rutiva/motero.jpg"
          alt="Ruta por Piura"
          fill
          sizes="(min-width:1024px) 48vw, 100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/85 to-forest-deep/40" />

        <div className="relative flex h-full flex-col gap-6">
          <Link href="/" className="inline-flex items-center gap-2 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
              <Icon name="mountain" className="h-5 w-5" />
            </span>
            <span className="font-display text-2xl">Rutiva</span>
          </Link>

          <div>
            <p className="text-label-sm uppercase tracking-[0.2em] text-amber-gold">
              Piura, Perú
            </p>
            <h1 className="mt-2 max-w-md font-display text-4xl leading-tight text-white xl:text-5xl">
              Descubre Piura con rutas y compañeros
            </h1>
            <p className="mt-3 max-w-md text-sm text-on-primary-container">
              Planifica, guarda y comparte experiencias por la costa, la sierra
              y los sitios culturales de la ciudad.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-black/20 p-4 backdrop-blur">
            <p className="text-label-sm uppercase tracking-wider text-amber-gold">
              Tu plan inicial
            </p>
            <div className="mt-2 flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
                <Icon name="route" className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Aventura Cultural en Catacaos
                </p>
                <p className="text-xs text-on-primary-container">
                  4 h · S/ 90 aprox. · 3 paradas
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {interests.length > 0 ? (
                interests.slice(0, 4).map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full bg-white/10 px-2 py-1 text-[10px] text-white"
                  >
                    {interest}
                  </span>
                ))
              ) : (
                <span className="text-xs text-on-primary-container">
                  Sin intereses seleccionados
                </span>
              )}
            </div>
          </div>

          <div>
            <p className="text-label-sm uppercase tracking-wider text-amber-gold">
              Onboarding
            </p>
            <ol className="mt-2 flex flex-col gap-2">
              {ONBOARDING_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="flex items-start gap-2 text-xs text-on-primary-container"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-vivid text-[10px] font-bold text-forest-deep">
                    {step.number}
                  </span>
                  <span>{step.title}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-auto">
            <p className="text-label-sm font-semibold text-on-primary-container">
              Tus intereses
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {AUTH_INTERESTS.map((interest) => {
                const active = interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    aria-pressed={active}
                    className={`min-h-11 rounded-full border px-3 text-xs font-semibold transition ${
                      active
                        ? "border-amber-vivid bg-amber-vivid text-forest-deep"
                        : "border-white/20 bg-white/5 text-on-primary-container hover:border-white/50 hover:text-white"
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[10px] leading-4 text-on-primary-container/80">
              Tu privacidad es importante. En esta demo no se envían datos
              reales.
            </p>
          </div>
        </div>
      </aside>

      <main className="flex min-h-screen flex-1 items-start justify-center overflow-y-auto px-4 py-8 sm:px-6 lg:min-h-screen lg:items-center lg:overflow-y-auto lg:px-12">
        <div className="w-full max-w-md">
          <div className="mb-6 lg:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-forest-deep"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-deep text-white">
                <Icon name="mountain" className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl">Rutiva</span>
            </Link>
            <h1 className="mt-4 font-display text-3xl leading-tight text-on-surface">
              Descubre Piura con rutas y compañeros
            </h1>
            <p className="mt-1 text-sm text-on-surface-variant">
              Planifica, guarda y comparte experiencias en Piura.
            </p>
            <ol className="mt-3 flex flex-col gap-1 text-xs text-on-surface-variant">
              {ONBOARDING_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="flex items-start gap-2"
                >
                  <span className="font-semibold text-tertiary">
                    {step.number}
                  </span>
                  <span>{step.title}</span>
                </li>
              ))}
            </ol>
            <div className="mt-3">
              <p className="text-label-sm font-semibold text-on-surface">
                Tus intereses
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {AUTH_INTERESTS.map((interest) => {
                  const active = interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      aria-pressed={active}
                      className={`min-h-11 rounded-full border px-3 text-xs font-semibold transition ${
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
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Link
              href="/ayuda"
              className="text-label-sm font-semibold text-tertiary underline"
            >
              Ayuda
            </Link>
            <Link
              href="/"
              className="text-label-sm text-on-surface-variant hover:underline"
            >
              Volver a Rutiva
            </Link>
          </div>

          <h2 className="mt-4 text-headline-md text-on-surface">
            {mode === "login" ? "Iniciar sesión" : "Crea tu cuenta"}
          </h2>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            {mode === "login"
              ? "Accede a tus rutas, favoritos y planes."
              : "Guarda tus intereses y empieza a explorar Piura."}
          </p>

          <div className="mt-4 grid grid-cols-2 rounded-full bg-surface-container-low p-1">
            <button
              type="button"
              onClick={() => switchMode("login")}
              aria-pressed={mode === "login"}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                mode === "login"
                  ? "bg-white text-on-surface shadow-sm"
                  : "text-on-surface-variant"
              }`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => switchMode("register")}
              aria-pressed={mode === "register"}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                mode === "register"
                  ? "bg-white text-on-surface shadow-sm"
                  : "text-on-surface-variant"
              }`}
            >
              Crear cuenta
            </button>
          </div>

          {submitted ? (
            <div className="mt-4 rounded-3xl border border-amber-vivid/40 bg-amber-gold/10 p-6 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
                <Icon name="check" className="h-7 w-7" />
              </span>
              <h3 className="mt-3 text-headline-md text-on-surface">
                {mode === "login" ? "Bienvenido a Rutiva" : "Cuenta creada"}
              </h3>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Esta es una demo de autenticación; no se enviaron credenciales
                reales.
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <Button href="/explorar">Ir a Rutiva</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={reset}
                >
                  Editar datos
                </Button>
              </div>
            </div>
          ) : (
            <>
              {notice ? (
                <p className="mt-3 rounded-xl bg-amber-gold/15 p-3 text-sm text-forest-deep">
                  {notice}
                </p>
              ) : null}

              <form
                className="mt-4 flex flex-col gap-3"
                onSubmit={handleSubmit}
                noValidate
              >
                {mode === "register" ? (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="text-label-sm font-semibold text-on-surface"
                    >
                      Nombre
                    </label>
                    <input
                      id="auth-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Tu nombre"
                      className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
                    />
                  </div>
                ) : null}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="text-label-sm font-semibold text-on-surface"
                  >
                    Correo
                  </label>
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="tucorreo@ejemplo.com"
                    className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="text-label-sm font-semibold text-on-surface"
                  >
                    Contraseña
                  </label>
                  <input
                    id="auth-password"
                    name="password"
                    type="password"
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="mt-1 w-full rounded-xl border border-outline-variant bg-white px-3 py-2 text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
                  />
                </div>

                {mode === "register" ? (
                  <label className="flex items-start gap-2 text-label-sm text-on-surface-variant">
                    <input
                      type="checkbox"
                      checked={terms}
                      onChange={(event) => setTerms(event.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-outline-variant accent-amber-vivid"
                    />
                    <span>
                      Acepto los términos y la política de privacidad de esta
                      demo.
                    </span>
                  </label>
                ) : null}

                {error ? (
                  <p
                    className="text-sm font-medium text-error"
                    role="alert"
                  >
                    {error}
                  </p>
                ) : null}

                <Button
                  type="submit"
                  icon={<Icon name="arrow-right" className="h-4 w-4" />}
                >
                  {mode === "login" ? "Entrar" : "Crear cuenta"}
                </Button>
              </form>

              <div className="mt-3 flex flex-col gap-1 text-label-sm text-on-surface-variant">
                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      "En esta demo no hay recuperación de contraseña real.",
                    )
                  }
                  className="min-h-11 w-fit text-left underline"
                >
                  Olvidé mi contraseña
                </button>
                <div className="flex flex-wrap gap-4">
                  <a href="/ayuda" className="inline-flex min-h-11 items-center underline">
                    Privacidad
                  </a>
                  <a href="/ayuda" className="inline-flex min-h-11 items-center underline">
                    Términos
                  </a>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center gap-3 text-label-sm text-on-surface-variant">
                  <span className="h-px flex-1 bg-outline-variant" />
                  o continúa con
                  <span className="h-px flex-1 bg-outline-variant" />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {AUTH_SOCIALS.map((social) => (
                    <button
                      key={social.provider}
                      type="button"
                      onClick={() =>
                        setNotice(
                          `Inicio con ${social.provider} es simulado en esta demo.`,
                        )
                      }
                      className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface transition hover:bg-surface-container-low"
                    >
                      <Icon name={social.icon} className="h-4 w-4 shrink-0" />
                      {social.provider}
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-on-surface-variant">
                Los datos son de ejemplo; no se envían credenciales reales.
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}