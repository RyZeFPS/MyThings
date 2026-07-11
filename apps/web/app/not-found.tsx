import Link from "next/link";

import { EmptyState } from "@mythings/ui-web";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <EmptyState
        title="Esta página no existe"
        description="El enlace puede estar incompleto o pertenecer a una función que todavía no está activa."
        action={
          <Link className="font-semibold text-brand hover:underline" href="/app">
            Volver al inicio
          </Link>
        }
      />
    </main>
  );
}
