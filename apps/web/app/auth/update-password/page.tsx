import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";

import { UpdatePasswordForm } from "./update-password-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nueva contraseña",
};

export default async function UpdatePasswordPage() {
  const supabase = await createSupabaseServerClient();
  if (supabase === null) redirect("/login?error=recovery");

  const { data } = await supabase.auth.getClaims();
  if (typeof data?.claims?.sub !== "string") redirect("/login?error=recovery");

  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-4 py-12">
      <section className="w-full max-w-md rounded-[28px] border border-line bg-white p-7 shadow-sm sm:p-9">
        <Link className="text-lg font-bold text-ink" href="/">
          MyThings<span className="text-brand">.</span>
        </Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.12em] text-brand">
          Enlace verificado
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
          Elige tu nueva contraseña
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Cuando la guardes cerraremos las demás sesiones. Después podrás acceder con tu
          correo y la contraseña nueva.
        </p>
        <UpdatePasswordForm />
      </section>
    </main>
  );
}
