import type { Metadata } from "next";
import Link from "next/link";

import { demoActivities } from "@mythings/demo-data";
import { DemoBadge } from "@mythings/ui-web";

export const metadata: Metadata = { title: "Actividad" };

export default function ActivityPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <DemoBadge />
      <h1 className="mt-5 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
        Actividad útil
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
        Un historial sencillo de altas, préstamos y transferencias. Los secretos no se
        duplican aquí.
      </p>
      <div className="mt-9 divide-y divide-line border-y border-line">
        {demoActivities.map((activity) => (
          <article key={activity.id} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
            <time
              dateTime={activity.occurredAt}
              className="text-sm font-semibold text-muted"
            >
              {new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long" }).format(
                new Date(activity.occurredAt),
              )}
            </time>
            <div>
              <p className="font-bold text-ink">{activity.title}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{activity.description}</p>
              {activity.itemId ? (
                <Link
                  className="mt-2 inline-block text-sm font-semibold text-brand hover:underline"
                  href={`/app/things/${activity.itemId}`}
                >
                  Abrir {activity.itemName}
                </Link>
              ) : (
                <p className="mt-2 text-xs font-semibold text-muted">
                  {activity.itemName}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
