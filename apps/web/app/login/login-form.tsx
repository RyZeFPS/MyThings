"use client";

import { useState, type FormEvent } from "react";

import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabaseBrowserClient();
    if (supabase === null) {
      setMessage(
        "Supabase todavía no está configurado. Puedes seguir usando la demostración.",
      );
      return;
    }

    setPending(true);
    setMessage(null);
    const redirectTo = `${window.location.origin}/auth/callback?next=/app`;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo },
    });
    setPending(false);
    setMessage(
      error === null
        ? "Revisa tu correo: te hemos enviado un enlace para entrar."
        : `No se pudo enviar el enlace: ${error.message}`,
    );
  }

  return (
    <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Correo electrónico
        <input
          autoComplete="email"
          className="rounded-2xl border border-line bg-white px-4 py-3 font-normal outline-none transition focus:border-brand"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="tu@email.com"
          required
          type="email"
          value={email}
        />
      </label>
      <button
        className="rounded-2xl bg-brand px-5 py-3 font-semibold text-white disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Enviando…" : "Recibir enlace de acceso"}
      </button>
      {message === null ? null : (
        <p aria-live="polite" className="rounded-2xl bg-brand-soft p-4 text-sm text-ink">
          {message}
        </p>
      )}
    </form>
  );
}
