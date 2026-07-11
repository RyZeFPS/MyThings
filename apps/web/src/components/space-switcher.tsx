"use client";

import { useRouter } from "next/navigation";
import { Building2, ChevronsUpDown } from "lucide-react";
import { useId, useState, useTransition } from "react";

import { changeActiveSpace } from "../../app/actions/account";

interface SwitcherSpace {
  readonly id: string;
  readonly kind: string;
  readonly name: string;
}

const CREATE_BUSINESS_SPACE_VALUE = "__create_business_space__";

export function SpaceSwitcher({
  compact = false,
  activeSpaceId,
  mode,
  spaces,
  variant = "default",
}: {
  readonly activeSpaceId?: string | null | undefined;
  readonly compact?: boolean;
  readonly mode: "personal" | "business";
  readonly spaces?: readonly SwitcherSpace[] | undefined;
  readonly variant?: "default" | "business";
}) {
  const router = useRouter();
  const controlId = useId();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const usesRealSpaces = spaces !== undefined;
  const activeSpace = spaces?.find((space) => space.id === activeSpaceId) ?? spaces?.[0];

  function handleChange(value: string) {
    if (value === CREATE_BUSINESS_SPACE_VALUE) {
      router.push("/app/spaces/new");
      return;
    }

    if (!usesRealSpaces) {
      router.push(value === "business" ? "/business" : "/app");
      return;
    }

    setError(null);
    startTransition(async () => {
      try {
        const destination = await changeActiveSpace(value);
        router.push(destination);
        router.refresh();
      } catch {
        setError("No se pudo cambiar de espacio.");
      }
    });
  }

  const select = (
    <>
      <label className="sr-only" htmlFor={controlId}>
        Cambiar de espacio
      </label>
      <select
        id={controlId}
        aria-label="Cambiar de espacio"
        disabled={pending}
        value={usesRealSpaces ? activeSpace?.id : mode}
        onChange={(event) => handleChange(event.target.value)}
        className={
          variant === "business"
            ? "absolute inset-0 size-full cursor-pointer opacity-0"
            : "ml-2 min-h-10 max-w-44 rounded-control border border-line bg-white px-3 text-sm font-semibold text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
        }
      >
        {usesRealSpaces ? (
          <>
            {spaces.map((space) => (
              <option key={space.id} value={space.id}>
                {space.name}
              </option>
            ))}
            <option disabled>────────────</option>
            <option value={CREATE_BUSINESS_SPACE_VALUE}>+ Crear empresa</option>
          </>
        ) : (
          <>
            <option value="personal">Espacio de Alex</option>
            <option value="business">Norte Studio</option>
          </>
        )}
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
          <span className="block truncate text-sm font-bold text-ink">
            {activeSpace?.name ?? "Norte Studio"}
          </span>
        </span>
        <ChevronsUpDown aria-hidden className="size-4 shrink-0 text-muted" />
        {select}
        {error === null ? null : <span className="sr-only">{error}</span>}
      </div>
    );
  }

  return select;
}
