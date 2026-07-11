import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Building2, Check } from "lucide-react";

import { CreateBusinessSpaceForm } from "@/features/spaces/create-business-space-form";

export const metadata: Metadata = { title: "Crear espacio empresarial" };

export default function NewBusinessSpacePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <Link
        className="inline-flex min-h-10 items-center gap-2 rounded-control text-sm font-semibold text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
        href="/app"
      >
        <ArrowLeft aria-hidden className="size-4" /> Volver al espacio personal
      </Link>

      <div className="mt-5 grid overflow-hidden rounded-card border border-line bg-white shadow-[var(--shadow-surface)] lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
        <section className="p-6 sm:p-9 lg:p-12" aria-labelledby="new-space-heading">
          <span className="grid size-12 place-items-center rounded-collection bg-brand-soft text-brand">
            <Building2 aria-hidden className="size-6" />
          </span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.1em] text-brand">
            Nuevo espacio
          </p>
          <h1
            className="mt-2 text-3xl font-bold tracking-[-0.045em] sm:text-4xl"
            id="new-space-heading"
          >
            Crea el espacio de tu empresa
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">
            Mantén el inventario profesional separado de tus objetos personales y cambia
            entre ambos contextos cuando lo necesites.
          </p>

          <CreateBusinessSpaceForm />
        </section>

        <aside className="border-t border-line bg-[#F8FAFF] p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-10">
          <p className="text-sm font-bold text-ink">Qué ocurrirá al crearlo</p>
          <ul className="mt-5 grid gap-5 text-sm leading-6 text-muted">
            {[
              "Serás propietario del nuevo espacio.",
              "Se convertirá en tu espacio activo.",
              "Tus objetos personales seguirán separados.",
              "Entrarás directamente en el panel de empresa.",
            ].map((benefit) => (
              <li className="flex gap-3" key={benefit}>
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success/10 text-success">
                  <Check aria-hidden className="size-3" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
          <p className="mt-8 rounded-control border border-line bg-white px-4 py-3 text-xs leading-5 text-muted">
            La creación y la pertenencia se guardan de forma atómica en Supabase. Si algo
            falla, no quedará un espacio incompleto.
          </p>
        </aside>
      </div>
    </main>
  );
}
