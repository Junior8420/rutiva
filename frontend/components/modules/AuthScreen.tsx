"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import {
  AUTH_INTERESTS,
  ONBOARDING_STEPS,
} from "@/lib/rutivaData";

type Mode = "login" | "register" | "reset";

function errorMessage(error: { message: string }): string {
  const message = error.message.toLowerCase();

  if (message.includes("invalid login credentials")) {
    return "Correo o contraseña incorrectos.";
  }
  if (message.includes("email not confirmed")) {
    return "Confirma tu correo antes de iniciar sesión. Revisa tu bandeja de entrada.";
  }
  if (
    message.includes("user already registered") ||
    message.includes("already been registered")
  ) {
    return "Ese correo ya tiene cuenta. Inicia sesión.";
  }
  if (message.includes("password should be at least")) {
    return "La contraseña debe tener al menos 6 caracteres.";
  }
  if (message.includes("unable to validate email") || message.includes("invalid email")) {
    return "Ingresa un correo válido.";
  }
  if (message.includes("email rate limit")) {
    return "El servicio de correo alcanzó su límite horario (el SMTP gratuito de Supabase permite 2 correos por hora). Espera hasta una hora o configura un SMTP propio.";
  }
  if (message.includes("rate limit")) {
    return "Demasiados intentos. Espera un minuto e intenta de nuevo.";
  }

  return error.message;
}

