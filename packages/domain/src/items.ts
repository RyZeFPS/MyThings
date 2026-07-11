import type { Item, ItemFilters } from "./types";

const normalizeSearchText = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es-ES")
    .trim();

export const filterItems = (
  items: readonly Item[],
  filters: ItemFilters = {},
): Item[] => {
  const query = normalizeSearchText(filters.query ?? "");

  return items.filter((item) => {
    const searchableText = normalizeSearchText(
      [item.name, item.brand, item.model, item.category, ...item.tags]
        .filter((part): part is string => part !== undefined)
        .join(" "),
    );
    const matchesQuery = query.length === 0 || searchableText.includes(query);
    const matchesCategory =
      filters.category === undefined ||
      filters.category === "all" ||
      item.category === filters.category;
    const matchesStatus =
      filters.status === undefined ||
      filters.status === "all" ||
      item.status === filters.status;

    return matchesQuery && matchesCategory && matchesStatus;
  });
};

export const getItemById = (items: readonly Item[], itemId: string): Item | undefined =>
  items.find((item) => item.id === itemId);

export const formatMoney = (amountMinor: number, currency: string): string => {
  if (!Number.isSafeInteger(amountMinor)) {
    throw new TypeError("amountMinor must be a safe integer.");
  }

  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: amountMinor % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amountMinor / 100);
};
