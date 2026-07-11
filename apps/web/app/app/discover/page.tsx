import type { Metadata } from "next";

import { EmptyState } from "@mythings/ui-web";

export const metadata: Metadata = { title: "Descubrir" };

export default function DiscoverPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold text-brand">Relaciones antes que marketplace</p>
      <h1 className="mt-2 text-4xl font-bold tracking-[-0.045em]">
        Descubrir, con calma
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
        Esta zona solo tendrá contenido que otras personas decidan publicar
        explícitamente.
      </p>
      <div className="mt-9">
        <EmptyState
          title="Exploración aún no disponible"
          description="No mostramos listados inventados ni conectamos un marketplace real durante el prototipo local."
        />
      </div>
    </main>
  );
}
