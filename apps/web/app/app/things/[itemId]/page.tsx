import type { Metadata } from "next";

import { demoItems } from "@mythings/demo-data";
import { getItemById } from "@mythings/domain";

import { ItemDetailClient } from "@/features/item-detail/item-detail-client";

export const metadata: Metadata = { title: "Detalle del objeto" };

export default async function ItemDetailPage({
  params,
}: {
  readonly params: Promise<{ readonly itemId: string }>;
}) {
  const { itemId } = await params;
  const demoItem = getItemById(demoItems, itemId);
  return <ItemDetailClient itemId={itemId} {...(demoItem ? { demoItem } : {})} />;
}
