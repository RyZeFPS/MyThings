"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import {
  getAuthErrorMessage,
  isPrivateRegistrationError,
  normalizeDisplayName,
  normalizeEmail,
  validateDisplayName,
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
} from "@/features/auth/auth-validation";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

type AuthMode = "login" | "register";

interface Feedback {
  readonly message: string;
  readonly tone: "error" | "success";
}

interface LoginFormProps {
  readonly initialFeedback?: Feedback | undefined;
}

const unavailableFeedback: Feedback = {
  message: "El acceso real todavía no está configurado. Puedes usar la demostración.",
  tone: "error",
};

export function LoginForm({ initialFeedback }: LoginFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [magicEmail, setMagicEmail] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(initialFeedback ?? null);
  const [pendingAction, setPendingAction] = useState<
    "login" | "magic-link" | "register" | null
  >(null);

  function selectMode(nextMode: AuthMode) {
    setMode(nextMode);
    setFeedback(null);
  }

  async function handlePasswordLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = password.length === 0 ? "Escribe tu contraseña." : null;
    if (emailError !== null || passwordError !== null) {
      setFeedback({
        message: emailError ?? passwordError ?? "Revisa los datos.",
        tone: "error",
      });
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (supabase === null) {
      setFeedback(unavailableFeedback);
      return;
    }

    setPendingAction("login");
    setFeedback(null);
    const { error } = await supabase.auth.signInWithPassword({
      email: normalizeEmail(email),
      password,
    });
    setPendingAction(null);

    if (error !== null) {
      setFeedback({
        message: getAuthErrorMessage("password", error.code),
        tone: "error",
      });
      return;
    }

    router.replace("/app");
    router.refresh();
  }

  async function handleRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError =
      validateDisplayName(displayName) ??
      validateEmail(email) ??
      validatePassword(password) ??
      validatePasswordConfirmation(password, passwordConfirmation);
    if (validationError !== null) {
      setFeedback({ message: validationError, tone: "error" });
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (supabase === null) {
      setFeedback(unavailableFeedback);
      return;
    }

    setPendingAction("register");
    setFeedback(null);
    const redirectTo = `${window.location.origin}/auth/callback?next=/app`;
    const { data, error } = await supabase.auth.signUp({
      email: normalizeEmail(email),
      password,
      options: {
        data: { display_name: normalizeDisplayName(displayName) },
        emailRedirectTo: redirectTo,
      },
    });
    setPendingAction(null);

    if (error !== null && !isPrivateRegistrationError(error.code)) {
      setFeedback({
        message: getAuthErrorMessage("register", error.code),
        tone: "error",
      });
      return;
    }

    if (data.session !== null) {
      router.replace("/app");
      router.refresh();
      return;
    }

    setFeedback({
      message:
        "Si el correo puede registrarse, recibirás un mensaje para confirmar la cuenta.",
      tone: "success",
    });
  }

  async function handleMagicLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const emailError = validateEmail(magicEmail);
    if (emailError !== null) {
      setFeedback({ message: emailError, tone: "error" });
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (supabase === null) {
      setFeedback(unavailableFeedback);
      return;
    }

    setPendingAction("magic-link");
    setFeedback(null);
    const redirectTo = `${window.location.origin}/auth/callback?next=/app`;
    const { error } = await supabase.auth.signInWithOtp({
      email: normalizeEmail(magicEmail),
      options: { emailRedirectTo: redirectTo, shouldCreateUser: false },
    });
    setPendingAction(null);

    const isRateLimited =
      error?.code === "over_request_rate_limit" ||
      error?.code === "over_email_send_rate_limit";
    setFeedback(
      error !== null && isRateLimited
        ? { message: getAuthErrorMessage("magic-link", error.code), tone: "error" }
        : {
            message:
              "Si existe una cuenta para ese correo, recibirás un enlace de acceso.",
            tone: "success",
          },
    );
  }

  const pending = pendingAction !== null;

  return (
    <div className="mt-8">
      <div
        aria-label="Elige cómo acceder"
        className="grid grid-cols-2 rounded-2xl bg-brand-soft p-1"
        role="group"
      >
        <button
          aria-pressed={mode === "login"}
          className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
            mode === "login" ? "bg-white text-ink shadow-sm" : "text-muted"
          }`}
          disabled={pending}
          onClick={() => selectMode("login")}
          type="button"
        >
          Iniciar sesión
        </button>
        <button
          aria-pressed={mode === "register"}
          className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
            mode === "register" ? "bg-white text-ink shadow-sm" : "text-muted"
          }`}
          disabled={pending}
          onClick={() => selectMode("register")}
          type="button"
        >
          Crear cuenta
        </button>
      </div>

      {mode === "login" ? (
        <form className="mt-6 grid gap-5" onSubmit={handlePasswordLogin}>
          <EmailField email={email} onChange={setEmail} />
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Contraseña
            <input
              autoComplete="current-password"
              className="rounded-2xl border border-line bg-white px-4 py-3 font-normal outline-none transition focus:border-brand"
              disabled={pending}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </label>
          <div className="flex justify-end">
            <Link className="text-sm font-semibold text-brand" href="/forgot-password">
              He olvidado mi contraseña
            </Link>
          </div>
          <button
            className="rounded-2xl bg-brand px-5 py-3 font-semibold text-white disabled:opacity-60"
            disabled={pending}
            type="submit"
          >
            {pendingAction === "login" ? "Entrando…" : "Entrar"}
          </button>
        </form>
      ) : (
        <form className="mt-6 grid gap-5" onSubmit={handleRegistration}>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Nombre
            <input
              autoComplete="name"
              className="rounded-2xl border border-line bg-white px-4 py-3 font-normal outline-none transition focus:border-brand"
              disabled={pending}
              maxLength={80}
              onChange={(event) => setDisplayName(event.target.value)}
              placeholder="Alex García"
              required
              type="text"
              value={displayName}
            />
          </label>
          <EmailField disabled={pending} email={email} onChange={setEmail} />
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Contraseña
            <input
              aria-describedby="password-help"
              autoComplete="new-password"
              className="rounded-2xl border border-line bg-white px-4 py-3 font-normal outline-none transition focus:border-brand"
              disabled={pending}
              maxLength={128}
              minLength={8}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
            <span className="font-normal text-muted" id="password-help">
              Mínimo 8 caracteres. Una frase larga es más fácil de recordar y proteger.
            </span>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Repite la contraseña
            <input
              autoComplete="new-password"
              className="rounded-2xl border border-line bg-white px-4 py-3 font-normal outline-none transition focus:border-brand"
              disabled={pending}
              maxLength={128}
              minLength={8}
              onChange={(event) => setPasswordConfirmation(event.target.value)}
              required
              type="password"
              value={passwordConfirmation}
            />
          </label>
          <button
            className="rounded-2xl bg-brand px-5 py-3 font-semibold text-white disabled:opacity-60"
            disabled={pending}
            type="submit"
          >
            {pendingAction === "register" ? "Creando cuenta…" : "Crear cuenta"}
          </button>
        </form>
      )}

      {feedback === null ? null : (
        <p
          aria-live="polite"
          className={`mt-5 rounded-2xl p-4 text-sm leading-6 ${
            feedback.tone === "error"
              ? "border border-danger/20 bg-red-50 text-ink"
              : "bg-brand-soft text-ink"
          }`}
          role={feedback.tone === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}

      <details className="mt-7 border-t border-line pt-6">
        <summary className="cursor-pointer text-center text-sm font-semibold text-brand">
          Entrar con un enlace por correo
        </summary>
        <form className="mt-5 grid gap-4" onSubmit={handleMagicLink}>
          <p className="text-sm leading-6 text-muted">
            Alternativa sin contraseña para cuentas que ya existen.
          </p>
          <EmailField
            disabled={pending}
            email={magicEmail}
            onChange={setMagicEmail}
            prefix="magic"
          />
          <button
            className="rounded-2xl border border-brand px-5 py-3 font-semibold text-brand disabled:opacity-60"
            disabled={pending}
            type="submit"
          >
            {pendingAction === "magic-link" ? "Enviando…" : "Recibir enlace de acceso"}
          </button>
        </form>
      </details>
    </div>
  );
}

interface EmailFieldProps {
  readonly disabled?: boolean;
  readonly email: string;
  readonly onChange: (value: string) => void;
  readonly prefix?: string;
}

function EmailField({
  disabled = false,
  email,
  onChange,
  prefix = "account",
}: EmailFieldProps) {
  const inputId = `${prefix}-email`;

  return (
    <label className="grid gap-2 text-sm font-semibold text-ink" htmlFor={inputId}>
      Correo electrónico
      <input
        autoCapitalize="none"
        autoComplete="email"
        className="rounded-2xl border border-line bg-white px-4 py-3 font-normal outline-none transition focus:border-brand"
        disabled={disabled}
        id={inputId}
        inputMode="email"
        maxLength={254}
        onChange={(event) => onChange(event.target.value)}
        placeholder="tu@email.com"
        required
        spellCheck={false}
        type="email"
        value={email}
      />
    </label>
  );
}
