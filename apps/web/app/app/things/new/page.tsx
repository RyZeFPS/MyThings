import type { Metadata } from "next";

import { AddItemForm } from "@/features/add-item/add-item-form";

export const metadata: Metadata = { title: "Añadir objeto" };

export default function AddItemPage() {
  return <AddItemForm />;
}
