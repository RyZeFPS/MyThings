"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CircleCheck,
  Clock3,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

import { demoActivities, demoItems } from "@mythings/demo-data";
import {
  calculatePortfolioSummary,
  formatMoney,
  PERSONAL_SPACE_ID,
  type ItemCategory,
} from "@mythings/domain";
import {
  Card,
  DemoBadge,
  ObjectCover,
  PrivacyIndicator,
  Skeleton,
  ValueDisplay,
} from "@mythings/ui-web";

import { useLocalItems } from "@/data/local-items";

const categoryCopy: Record<
  ItemCategory,
  { readonly eyebrow: string; readonly gradient: string }
> = {
  Tecnología: {
    eyebrow: "Lo que usas cada día",
    gradient: "from-[#DCE8FF] to-[#F7FAFF]",
  },
  Hogar: { eyebrow: "Tu espacio, ordenado", gradient: "from-[#F7E7D2] to-[#FFF9F0]" },
  Fotografía: {
    eyebrow: "Equipo con historia",
    gradient: "from-[#E6E0FA] to-[#FAF8FF]",
  },
};

export function HomeClient() {
  const { localItems, loading } = useLocalItems();
  const items = [...localItems, ...demoItems];
  const summary = calculatePortfolioSummary(items, PERSONAL_SPACE_ID);
  const recentItems = [...items]
    .filter((item) => item.status !== "archived" && item.status !== "transferred")
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .slice(0, 6);

  return (
    <main className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <DemoBadge />
            <PrivacyIndicator />
          </div>
          <p className="text-sm font-semibold text-brand">Sábado, 11 de julio</p>
          <h1 className="mt-2 text-4xl font-bold tracking-[-0.045em] text-ink sm:text-5xl">
            Buenos días, Alex
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            Tus cosas importantes, sus garantías y lo que has prestado, en un mismo lugar
            privado.
          </p>
        </div>
        <Link
          href="/app/things"
          className="inline-flex min-h-11 items-center gap-2 rounded-control px-3 text-sm font-semibold text-brand hover:bg-brand-soft"
        >
          Abrir mi bóveda <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-[1.5fr_0.9fr]">
        <Card className="relative overflow-hidden p-6 sm:p-8">
          <div className="absolute right-0 top-0 h-full w-2/5 bg-[radial-gradient(circle_at_center,rgb(21_94_239_/_10%),transparent_65%)]" />
          <div className="relative">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-muted">
                Tu patrimonio físico estimado
              </p>
              <LockKeyhole
                aria-label="Visible solo para ti"
                className="size-5 text-brand"
              />
            </div>
            {loading ? (
              <Skeleton className="mt-5 h-12 w-52" />
            ) : (
              <ValueDisplay
                className="mt-4"
                value={formatMoney(summary.totalValueMinor, summary.currency)}
                note="Valores manuales y de demostración · no es una tasación"
              />
            )}

            <div className="mt-8 grid grid-cols-3 divide-x divide-line border-t border-line pt-6">
              <div className="pr-4">
                <p className="text-2xl font-bold tabular-nums">{summary.itemCount}</p>
                <p className="mt-1 text-xs font-semibold text-muted">objetos</p>
              </div>
              <div className="px-4">
                <p className="text-2xl font-bold tabular-nums">
                  {summary.activeWarrantyCount}
                </p>
                <p className="mt-1 text-xs font-semibold text-muted">garantías</p>
              </div>
              <div className="pl-4">
                <p className="text-2xl font-bold tabular-nums">
                  {summary.activeLoanCount}
                </p>
                <p className="mt-1 text-xs font-semibold text-muted">préstamos</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="flex flex-col justify-between bg-brand-soft p-6 sm:p-8">
          <div>
            <div className="flex size-11 items-center justify-center rounded-full bg-white text-brand">
              <Clock3 aria-hidden className="size-5" />
            </div>
            <p className="mt-6 text-sm font-semibold text-brand">
              Una oportunidad, no una obligación
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-ink">
              Valor dormido
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Hay objetos que llevan tiempo sin usarse. Puedes conservarlos, repararlos o
              decidir más adelante.
            </p>
          </div>
          <div className="mt-8 flex items-end justify-between gap-4">
            <p className="text-3xl font-bold tabular-nums tracking-[-0.04em]">
              {formatMoney(summary.dormantValueMinor, summary.currency)}
            </p>
            <Link
              href="/app/things?status=owned"
              className="text-sm font-semibold text-brand hover:underline"
            >
              Ver objetos
            </Link>
          </div>
        </Card>
      </div>

      <section className="mt-14" aria-labelledby="control-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-brand">Sin ruido</p>
            <h2
              id="control-heading"
              className="mt-2 text-3xl font-bold tracking-[-0.04em]"
            >
              Todo bajo control
            </h2>
          </div>
          <Link
            href="/app/activity"
            className="text-sm font-semibold text-brand hover:underline"
          >
            Ver actividad
          </Link>
        </div>

        <div className="mt-6 grid border-y border-line md:grid-cols-3 md:divide-x md:divide-line">
          {[
            {
              icon: ShieldCheck,
              title: "4 garantías activas",
              text: "La próxima vence en noviembre de 2027.",
            },
            {
              icon: CalendarClock,
              title: "3 objetos prestados",
              text: "Canon EOS R6 está con Marta hasta el 20 de julio.",
            },
            {
              icon: CircleCheck,
              title: "Privacidad al día",
              text: "No hay objetos publicados ni enlaces públicos activos.",
            },
          ].map(({ icon: Icon, text, title }) => (
            <div
              key={title}
              className="flex gap-4 py-6 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
              <div>
                <p className="font-bold text-ink">{title}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="categories-heading">
        <p className="text-sm font-semibold text-brand">
          Una biblioteca de lo que posees
        </p>
        <h2
          id="categories-heading"
          className="mt-2 text-3xl font-bold tracking-[-0.04em]"
        >
          Explora tus cosas
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {summary.categories.map((entry) => {
            const copy = categoryCopy[entry.category];
            return (
              <Link
                key={entry.category}
                href={`/app/things?category=${encodeURIComponent(entry.category)}`}
                className={`group min-h-52 overflow-hidden rounded-collection bg-gradient-to-br ${copy.gradient} p-6 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-brand`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  {copy.eyebrow}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-[-0.035em]">
                  {entry.category}
                </p>
                <p className="mt-1 text-sm font-medium text-muted">
                  {entry.itemCount} objetos
                </p>
                <div className="mt-10 flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">Abrir colección</span>
                  <ArrowRight
                    aria-hidden
                    className="size-5 transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="recent-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-brand">A mano</p>
            <h2
              id="recent-heading"
              className="mt-2 text-3xl font-bold tracking-[-0.04em]"
            >
              Añadidos recientemente
            </h2>
          </div>
          <Link
            href="/app/things"
            className="text-sm font-semibold text-brand hover:underline"
          >
            Ver todos
          </Link>
        </div>
        <div className="mt-6 grid grid-flow-col auto-cols-[minmax(210px,1fr)] gap-4 overflow-x-auto pb-4">
          {recentItems.map((item) => (
            <Link
              key={item.id}
              href={`/app/things/${item.id}`}
              className="group rounded-collection bg-white p-3 focus-visible:outline-2 focus-visible:outline-brand"
            >
              <ObjectCover category={item.category} name={item.name} />
              <p className="mt-3 truncate font-bold text-ink group-hover:text-brand">
                {item.name}
              </p>
              <p className="mt-1 text-sm font-medium text-muted">
                {formatMoney(item.currentValueMinor, item.currency)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 border-t border-line pt-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="text-sm font-semibold text-brand">Tu historia reciente</p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em]">Actividad</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
            Solo eventos útiles. Ningún dato sensible sale de tu espacio.
          </p>
        </div>
        <div className="divide-y divide-line">
          {demoActivities.slice(0, 4).map((activity) => (
            <div key={activity.id} className="flex gap-4 py-5 first:pt-0">
              <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-brand" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-bold text-ink">{activity.title}</p>
                  <time
                    className="text-xs font-medium text-muted"
                    dateTime={activity.occurredAt}
                  >
                    {new Intl.DateTimeFormat("es-ES", {
                      day: "numeric",
                      month: "short",
                    }).format(new Date(activity.occurredAt))}
                  </time>
                </div>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
