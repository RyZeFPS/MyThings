"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/app", label: "Inicio" },
  { href: "/app/things", label: "Mis cosas" },
  { href: "/app/shared", label: "Compartido" },
  { href: "/app/discover", label: "Descubrir" },
] as const;

export function isCurrentPath(
  pathname: string,
  href: (typeof navigation)[number]["href"],
) {
  if (href === "/app") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PersonalNavigation({
  canCreateBusiness,
  variant,
}: {
  readonly canCreateBusiness: boolean;
  readonly variant: "desktop" | "mobile";
}) {
  const pathname = usePathname();

  if (variant === "desktop") {
    return (
      <nav
        aria-label="Navegación principal"
        className="hidden items-center gap-1 xl:flex"
      >
        {navigation.map((item) => {
          const current = isCurrentPath(pathname, item.href);

          return (
            <Link
              key={item.href}
              aria-current={current ? "page" : undefined}
              href={item.href}
              className={`relative inline-flex min-h-10 items-center rounded-control px-3 text-sm font-semibold outline-none transition-[color,background-color,transform] duration-200 ease-out after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-center after:rounded-full after:bg-brand after:transition-transform after:duration-200 hover:bg-canvas hover:text-ink active:translate-y-px focus-visible:ring-2 focus-visible:ring-brand/30 ${
                current
                  ? "bg-brand-soft text-brand after:scale-x-100"
                  : "text-muted after:scale-x-0"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Navegación principal móvil"
      className="flex gap-1 overflow-x-auto border-t border-line/70 px-4 py-2 overscroll-x-contain [scrollbar-width:none] xl:hidden [&::-webkit-scrollbar]:hidden"
    >
      {navigation.map((item) => {
        const current = isCurrentPath(pathname, item.href);

        return (
          <Link
            key={item.href}
            aria-current={current ? "page" : undefined}
            href={item.href}
            className={`shrink-0 rounded-full px-3.5 py-2 text-sm font-semibold outline-none transition-[color,background-color,transform] duration-200 ease-out active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/30 ${
              current
                ? "bg-brand-soft text-brand"
                : "text-muted hover:bg-canvas hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
      {canCreateBusiness ? (
        <Link
          className="shrink-0 rounded-full px-3.5 py-2 text-sm font-semibold text-brand outline-none transition-[color,background-color,transform] duration-200 ease-out hover:bg-brand-soft active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/30"
          href="/app/spaces/new"
        >
          Crear empresa
        </Link>
      ) : null}
    </nav>
  );
}
