import type { Metadata } from "next";
import Link from "next/link";

import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = {
  title: "Recuperar contraseña",
};

export default function ForgotPasswordPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-4 py-12">
      <section className="w-full max-w-md rounded-[28px] border border-line bg-white p-7 shadow-sm sm:p-9">
        <Link className="text-lg font-bold text-ink" href="/">
          MyThings<span className="text-brand">.</span>
        </Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.12em] text-brand">
          Recuperar acceso
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
          Crea una nueva contraseña
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Te enviaremos un enlace seguro. También sirve para añadir una contraseña a una
          cuenta que hasta ahora usaba enlaces por correo.
        </p>
        <ForgotPasswordForm />
        <Link
          className="mt-6 block text-center text-sm font-semibold text-brand"
          href="/login"
        >
          Volver a iniciar sesión
        </Link>
      </section>
    </main>
  );
}
