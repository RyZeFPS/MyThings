import { filterItems, ITEM_CATEGORIES } from "@mythings/domain";

import type { Item, ItemCategory, ItemCondition, ItemStatus } from "@mythings/domain";

export type VaultSegment = "all" | ItemCategory | "loaned" | "warranty" | "dormant";

export const VAULT_SEGMENTS: readonly {
  readonly id: VaultSegment;
  readonly label: string;
}[] = [
  { id: "all", label: "Todo" },
  { id: "Tecnología", label: "Tecnología" },
  { id: "Hogar", label: "Hogar" },
  { id: "Fotografía", label: "Fotografía" },
  { id: "loaned", label: "Prestados" },
  { id: "warranty", label: "Con garantía" },
  { id: "dormant", label: "Poco usados" },
];

const isItemCategory = (segment: VaultSegment): segment is ItemCategory =>
  (ITEM_CATEGORIES as readonly string[]).includes(segment);

export function getVaultItems(
  items: readonly Item[],
  query: string,
  segment: VaultSegment,
): Item[] {
  const filtered = filterItems(items, {
    query,
    category: isItemCategory(segment) ? segment : "all",
    status: segment === "loaned" ? "loaned" : "all",
  });

  if (segment === "warranty") {
    return filtered.filter((item) => item.warranty !== undefined);
  }

  if (segment === "dormant") {
    return filtered.filter((item) => item.isDormant);
  }

  return filtered;
}

export const statusLabels: Record<ItemStatus, string> = {
  owned: "En tu bóveda",
  loaned: "Prestado",
  maintenance: "Mantenimiento",
  archived: "Archivado",
  transferred: "Transferido",
};

export const conditionLabels: Record<ItemCondition, string> = {
  new: "Nuevo",
  excellent: "Excelente",
  good: "Bueno",
  fair: "Aceptable",
  needs_repair: "Necesita reparación",
};

export function formatShortDate(value: string): string {
  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "Fecha no disponible";
  }

  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function categoryPalette(category: ItemCategory): {
  readonly background: string;
  readonly foreground: string;
} {
  switch (category) {
    case "Tecnología":
      return { background: "#E9F1FF", foreground: "#175CD3" };
    case "Hogar":
      return { background: "#F4EBFF", foreground: "#6938EF" };
    case "Fotografía":
      return { background: "#E8F7F0", foreground: "#067647" };
  }
}
