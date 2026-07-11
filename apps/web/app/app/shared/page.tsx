import type { Metadata } from "next";

import { EmptyState, PrivacyIndicator } from "@mythings/ui-web";

export const metadata: Metadata = { title: "Compartido" };

export default function SharedPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <PrivacyIndicator />
      <h1 className="mt-5 text-4xl font-bold tracking-[-0.045em]">Lo que compartes</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
        La bóveda y el escaparate siempre serán superficies separadas.
      </p>
      <div className="mt-9">
        <EmptyState
          title="No hay nada publicado"
          description="En este hito no se crean enlaces públicos. La publicación con selección campo a campo llegará en el Hito 4."
        />
      </div>
    </main>
  );
}
