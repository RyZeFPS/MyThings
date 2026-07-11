"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import {
  getAuthErrorMessage,
  validatePassword,
  validatePasswordConfirmation,
} from "@/features/auth/auth-validation";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export function UpdatePasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError =
      validatePassword(password) ?? validatePasswordConfirmation(password, confirmation);
    if (validationError !== null) {
      setMessage(validationError);
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (supabase === null) {
      setMessage("La recuperación todavía no está configurada.");
      return;
    }

    setPending(true);
    setMessage(null);
    const { error } = await supabase.auth.updateUser({ password });
    if (error !== null) {
      setPending(false);
      setMessage(getAuthErrorMessage("update", error.code));
      return;
    }

    await supabase.auth.signOut({ scope: "global" });
    router.replace("/login?password=updated");
    router.refresh();
  }

  return (
    <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Nueva contraseña
        <input
          aria-describedby="new-password-help"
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
        <span className="font-normal text-muted" id="new-password-help">
          Mínimo 8 caracteres. Te recomendamos usar una frase larga y única.
        </span>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Repite la nueva contraseña
        <input
          autoComplete="new-password"
          className="rounded-2xl border border-line bg-white px-4 py-3 font-normal outline-none transition focus:border-brand"
          disabled={pending}
          maxLength={128}
          minLength={8}
          onChange={(event) => setConfirmation(event.target.value)}
          required
          type="password"
          value={confirmation}
        />
      </label>
      <button
        className="rounded-2xl bg-brand px-5 py-3 font-semibold text-white disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Guardando…" : "Guardar nueva contraseña"}
      </button>
      {message === null ? null : (
        <p
          aria-live="polite"
          className="rounded-2xl border border-danger/20 bg-red-50 p-4 text-sm leading-6 text-ink"
          role="alert"
        >
          {message}
        </p>
      )}
    </form>
  );
}
