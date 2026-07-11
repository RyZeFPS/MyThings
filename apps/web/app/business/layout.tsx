import Link from "next/link";
import { Boxes, Building2, ChevronLeft, ClipboardCheck } from "lucide-react";

import { DemoBadge } from "@mythings/ui-web";

import { SpaceSwitcher } from "@/components/space-switcher";

export default function BusinessLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-[#F4F6F8] text-ink lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-line bg-white p-4 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:p-6">
        <div className="flex items-center justify-between gap-4 lg:block">
          <Link href="/business" className="text-xl font-bold tracking-[-0.04em]">
            MyThings<span className="text-brand">.</span>
          </Link>
          <DemoBadge />
        </div>
        <div className="mt-5 rounded-control border border-line p-2 lg:mt-8">
          <SpaceSwitcher mode="business" />
        </div>
        <nav
          aria-label="Navegación de empresa"
          className="mt-4 flex gap-2 overflow-x-auto lg:mt-8 lg:grid"
        >
          <Link
            href="/business"
            className="flex min-h-11 items-center gap-3 rounded-control bg-brand-soft px-3 text-sm font-bold text-brand"
          >
            <Boxes aria-hidden className="size-5" /> Inventario
          </Link>
          <span className="flex min-h-11 items-center gap-3 rounded-control px-3 text-sm font-semibold text-muted">
            <ClipboardCheck aria-hidden className="size-5" /> Operación en Hito 7
          </span>
        </nav>
        <Link
          href="/app"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink lg:mt-10"
        >
          <ChevronLeft aria-hidden className="size-4" /> Volver al modo personal
        </Link>
      </aside>
      <div className="min-w-0">
        <header className="flex min-h-20 items-center justify-between border-b border-line bg-white px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-control bg-brand text-white">
              <Building2 aria-hidden className="size-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Espacio empresa
              </p>
              <p className="font-bold">Norte Studio</p>
            </div>
          </div>
          <div className="hidden text-right sm:block">
            <p className="text-sm font-bold">Alex García</p>
            <p className="text-xs font-medium text-muted">Owner</p>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
