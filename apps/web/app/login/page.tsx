import Link from "next/link";

import { isSupabaseConfigured } from "@/lib/supabase/config";

import { LoginForm } from "./login-form";

export default function LoginPage() {
  const configured = isSupabaseConfigured();

  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-4 py-12">
      <section className="w-full max-w-md rounded-[28px] border border-line bg-white p-7 shadow-sm sm:p-9">
        <Link className="text-lg font-bold text-ink" href="/">
          MyThings<span className="text-brand">.</span>
        </Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.12em] text-brand">
          Acceso privado
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
          Entra en tu espacio
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Te enviaremos un enlace de un solo uso. No necesitas recordar otra contraseña.
        </p>
        {!configured && (
          <p className="mt-5 rounded-2xl border border-warning bg-[#fff8e8] p-4 text-sm leading-6 text-ink">
            El acceso real se activará al conectar el proyecto de Supabase. El modo
            demostración sigue disponible.
          </p>
        )}
        <LoginForm />
        <Link
          className="mt-6 block text-center text-sm font-semibold text-brand"
          href="/app"
        >
          Continuar con la demostración
        </Link>
      </section>
    </main>
  );
}
