import Link from "next/link";
import { Boxes, ChevronLeft, Clock3, Plus, ShieldCheck } from "lucide-react";

import { DemoBadge } from "@mythings/ui-web";

import { SpaceSwitcher } from "@/components/space-switcher";
import { getCurrentAccountContext } from "@/lib/supabase/account";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { redirect } from "next/navigation";
import { signOut } from "../actions/account";

export default async function BusinessLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const account = await getCurrentAccountContext();
  if (isSupabaseConfigured() && account === null) redirect("/login");

  return (
    <div className="min-h-screen bg-canvas text-ink lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto border-r border-line bg-[#F9FAFB] px-4 py-5 lg:flex">
        <div className="flex items-center justify-between gap-3 px-1">
          <Link
            href="/business"
            className="text-xl font-bold tracking-[-0.045em] focus-visible:outline-2 focus-visible:outline-brand"
          >
            MyThings<span className="text-brand">.</span>
          </Link>
          <span className="rounded-full border border-brand/15 bg-brand-soft px-2 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-brand">
            Empresa
          </span>
        </div>

        <div className="mt-7">
          <SpaceSwitcher
            activeSpaceId={account?.activeSpaceId}
            mode="business"
            spaces={account?.spaces}
            variant="business"
          />
          {account === null ? null : (
            <Link
              className="mt-2 flex min-h-10 items-center justify-center gap-2 rounded-control border border-line bg-white px-3 text-xs font-bold text-muted transition hover:border-brand/30 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
              href="/app/spaces/new"
            >
              <Plus aria-hidden className="size-4" /> Crear otro espacio
            </Link>
          )}
        </div>

        <div className="mt-8">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            Gestión
          </p>
          <nav aria-label="Navegación de empresa" className="mt-2 grid gap-1.5">
            <Link
              href="/business"
              aria-current="page"
              className="relative flex min-h-11 items-center gap-3 rounded-control bg-brand-soft px-3 text-sm font-bold text-brand outline-none before:absolute before:-left-4 before:h-6 before:w-1 before:rounded-r-full before:bg-brand focus-visible:ring-2 focus-visible:ring-brand/30"
            >
              <span className="grid size-8 place-items-center rounded-lg bg-white text-brand shadow-sm">
                <Boxes aria-hidden className="size-[18px]" />
              </span>
              Inventario
            </Link>
          </nav>
        </div>

        <div className="mt-5 rounded-collection border border-dashed border-line bg-white/70 p-3">
          <div className="flex items-start gap-2.5">
            <Clock3 aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" />
            <div>
              <p className="text-xs font-bold text-ink">Operaciones avanzadas</p>
              <p className="mt-1 text-[11px] leading-4 text-muted">
                Asignaciones y check-in estarán disponibles próximamente.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-8">
          <div className="flex items-center gap-3 border-t border-line px-1 pt-5">
            <div className="grid size-9 place-items-center rounded-full bg-ink text-xs font-bold text-white">
              {account?.initials ?? "AG"}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">
                {account?.displayName ?? "Alex García"}
              </p>
              <p className="text-xs font-medium capitalize text-muted">
                {account?.spaces.find((space) => space.id === account.activeSpaceId)
                  ?.role ?? "Owner"}
              </p>
            </div>
          </div>
          <Link
            href="/app"
            className="mt-4 flex min-h-11 items-center gap-2 rounded-control px-3 text-sm font-semibold text-muted transition hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            <ChevronLeft aria-hidden className="size-4" /> Espacio personal
          </Link>
          <div className="mt-3 flex items-center justify-between gap-2 px-1">
            <DemoBadge />
            {account === null ? null : (
              <form action={signOut}>
                <button
                  className="text-xs font-bold text-muted hover:text-ink"
                  type="submit"
                >
                  Cerrar sesión
                </button>
              </form>
            )}
            <ShieldCheck aria-label="Entorno privado" className="size-4 text-success" />
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 flex min-h-16 items-center gap-3 border-b border-line bg-canvas/95 px-4 backdrop-blur-xl lg:hidden">
          <Link
            href="/business"
            className="shrink-0 text-lg font-bold tracking-[-0.04em] focus-visible:outline-2 focus-visible:outline-brand"
          >
            MyThings<span className="text-brand">.</span>
          </Link>
          <div className="ml-auto w-48 max-w-[58vw]">
            <SpaceSwitcher
              activeSpaceId={account?.activeSpaceId}
              compact
              mode="business"
              spaces={account?.spaces}
              variant="business"
            />
          </div>
        </header>
        <header className="hidden min-h-16 items-center justify-between border-b border-line bg-white px-8 lg:flex">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.09em] text-muted">
              Vista operativa
            </p>
            <p className="text-sm font-bold text-ink">Inventario de activos</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-success/10 px-3 py-1.5 text-xs font-bold text-success">
            <ShieldCheck aria-hidden className="size-4" /> Solo lectura
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
