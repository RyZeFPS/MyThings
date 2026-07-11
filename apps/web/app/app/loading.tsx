import { Skeleton } from "@mythings/ui-web";

export default function Loading() {
  return (
    <main
      aria-label="Cargando"
      className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-10"
    >
      <Skeleton className="h-12 w-72" />
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <Skeleton className="h-80" />
        <Skeleton className="h-80" />
      </div>
    </main>
  );
}
