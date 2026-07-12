"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  CalendarClock,
  CircleCheck,
  Clock3,
  ShieldCheck,
} from "lucide-react";

import { demoActivities, demoItems } from "@mythings/demo-data";
import {
  calculatePortfolioSummary,
  formatMoney,
  PERSONAL_SPACE_ID,
  type ItemCategory,
} from "@mythings/domain";
import { Card, DemoBadge, PrivacyIndicator } from "@mythings/ui-web";

import { useLocalItems } from "@/data/local-items";

import { PortfolioOverview } from "./portfolio-overview";
import { RecentItemsCarousel } from "./recent-items-carousel";

const shortDateFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
});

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
  const { localItems } = useLocalItems();
  const { recentItems, summary } = useMemo(() => {
    const items = [...localItems, ...demoItems];

    return {
      recentItems: [...items]
        .filter((item) => item.status !== "archived" && item.status !== "transferred")
        .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
        .slice(0, 6),
      summary: calculatePortfolioSummary(items, PERSONAL_SPACE_ID),
    };
  }, [localItems]);

  return (
    <main className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="ui-enter flex flex-wrap items-end justify-between gap-4">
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
          className="group inline-flex min-h-11 items-center gap-2 rounded-control px-3 text-sm font-semibold text-brand transition-[background-color,transform] duration-150 hover:bg-brand-soft active:scale-[0.98]"
        >
          Abrir mi bóveda
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-[1.72fr_0.68fr]">
        <PortfolioOverview
          activeLoanCount={summary.activeLoanCount}
          activeWarrantyCount={summary.activeWarrantyCount}
          currency={summary.currency}
          itemCount={summary.itemCount}
          totalValueMinor={summary.totalValueMinor}
        />

        <Card className="ui-enter ui-enter-delay-1 group flex flex-col justify-between bg-brand-soft p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/20 hover:shadow-[0_14px_35px_rgb(16_24_40_/_8%)] sm:p-8">
          <div>
            <div className="flex size-11 items-center justify-center rounded-full bg-white text-brand transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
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

      <section
        className="ui-enter ui-enter-delay-2 mt-14"
        aria-labelledby="control-heading"
      >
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
              className="group flex gap-4 py-6 transition-colors duration-200 hover:bg-white/60 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <Icon
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-brand transition-transform duration-200 group-hover:scale-110"
              />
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
                className={`group min-h-52 overflow-hidden rounded-collection bg-gradient-to-br ${copy.gradient} p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgb(16_24_40_/_9%)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-brand`}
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

      <RecentItemsCarousel items={recentItems} />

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
            <div
              key={activity.id}
              className="group flex gap-4 py-5 transition-colors duration-200 first:pt-0 hover:bg-white/55"
            >
              <span
                aria-hidden
                className="mt-2 size-2 shrink-0 rounded-full bg-brand transition-transform duration-200 group-hover:scale-125"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-bold text-ink">{activity.title}</p>
                  <time
                    className="text-xs font-medium text-muted"
                    dateTime={activity.occurredAt}
                  >
                    {shortDateFormatter.format(new Date(activity.occurredAt))}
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
