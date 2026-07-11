import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@mythings/ui-web";

import { VaultClient } from "@/features/vault/vault-client";

export const metadata: Metadata = { title: "Mis cosas" };

export default function VaultPage() {
  return (
    <Suspense fallback={<Skeleton className="mx-auto mt-14 h-96 max-w-[1240px]" />}>
      <VaultClient />
    </Suspense>
  );
}