export function AuthScreen({
  initialMode = "login",
}: {
  initialMode?: "login" | "register";
}) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [interests, setInterests] = useState<string[]>(["Cultura"]);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const nextTarget = useRef("/");

  useEffect(() => {
    const next = new URLSearchParams(window.location.search).get("next");
    if (next && next.startsWith("/") && !next.startsWith("//")) {
      nextTarget.current = next;
    }
    // El modo inicial llega como prop desde el servidor (/auth?modo=registro).
  }, []);

  /** Inicio de sesión social (Google, Facebook) vía OAuth de Supabase. */
  async function handleSocial(provider: "google" | "facebook") {
    setError("");
    setNotice("");
    setLoading(true);
    const supabase = createClient();
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}${nextTarget.current}`,
      },
    });
    setLoading(false);
    if (oauthError) {
      setError(
        "Este proveedor aún no está disponible. Mientras tanto, entra con tu correo y contraseña.",
      );
    }
  }

  function redirectAfterAuth() {
    router.replace(nextTarget.current);
    router.refresh();
  }

  useEffect(() => {
    let isActive = true;
    const supabase = createClient();

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isActive) return;
      if (session?.user && !tokenHash && !code) {
        // Ya hay sesión: esta pantalla es innecesaria (el perfil permite
        // cerrar sesión). Llevar directo al perfil.
        router.replace("/perfil");
        router.refresh();
        return;
      }
      setUser(session?.user ?? null);
    });

    // Confirmación de correo: el enlace llega con ?token_hash=&type=signup
    // (plantilla personalizada, funciona desde cualquier dispositivo) o con
    // ?code= (PKCE del mismo navegador). Intercambiar por sesión y llevar al
    // usuario a su perfil sin volver a mostrar el formulario.
    const params = new URLSearchParams(window.location.search);
    const tokenHash = params.get("token_hash");
    const verifyType = params.get("type");
    const code = params.get("code");

    void (async () => {
      if (tokenHash && verifyType) {
        setLoading(true);
        const { error: verifyError } = await supabase.auth.verifyOtp({
          type: "signup" as const,
          token_hash: tokenHash,
        });
        setLoading(false);
        if (!verifyError && isActive) {
          window.history.replaceState(null, "", window.location.pathname);
          nextTarget.current = "/perfil";
          redirectAfterAuth();
        } else if (verifyError && isActive) {
          setError(
            "El enlace de confirmación no es válido o ya fue usado. Inicia sesión; si tu correo sigue sin confirmar, intenta el enlace otra vez.",
          );
        }
        return;
      }

      if (code) {
        const { error: codeError } = await supabase.auth.exchangeCodeForSession(
          code,
        );
        if (!codeError && isActive) {
          window.history.replaceState(null, "", window.location.pathname);
          redirectAfterAuth();
        }
      }
    })();

    return () => {
      isActive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggleInterest(interest: string) {
    setInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest],
    );
  }

  function switchMode(next: Mode) {
    setMode(next);
    setError("");
    setNotice("");
    setVerificationSent(false);
    setResetSent(false);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");

    const supabase = createClient();

    if (mode === "reset") {
      if (!email.trim()) {
        setError("Ingresa tu correo para recibir el enlace de recuperación.");
        return;
      }

      setLoading(true);
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
      );
      setLoading(false);

      if (resetError) {
        setError(errorMessage(resetError));
        return;
      }

      setResetSent(true);
      return;
    }

    if (!email.trim() || !password.trim()) {
      setError("Completa tu correo y tu contraseña para continuar.");
      return;
    }

    if (mode === "register" && (!name.trim() || !terms)) {
      setError("Completa tu nombre y acepta los términos para crear la cuenta.");
      return;
    }

    setLoading(true);

    if (mode === "login") {
      const { data, error: signInError } = await supabase.auth.signInWithPassword(
        { email: email.trim(), password },
      );
      setLoading(false);

      if (signInError) {
        setError(errorMessage(signInError));
        return;
      }

      setUser(data.session?.user ?? null);
      redirectAfterAuth();
      return;
    }

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          nombre: name.trim(),
          interests,
        },
        emailRedirectTo: `${window.location.origin}/auth`,
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(errorMessage(signUpError));
      return;
    }

    if (data.session) {
      setUser(data.session.user);
      redirectAfterAuth();
      return;
    }

    setVerificationSent(true);
  }

  // handleLogout eliminado: el cierre de sesión vive en /perfil.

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
                  Piura centro, Catacaos y Narihualá
                </p>
                <p className="text-xs text-on-primary-container">
                  6 h · Turismo · Gratis · 5 paradas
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
              Tus preferencias se guardan en tu cuenta para personalizar tu
              experiencia.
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
            {user
              ? "Tu sesión"
              : mode === "register"
                ? "Crea tu cuenta"
                : mode === "reset"
                  ? "Recuperar contraseña"
                  : "Iniciar sesión"}
          </h2>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            {user
              ? "Accede a tus rutas, favoritos y planes."
              : mode === "register"
                ? "Guarda tus intereses y empieza a explorar Piura."
                : mode === "reset"
                  ? "Te enviaremos un enlace a tu correo para restablecer tu contraseña."
                  : "Accede a tus rutas, favoritos y planes."}
          </p>

          {user ? (
            // Con sesión activa esta pantalla es innecesaria (se cierra sesión
            // desde /perfil): solo se muestra mientras redirige.
            <div className="mt-4 rounded-3xl border border-outline-variant/70 bg-white p-6 text-center">
              <p className="text-body-sm text-on-surface-variant">
                Ya tienes sesión. Te llevamos a tu perfil…
              </p>
            </div>
          ) : verificationSent ? (
            <div className="mt-4 rounded-3xl border border-amber-vivid/40 bg-amber-gold/10 p-6 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
                <Icon name="send" className="h-7 w-7" />
              </span>
              <h3 className="mt-3 text-headline-md text-on-surface">
                Revisa tu correo
              </h3>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Si la cuenta no existía, te enviamos un mensaje para confirmar
                tu correo. Abre el enlace y luego vuelve aquí para iniciar
                sesión.
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  onClick={() => switchMode("login")}
                >
                  Ir a iniciar sesión
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setVerificationSent(false);
                    setMode("register");
                  }}
                >
                  Cambiar correo
                </Button>
              </div>
            </div>
          ) : resetSent ? (
            <div className="mt-4 rounded-3xl border border-amber-vivid/40 bg-amber-gold/10 p-6 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
                <Icon name="send" className="h-7 w-7" />
              </span>
              <h3 className="mt-3 text-headline-md text-on-surface">
                Correo enviado
              </h3>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Si ese correo está registrado, recibirás un enlace para
                restablecer tu contraseña. Revisa también la carpeta de spam.
              </p>
              <div className="mt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => switchMode("login")}
                >
                  Volver a iniciar sesión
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

              {mode === "reset" ? (
                <form
                  className="mt-4 flex flex-col gap-3"
                  onSubmit={handleSubmit}
                  noValidate
                >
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

                  {error ? (
                    <p className="text-sm font-medium text-error" role="alert">
                      {error}
                    </p>
                  ) : null}

                  <Button
                    type="submit"
                    disabled={loading}
                    icon={<Icon name="arrow-right" className="h-4 w-4" />}
                  >
                    {loading ? "Enviando…" : "Enviar enlace"}
                  </Button>
                </form>
              ) : (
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
                        Acepto los términos y la política de privacidad para
                        crear mi cuenta.
                      </span>
                    </label>
                  ) : null}

                  {error ? (
                    <p className="text-sm font-medium text-error" role="alert">
                      {error}
                    </p>
                  ) : null}

                  <Button
                    type="submit"
                    disabled={loading}
                    icon={<Icon name="arrow-right" className="h-4 w-4" />}
                  >
                    {loading
                      ? "Procesando…"
                      : mode === "login"
                        ? "Entrar"
                        : "Crear cuenta"}
                  </Button>
                </form>
              )}

              {mode === "login" || mode === "register" ? (
                <>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="h-px flex-1 bg-outline-variant" />
                    <span className="text-xs uppercase tracking-wider text-on-surface-variant">
                      o continúa con
                    </span>
                    <span className="h-px flex-1 bg-outline-variant" />
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => void handleSocial("google")}
                      disabled={loading}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-outline-variant bg-white px-4 text-sm font-semibold text-on-surface transition hover:bg-surface-container-low"
                    >
                      <Icon name="google" className="h-4 w-4" />
                      Continuar con Google
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleSocial("facebook")}
                      disabled={loading}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-outline-variant bg-white px-4 text-sm font-semibold text-on-surface transition hover:bg-surface-container-low"
                    >
                      <Icon name="facebook" className="h-4 w-4" />
                      Continuar con Facebook
                    </button>
                  </div>
                </>
              ) : null}

              <div className="mt-3 flex flex-col gap-1 text-label-sm text-on-surface-variant">
                {mode === "login" ? (
                  <button
                    type="button"
                    onClick={() => switchMode("reset")}
                    className="min-h-11 w-fit text-left underline"
                  >
                    Olvidé mi contraseña
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => switchMode("login")}
                    className="min-h-11 w-fit text-left underline"
                  >
                    Volver a iniciar sesión
                  </button>
                )}
                <div className="flex flex-wrap gap-4">
                  <Link href="/privacidad" className="inline-flex min-h-11 items-center underline">
                    Privacidad
                  </Link>
                  <Link href="/terminos" className="inline-flex min-h-11 items-center underline">
                    Términos
                  </Link>
                </div>
              </div>

              {(mode === "login" || mode === "register") ? (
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
              ) : null}

              <p className="mt-4 text-center text-xs text-on-surface-variant">
                Al crear una cuenta aceptas los términos y la política de
                privacidad de Rutiva.
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}