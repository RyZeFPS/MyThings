"use client";

import { useEffect } from "react";

import { ErrorState } from "@mythings/ui-web";

export default function ErrorBoundary({
  error,
  reset,
}: {
  readonly error: Error & { readonly digest?: string };
  readonly reset: () => void;
}) {
  useEffect(() => {
    console.error("Personal app render failed", {
      name: error.name,
      digest: error.digest,
    });
  }, [error]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <ErrorState retry={reset} />
    </main>
  );
}
