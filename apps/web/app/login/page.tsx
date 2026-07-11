import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Acceder",
};

interface LoginPageProps {
  readonly searchParams: Promise<{
    error?: string | string[] | undefined;
    password?: string | string[] | undefined;
  }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const configured = isSupabaseConfigured();
  const supabase = await createSupabaseServerClient();
  if (supabase !== null) {
    const { data } = await supabase.auth.getClaims();
    if (typeof data?.claims?.sub === "string") redirect("/app");
  }

  const params = await searchParams;
  const error = typeof params.error === "string" ? params.error : null;
  const password = typeof params.password === "string" ? params.password : null;
  const initialFeedback =
    password === "updated"
      ? {
          message: "Contraseña actualizada. Ya puedes iniciar sesión con ella.",
          tone: "success" as const,
        }
      : error === "recovery"
        ? {
            message:
              "El enlace de recuperación no es válido o ha caducado. Solicita uno nuevo.",
            tone: "error" as const,
          }
        : error === "callback"
          ? {
              message:
                "No hemos podido validar el enlace. Solicita uno nuevo e inténtalo otra vez.",
              tone: "error" as const,
            }
          : undefined;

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
          Tu espacio, protegido
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Inicia sesión con tu correo y contraseña o crea una cuenta nueva.
        </p>
        {!configured && (
          <p className="mt-5 rounded-2xl border border-warning bg-[#fff8e8] p-4 text-sm leading-6 text-ink">
            El acceso real se activará al conectar el proyecto de Supabase. El modo
            demostración sigue disponible.
          </p>
        )}
        <LoginForm initialFeedback={initialFeedback} />
        {!configured && (
          <Link
            className="mt-6 block text-center text-sm font-semibold text-brand"
            href="/app"
          >
            Continuar con la demostración
          </Link>
        )}
      </section>
    </main>
  );
}
