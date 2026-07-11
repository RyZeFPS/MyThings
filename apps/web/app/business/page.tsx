import type { Metadata } from "next";
import { AlertTriangle, CircleCheck, MapPin, Users } from "lucide-react";

import { demoBusinessItems } from "@mythings/demo-data";
import {
  BUSINESS_SPACE_ID,
  calculatePortfolioSummary,
  formatMoney,
} from "@mythings/domain";
import { StatusBadge } from "@mythings/ui-web";

export const metadata: Metadata = { title: "Inventario de empresa" };

const people = ["Alex", "Marta", "Diego", "Sin asignar"] as const;

export default async function BusinessPage({
  searchParams,
}: {
  readonly searchParams: Promise<{ readonly created?: string | string[] }>;
}) {
  const { created } = await searchParams;
  const summary = calculatePortfolioSummary(demoBusinessItems, BUSINESS_SPACE_ID);
  const locations = new Set(
    demoBusinessItems.map((item) => item.location).filter(Boolean),
  );
  const maintenanceCount = demoBusinessItems.filter(
    (item) => item.status === "maintenance",
  ).length;

  return (
    <main className="mx-auto max-w-[1480px] p-4 sm:p-8 lg:p-10">
      {created === "1" ? (
        <div
          className="mb-6 flex items-start gap-3 rounded-collection border border-success/20 bg-success/10 px-4 py-3 text-sm text-ink"
          role="status"
        >
          <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-success" />
          <div>
            <p className="font-bold">Espacio creado correctamente</p>
            <p className="mt-0.5 text-xs leading-5 text-muted">
              Ya está activo y puedes volver al espacio personal desde el selector.
            </p>
          </div>
        </div>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand">
            Vista operativa · solo lectura
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-[-0.04em]">Inventario</h1>
          <p className="mt-2 text-sm text-muted">
            Datos de demostración separados del espacio personal.
          </p>
        </div>
        <p className="rounded-full bg-success/10 px-3 py-1.5 text-xs font-bold text-success">
          Sin vencimientos críticos
        </p>
      </div>

      <section
        className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Resumen de inventario"
      >
        {[
          { label: "Activos", value: String(summary.itemCount), icon: Users },
          {
            label: "Valor registrado",
            value: formatMoney(summary.totalValueMinor, summary.currency),
            icon: Users,
          },
          { label: "Ubicaciones", value: String(locations.size), icon: MapPin },
          {
            label: "Mantenimiento",
            value: String(maintenanceCount),
            icon: AlertTriangle,
          },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-collection border border-line bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.07em] text-muted">
                {label}
              </p>
              <Icon aria-hidden className="size-4 text-brand" />
            </div>
            <p className="mt-3 text-2xl font-bold tabular-nums tracking-[-0.035em]">
              {value}
            </p>
          </div>
        ))}
      </section>

      <section
        className="mt-7 overflow-hidden rounded-collection border border-line bg-white"
        aria-labelledby="assets-heading"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-5">
          <div>
            <h2 id="assets-heading" className="font-bold">
              Activos del estudio
            </h2>
            <p className="mt-0.5 text-xs font-medium text-muted">
              Responsables y ubicaciones de demostración
            </p>
          </div>
          <span className="text-xs font-semibold text-muted">
            {demoBusinessItems.length} filas
          </span>
        </div>
        <div
          className="overflow-x-auto"
          tabIndex={0}
          aria-label="Tabla de activos; desplázate horizontalmente para ver todas las columnas"
        >
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-[#FAFAF9] text-xs uppercase tracking-[0.06em] text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Activo</th>
                <th className="px-4 py-3 font-semibold">Estado</th>
                <th className="px-4 py-3 font-semibold">Responsable</th>
                <th className="px-4 py-3 font-semibold">Ubicación</th>
                <th className="px-5 py-3 text-right font-semibold">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {demoBusinessItems.map((item, index) => (
                <tr key={item.id} className="hover:bg-brand-soft/40">
                  <td className="px-5 py-4">
                    <p className="font-bold text-ink">{item.name}</p>
                    <p className="mt-0.5 text-xs font-medium text-muted">
                      {item.model ?? item.category}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-4 font-semibold">
                    {people[index % people.length]}
                  </td>
                  <td className="px-4 py-4 text-muted">
                    {item.location ?? "Norte Studio"}
                  </td>
                  <td className="px-5 py-4 text-right font-bold tabular-nums">
                    {formatMoney(item.currentValueMinor, item.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-5 text-xs leading-5 text-muted">
        Las asignaciones, acciones masivas, check-in, importación y permisos reales se
        mantienen fuera de este prototipo hasta el Hito 7.
      </p>
    </main>
  );
}
