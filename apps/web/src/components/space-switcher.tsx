"use client";

import { useRouter } from "next/navigation";
import { Building2, ChevronsUpDown } from "lucide-react";
import { useId } from "react";

export function SpaceSwitcher({
  compact = false,
  mode,
  variant = "default",
}: {
  readonly compact?: boolean;
  readonly mode: "personal" | "business";
  readonly variant?: "default" | "business";
}) {
  const router = useRouter();
  const controlId = useId();

  const select = (
    <>
      <label className="sr-only" htmlFor={controlId}>
        Cambiar de espacio
      </label>
      <select
        id={controlId}
        aria-label="Cambiar de espacio"
        value={mode}
        onChange={(event) =>
          router.push(event.target.value === "business" ? "/business" : "/app")
        }
        className={
          variant === "business"
            ? "absolute inset-0 size-full cursor-pointer opacity-0"
            : "ml-2 min-h-10 max-w-44 rounded-control border border-line bg-white px-3 text-sm font-semibold text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
        }
      >
        <option value="personal">Espacio de Alex</option>
        <option value="business">Norte Studio</option>
      </select>
    </>
  );

  if (variant === "business") {
    return (
      <div
        className={`relative flex w-full items-center gap-3 rounded-collection border border-line bg-white shadow-[var(--shadow-surface)] transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15 ${
          compact ? "min-h-12 px-3" : "min-h-16 px-3.5"
        }`}
      >
        <span
          aria-hidden
          className={`grid shrink-0 place-items-center rounded-control bg-brand-soft text-brand ${compact ? "size-8" : "size-10"}`}
        >
          <Building2 className={compact ? "size-4" : "size-5"} />
        </span>
        <span aria-hidden className="min-w-0 flex-1">
          {compact ? null : (
            <span className="block text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
              Espacio activo
            </span>
          )}
          <span className="block truncate text-sm font-bold text-ink">Norte Studio</span>
        </span>
        <ChevronsUpDown aria-hidden className="size-4 shrink-0 text-muted" />
        {select}
      </div>
    );
  }

  return select;
}
