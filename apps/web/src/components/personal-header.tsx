import Link from "next/link";
import { Building2, LogOut, Plus, Search } from "lucide-react";

import { DemoBadge } from "@mythings/ui-web";

import { SpaceSwitcher } from "./space-switcher";
import { signOut } from "../../app/actions/account";
import type { AccountContext } from "@/lib/supabase/account";

const navigation = [
  { href: "/app", label: "Inicio" },
  { href: "/app/things", label: "Mis cosas" },
  { href: "/app/shared", label: "Compartido" },
  { href: "/app/discover", label: "Descubrir" },
] as const;

export function PersonalHeader({ account }: { readonly account: AccountContext | null }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center gap-5 px-4 sm:px-6 lg:px-10">
        <Link
          href="/app"
          className="shrink-0 text-xl font-bold tracking-[-0.04em] text-ink"
        >
          MyThings<span className="text-brand">.</span>
          <span className="sr-only"> nombre provisional</span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-control px-3 py-2 text-sm font-semibold text-muted transition hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <form
          action="/app/things"
          role="search"
          className="relative ml-auto hidden 2xl:block"
        >
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            name="q"
            aria-label="Buscar entre tus cosas"
            placeholder="Buscar entre tus cosas"
            className="min-h-10 w-64 rounded-control border border-line bg-white pl-9 pr-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
          />
        </form>

        <div className="hidden items-center gap-2 md:flex">
          <DemoBadge />
          <SpaceSwitcher
            activeSpaceId={account?.activeSpaceId}
            mode="personal"
            spaces={account?.spaces}
          />
          {account === null ? null : (
            <Link
              className="grid size-10 place-items-center rounded-control text-muted transition hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
              href="/app/spaces/new"
              title="Crear espacio empresarial"
            >
              <Building2 aria-hidden className="size-4" />
              <span className="sr-only">Crear espacio empresarial</span>
            </Link>
          )}
        </div>

        <Link
          href="/app/things/new"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control bg-brand px-4 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Plus aria-hidden className="size-4" />
          <span className="hidden sm:inline">Añadir objeto</span>
          <span className="sm:hidden">Añadir</span>
        </Link>

        <div
          aria-label={
            account === null ? "Perfil de Alex" : `Perfil de ${account.displayName}`
          }
          className="hidden size-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-white sm:grid"
        >
          {account?.initials ?? "AG"}
        </div>
        {account === null ? null : (
          <form action={signOut}>
            <button
              aria-label="Cerrar sesión"
              className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-white hover:text-ink"
              title="Cerrar sesión"
              type="submit"
            >
              <LogOut aria-hidden className="size-4" />
            </button>
          </form>
        )}
      </div>

      <nav
        aria-label="Navegación principal móvil"
        className="flex gap-1 overflow-x-auto border-t border-line/70 px-4 py-2 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 rounded-control px-3 py-2 text-sm font-semibold text-muted hover:bg-white hover:text-ink"
          >
            {item.label}
          </Link>
        ))}
        {account === null ? null : (
          <Link
            className="shrink-0 rounded-control px-3 py-2 text-sm font-semibold text-brand hover:bg-white"
            href="/app/spaces/new"
          >
            Crear empresa
          </Link>
        )}
      </nav>
    </header>
  );
}
