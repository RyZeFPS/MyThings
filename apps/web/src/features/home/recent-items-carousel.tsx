"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { formatMoney, type Item } from "@mythings/domain";
import { ObjectCover } from "@mythings/ui-web";

export function RecentItemsCarousel({ items }: { readonly items: readonly Item[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(true);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateControls = () => {
      setCanScrollBack(track.scrollLeft > 2);
      setCanScrollForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 2);
    };

    updateControls();
    track.addEventListener("scroll", updateControls, { passive: true });
    const observer = new ResizeObserver(updateControls);
    observer.observe(track);

    return () => {
      track.removeEventListener("scroll", updateControls);
      observer.disconnect();
    };
  }, [items.length]);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      behavior: reduceMotion ? "auto" : "smooth",
      left: direction * track.clientWidth * 0.82,
    });
  };

  return (
    <section className="mt-14" aria-labelledby="recent-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand">A mano</p>
          <h2 id="recent-heading" className="mt-2 text-3xl font-bold tracking-[-0.04em]">
            Añadidos recientemente
          </h2>
          <p className="mt-2 text-sm text-muted">
            Tus últimas incorporaciones, listas para consultar.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              aria-controls="recent-items-track"
              aria-label="Ver objetos anteriores"
              disabled={!canScrollBack}
              onClick={() => move(-1)}
              className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-brand/30 disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-brand"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              aria-controls="recent-items-track"
              aria-label="Ver objetos siguientes"
              disabled={!canScrollForward}
              onClick={() => move(1)}
              className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-brand/30 disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-brand"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
          <Link
            href="/app/things"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-brand hover:bg-brand-soft"
          >
            Ver todos <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>

      <ul
        id="recent-items-track"
        ref={trackRef}
        aria-labelledby="recent-heading"
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li
            key={item.id}
            className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%_-_2rem)/3)] xl:w-[calc((100%_-_3rem)/4)]"
          >
            <Link
              href={`/app/things/${item.id}`}
              aria-label={`${item.name}, ${formatMoney(item.currentValueMinor, item.currency)}`}
              className="group block h-full overflow-hidden rounded-collection border border-line/90 bg-white p-2.5 shadow-[var(--shadow-surface)] transition duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_12px_28px_rgb(16_24_40_/_10%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <ObjectCover
                category={item.category}
                name={item.name}
                className="aspect-[16/10] rounded-[0.75rem]"
              />
              <div className="p-2.5 pb-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
                  {item.category}
                </p>
                <p className="mt-1.5 line-clamp-2 min-h-12 font-bold leading-6 text-ink group-hover:text-brand">
                  {item.name}
                </p>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
                  <p className="text-xs font-medium text-muted">Valor registrado</p>
                  <p className="shrink-0 font-bold tabular-nums text-ink">
                    {formatMoney(item.currentValueMinor, item.currency)}
                  </p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs font-medium text-muted sm:hidden">
        Desliza para ver más objetos
      </p>
    </section>
  );
}
