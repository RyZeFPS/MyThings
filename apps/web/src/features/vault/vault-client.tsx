"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { demoItems } from "@mythings/demo-data";
import {
  filterItems,
  formatMoney,
  ITEM_CATEGORIES,
  type ItemCategory,
  type ItemStatus,
} from "@mythings/domain";
import {
  Button,
  DemoBadge,
  EmptyState,
  ObjectCover,
  StatusBadge,
} from "@mythings/ui-web";

import { useLocalItems } from "@/data/local-items";

const statuses: readonly { readonly value: ItemStatus; readonly label: string }[] = [
  { value: "owned", label: "En mi bóveda" },
  { value: "loaned", label: "Prestados" },
  { value: "maintenance", label: "En mantenimiento" },
];
const SEARCH_URL_DEBOUNCE_MS = 250;

function isCategory(value: string | null): value is ItemCategory {
  return ITEM_CATEGORIES.some((category) => category === value);
}

function isStatus(value: string | null): value is ItemStatus {
  return statuses.some((status) => status.value === value);
}

export function VaultClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { localItems } = useLocalItems();
  const queryParam = searchParams.get("q") ?? "";
  const serializedSearchParams = searchParams.toString();
  const [queryDraft, setQueryDraft] = useState(() => ({
    source: queryParam,
    value: queryParam,
  }));
  const searchUrlTimeout = useRef<number | null>(null);
  const query = queryDraft.source === queryParam ? queryDraft.value : queryParam;
  const categoryParam = searchParams.get("category");
  const statusParam = searchParams.get("status");
  const category: ItemCategory | "all" = isCategory(categoryParam)
    ? categoryParam
    : "all";
  const status: ItemStatus | "all" = isStatus(statusParam) ? statusParam : "all";

  const items = useMemo(
    () => filterItems([...localItems, ...demoItems], { query, category, status }),
    [category, localItems, query, status],
  );

  const updateFilter = useCallback(
    (key: "q" | "category" | "status", value: string) => {
      if (key !== "q" && searchUrlTimeout.current !== null) {
        window.clearTimeout(searchUrlTimeout.current);
        searchUrlTimeout.current = null;
      }

      const next = new URLSearchParams(serializedSearchParams);

      if (key !== "q") {
        if (query.length === 0) next.delete("q");
        else next.set("q", query);
      }

      if (value.length === 0 || value === "all") next.delete(key);
      else next.set(key, value);

      const suffix = next.toString();
      if (suffix === serializedSearchParams) return;

      router.replace(suffix.length > 0 ? `/app/things?${suffix}` : "/app/things", {
        scroll: false,
      });
    },
    [query, router, serializedSearchParams],
  );

  useEffect(() => {
    if (searchUrlTimeout.current !== null) {
      window.clearTimeout(searchUrlTimeout.current);
      searchUrlTimeout.current = null;
    }

    if (query === queryParam) return;

    searchUrlTimeout.current = window.setTimeout(() => {
      searchUrlTimeout.current = null;
      updateFilter("q", query);
    }, SEARCH_URL_DEBOUNCE_MS);

    return () => {
      if (searchUrlTimeout.current !== null) {
        window.clearTimeout(searchUrlTimeout.current);
        searchUrlTimeout.current = null;
      }
    };
  }, [query, queryParam, updateFilter]);

  function updateQuery(value: string) {
    setQueryDraft({ source: queryParam, value });
  }

  function clearFilters() {
    if (searchUrlTimeout.current !== null) {
      window.clearTimeout(searchUrlTimeout.current);
      searchUrlTimeout.current = null;
    }
    updateQuery("");
    router.replace("/app/things", { scroll: false });
  }

  return (
    <main className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <DemoBadge />
            <span className="text-xs font-semibold text-muted">Privada por defecto</span>
          </div>
          <h1 className="text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
            Tu bóveda
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            Encuentra cada objeto por su nombre, marca o categoría. Nada de esta vista es
            público.
          </p>
        </div>
        <Link
          href="/app/things/new"
          className="inline-flex min-h-11 items-center rounded-control bg-brand px-4 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Añadir manualmente
        </Link>
      </div>

      <div className="mt-9 flex flex-col gap-3 rounded-card border border-line bg-white p-3 md:flex-row md:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Buscar en la bóveda</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Buscar por nombre, marca o modelo"
            className="min-h-12 w-full rounded-control border border-transparent bg-canvas pl-11 pr-4 text-base outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
          />
        </label>
        <div className="flex items-center gap-2">
          <SlidersHorizontal aria-hidden className="hidden size-4 text-muted sm:block" />
          <select
            aria-label="Filtrar por categoría"
            value={category}
            onChange={(event) => updateFilter("category", event.target.value)}
            className="min-h-12 min-w-36 flex-1 rounded-control border border-line bg-white px-3 text-sm font-semibold outline-none focus:border-brand md:flex-none"
          >
            <option value="all">Todas</option>
            {ITEM_CATEGORIES.map((itemCategory) => (
              <option key={itemCategory} value={itemCategory}>
                {itemCategory}
              </option>
            ))}
          </select>
          <select
            aria-label="Filtrar por estado"
            value={status}
            onChange={(event) => updateFilter("status", event.target.value)}
            className="min-h-12 min-w-36 flex-1 rounded-control border border-line bg-white px-3 text-sm font-semibold outline-none focus:border-brand md:flex-none"
          >
            <option value="all">Cualquier estado</option>
            {statuses.map((itemStatus) => (
              <option key={itemStatus.value} value={itemStatus.value}>
                {itemStatus.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm font-semibold text-muted">
          {items.length} {items.length === 1 ? "objeto" : "objetos"}
        </p>
        {query || category !== "all" || status !== "all" ? (
          <button
            onClick={clearFilters}
            className="text-sm font-semibold text-brand hover:underline"
          >
            Limpiar filtros
          </button>
        ) : null}
      </div>

      {items.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No hay coincidencias"
            description="Prueba con una palabra más amplia o vuelve a mostrar todas las categorías."
            action={
              <Button onClick={clearFilters} variant="secondary">
                Mostrar toda la bóveda
              </Button>
            }
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/app/things/${item.id}`}
              className="group rounded-card border border-transparent bg-white p-3 transition hover:-translate-y-0.5 hover:border-line hover:shadow-[var(--shadow-surface)] focus-visible:outline-2 focus-visible:outline-brand"
            >
              <ObjectCover category={item.category} name={item.name} />
              <div className="px-1 pb-1 pt-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-ink group-hover:text-brand">
                      {item.name}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-muted">
                      {[item.brand, item.model].filter(Boolean).join(" · ") ||
                        item.category}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-bold tabular-nums text-ink">
                    {formatMoney(item.currentValueMinor, item.currency)}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
                  <StatusBadge status={item.status} />
                  <span className="text-xs font-semibold text-muted">
                    {item.category}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
