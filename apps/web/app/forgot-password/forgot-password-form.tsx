"use client";

import { useState, type FormEvent } from "react";

import {
  getAuthErrorMessage,
  isPrivateRecoveryError,
  normalizeEmail,
  validateEmail,
} from "@/features/auth/auth-validation";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

interface Feedback {
  readonly message: string;
  readonly tone: "error" | "success";
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError = validateEmail(email);
    if (validationError !== null) {
      setFeedback({ message: validationError, tone: "error" });
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (supabase === null) {
      setFeedback({
        message: "La recuperación todavía no está configurada.",
        tone: "error",
      });
      return;
    }

    setPending(true);
    setFeedback(null);
    const redirectTo = `${window.location.origin}/auth/callback?next=/auth/update-password`;
    const { error } = await supabase.auth.resetPasswordForEmail(normalizeEmail(email), {
      redirectTo,
    });
    setPending(false);

    if (error !== null && !isPrivateRecoveryError(error.code)) {
      setFeedback({ message: getAuthErrorMessage("reset", error.code), tone: "error" });
      return;
    }

    setFeedback({
      message:
        "Si existe una cuenta para ese correo, recibirás un enlace para crear una nueva contraseña.",
      tone: "success",
    });
  }

  return (
    <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
      <label
        className="grid gap-2 text-sm font-semibold text-ink"
        htmlFor="recovery-email"
      >
        Correo electrónico
        <input
          autoCapitalize="none"
          autoComplete="email"
          className="rounded-2xl border border-line bg-white px-4 py-3 font-normal outline-none transition focus:border-brand"
          disabled={pending}
          id="recovery-email"
          inputMode="email"
          maxLength={254}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="tu@email.com"
          required
          spellCheck={false}
          type="email"
          value={email}
        />
      </label>
      <button
        className="rounded-2xl bg-brand px-5 py-3 font-semibold text-white disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Enviando…" : "Enviar enlace de recuperación"}
      </button>
      {feedback === null ? null : (
        <p
          aria-live="polite"
          className={`rounded-2xl p-4 text-sm leading-6 ${
            feedback.tone === "error"
              ? "border border-danger/20 bg-red-50 text-ink"
              : "bg-brand-soft text-ink"
          }`}
          role={feedback.tone === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}
    </form>
  );
}
