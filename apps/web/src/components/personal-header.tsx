import Link from "next/link";
import { LogOut, Plus, Search } from "lucide-react";

import { DemoBadge } from "@mythings/ui-web";

import { PersonalNavigation } from "./personal-navigation";
import { SpaceSwitcher } from "./space-switcher";
import { signOut } from "../../app/actions/account";
import type { AccountContext } from "@/lib/supabase/account";

export function PersonalHeader({ account }: { readonly account: AccountContext | null }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white shadow-[0_1px_8px_rgb(16_24_40_/_0.04)]">
      <div className="mx-auto flex min-h-[4.5rem] max-w-[1440px] items-center gap-3 px-4 sm:px-6 lg:px-10">
        <Link
          href="/app"
          className="group shrink-0 rounded-control py-2 text-xl font-bold tracking-[-0.04em] text-ink outline-none transition-colors duration-200 hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30"
        >
          MyThings
          <span className="inline-block text-brand transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-110">
            .
          </span>
          <span className="sr-only"> nombre provisional</span>
        </Link>

        <PersonalNavigation canCreateBusiness={account !== null} variant="desktop" />

        <div className="ml-auto flex min-w-0 items-center gap-2 lg:gap-3">
          <form
            action="/app/things"
            role="search"
            className="group relative hidden w-[clamp(12rem,16vw,16rem)] 2xl:block"
          >
            <Search
              aria-hidden
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted transition-[color,transform] duration-200 group-focus-within:scale-105 group-focus-within:text-brand"
            />
            <input
              type="search"
              name="q"
              aria-label="Buscar entre tus cosas"
              placeholder="Buscar entre tus cosas"
              className="min-h-11 w-full rounded-control border border-line bg-canvas/60 pl-9 pr-3 text-sm text-ink outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-muted/75 hover:border-brand/25 hover:bg-white focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
            />
          </form>

          <span className="hidden shrink-0 xl:inline-flex">
            <DemoBadge />
          </span>

          <div className="hidden min-w-0 lg:block">
            <SpaceSwitcher
              activeSpaceId={account?.activeSpaceId}
              mode="personal"
              spaces={account?.spaces}
            />
          </div>

          <Link
            href="/app/things/new"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control bg-brand px-3.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgb(21_94_239_/_0.18)] outline-none transition-[background-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_7px_18px_rgb(21_94_239_/_0.24)] active:translate-y-0 active:shadow-sm focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:px-4"
          >
            <Plus
              aria-hidden
              className="size-4 transition-transform duration-200 ease-out group-hover:scale-110"
            />
            <span className="hidden sm:inline">Añadir objeto</span>
            <span className="sm:hidden">Añadir</span>
          </Link>

          <div
            aria-label={
              account === null ? "Perfil de Alex" : `Perfil de ${account.displayName}`
            }
            role="img"
            className="hidden size-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-white shadow-sm ring-2 ring-white sm:grid"
          >
            {account?.initials ?? "AG"}
          </div>
          {account === null ? null : (
            <form action={signOut}>
              <button
                aria-label="Cerrar sesión"
                className="grid size-10 place-items-center rounded-full text-muted outline-none transition-[color,background-color,transform] duration-200 ease-out hover:bg-canvas hover:text-ink active:scale-95 focus-visible:ring-2 focus-visible:ring-brand/30"
                title="Cerrar sesión"
                type="submit"
              >
                <LogOut aria-hidden className="size-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      <PersonalNavigation canCreateBusiness={account !== null} variant="mobile" />
    </header>
  );
}
