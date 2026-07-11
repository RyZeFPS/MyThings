import {
  ITEM_CATEGORIES,
  PERSONAL_SPACE_ID,
  type Item,
  type ItemCondition,
  type ItemStatus,
} from "@mythings/domain";

const CONDITIONS: readonly ItemCondition[] = [
  "new",
  "excellent",
  "good",
  "fair",
  "needs_repair",
];

const STATUSES: readonly ItemStatus[] = [
  "owned",
  "loaned",
  "maintenance",
  "archived",
  "transferred",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStoredItem(value: unknown): value is Item {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    value.spaceId === PERSONAL_SPACE_ID &&
    typeof value.name === "string" &&
    ITEM_CATEGORIES.some((category) => category === value.category) &&
    STATUSES.some((status) => status === value.status) &&
    CONDITIONS.some((condition) => condition === value.condition) &&
    typeof value.currentValueMinor === "number" &&
    Number.isSafeInteger(value.currentValueMinor) &&
    value.currency === "EUR" &&
    typeof value.isDormant === "boolean" &&
    Array.isArray(value.tags) &&
    value.tags.every((tag) => typeof tag === "string") &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string"
  );
}

export function parseStoredItems(stored: string | null): Item[] {
  if (stored === null) return [];

  try {
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter(isStoredItem) : [];
  } catch {
    return [];
  }
}

export function mergeStoredItems(
  preferred: readonly Item[],
  fallback: readonly Item[],
): Item[] {
  const seen = new Set<string>();

  return [...preferred, ...fallback].filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export function serializeStoredItems(items: readonly Item[]): string {
  return JSON.stringify(items);
}
