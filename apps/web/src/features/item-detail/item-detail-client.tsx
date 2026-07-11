"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  HandHeart,
  Info,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";

import {
  formatMoney,
  getItemById,
  type Item,
  type ItemCondition,
} from "@mythings/domain";
import {
  Card,
  DemoBadge,
  EmptyState,
  ObjectCover,
  PrivacyIndicator,
  Skeleton,
  StatusBadge,
  ValueDisplay,
} from "@mythings/ui-web";

import { useLocalItems } from "@/data/local-items";

const conditionLabels: Record<ItemCondition, string> = {
  new: "Nuevo",
  excellent: "Excelente",
  good: "Bueno",
  fair: "Aceptable",
  needs_repair: "Necesita reparación",
};

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function ItemDetailClient({
  itemId,
  demoItem,
}: {
  readonly itemId: string;
  readonly demoItem?: Item;
}) {
  const { localItems, loading } = useLocalItems();
  const item = demoItem ?? getItemById(localItems, itemId);

  if (loading && !demoItem) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Skeleton className="h-[32rem] w-full" />
      </main>
    );
  }

  if (!item) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <EmptyState
          title="No encontramos este objeto"
          description="Puede que se haya eliminado del almacenamiento local o que el enlace esté incompleto."
          action={
            <Link className="font-semibold text-brand hover:underline" href="/app/things">
              Volver a la bóveda
            </Link>
          }
        />
      </main>
    );
  }

  const modelLine = [item.brand, item.model].filter(Boolean).join(" · ");

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/app/things"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink"
        >
          <ArrowLeft aria-hidden className="size-4" /> Volver a la bóveda
        </Link>
        <DemoBadge />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <ObjectCover category={item.category} name={item.name} className="min-h-80" />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <PrivacyIndicator />
            <StatusBadge status={item.status} />
          </div>
          <p className="mt-6 text-sm font-semibold text-brand">{item.category}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
            {item.name}
          </h1>
          {modelLine ? (
            <p className="mt-3 text-base font-medium text-muted">{modelLine}</p>
          ) : null}

          <ValueDisplay
            className="mt-8 border-y border-line py-6"
            value={formatMoney(item.currentValueMinor, item.currency)}
            note={`Fuente: ${item.id.startsWith("local-") ? "manual" : "demostración"} · ${formatDate(item.updatedAt)} · confianza declarada`}
          />

          <div className="mt-6 flex gap-3 rounded-collection bg-brand-soft p-4 text-sm leading-6 text-muted">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
            <p>
              Este valor es orientativo y no constituye una tasación profesional ni
              garantiza un precio de venta.
            </p>
          </div>
        </div>
      </div>

      <section
        className="mt-12 grid gap-4 md:grid-cols-2"
        aria-labelledby="details-heading"
      >
        <h2 id="details-heading" className="sr-only">
          Detalles del objeto
        </h2>
        <Card className="p-6">
          <p className="text-sm font-semibold text-muted">Ficha privada</p>
          <dl className="mt-5 divide-y divide-line">
            {[
              ["Condición", conditionLabels[item.condition]],
              ["Categoría", item.category],
              ["Añadido", formatDate(item.createdAt)],
              ["Ubicación", item.location ?? "No indicada"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <dt className="text-sm font-medium text-muted">{label}</dt>
                <dd className="text-right text-sm font-bold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <div className="grid gap-4">
          {item.loan ? (
            <Card className="flex gap-4 p-6">
              <HandHeart aria-hidden className="size-6 shrink-0 text-warning" />
              <div>
                <p className="font-bold text-ink">Prestado a {item.loan.borrowerName}</p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {item.loan.dueAt
                    ? `Devolución prevista: ${formatDate(item.loan.dueAt)}.`
                    : "Sin fecha de devolución."}{" "}
                  La titularidad no cambia.
                </p>
              </div>
            </Card>
          ) : null}

          {item.warranty ? (
            <Card className="flex gap-4 p-6">
              <ShieldCheck aria-hidden className="size-6 shrink-0 text-success" />
              <div>
                <p className="font-bold text-ink">Garantía activa</p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {item.warranty.provider} · hasta el{" "}
                  {formatDate(item.warranty.expiresAt)}. Los documentos permanecen
                  privados.
                </p>
              </div>
            </Card>
          ) : null}

          {!item.loan && !item.warranty ? (
            <Card className="flex gap-4 p-6">
              <CalendarDays aria-hidden className="size-6 shrink-0 text-brand" />
              <div>
                <p className="font-bold text-ink">Sin tareas pendientes</p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Podrás añadir garantía, mantenimiento y documentos cuando conectemos la
                  bóveda segura.
                </p>
              </div>
            </Card>
          ) : null}
        </div>
      </section>

      <section
        className="mt-8 rounded-card border border-line bg-white p-6"
        aria-labelledby="evidence-heading"
      >
        <div className="flex gap-4">
          <ReceiptText aria-hidden className="size-6 shrink-0 text-brand" />
          <div>
            <h2 id="evidence-heading" className="font-bold text-ink">
              Honestidad sobre la evidencia
            </h2>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">
              Esta ficha identifica un expediente de demostración. Una foto, un nombre o
              un identificador interno no prueban por sí solos propiedad, posesión ni
              procedencia.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
