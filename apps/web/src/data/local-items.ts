"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

import {
  ITEM_CATEGORIES,
  PERSONAL_SPACE_ID,
  type Item,
  type ItemCondition,
  type ItemStatus,
} from "@mythings/domain";

export const LOCAL_ITEMS_KEY = "mythings.demo.personal-items.v1";
export const DRAFT_KEY = "mythings.demo.item-draft.v1";
export const ITEMS_CHANGED_EVENT = "mythings:items-changed";

const conditions: readonly ItemCondition[] = [
  "new",
  "excellent",
  "good",
  "fair",
  "needs_repair",
];
const statuses: readonly ItemStatus[] = [
  "owned",
  "loaned",
  "maintenance",
  "archived",
  "transferred",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isLocalItem(value: unknown): value is Item {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    value.spaceId === PERSONAL_SPACE_ID &&
    typeof value.name === "string" &&
    ITEM_CATEGORIES.some((category) => category === value.category) &&
    statuses.some((status) => status === value.status) &&
    conditions.some((condition) => condition === value.condition) &&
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

function parseLocalItems(stored: string | null): Item[] {
  if (!stored) return [];

  try {
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter(isLocalItem) : [];
  } catch {
    return [];
  }
}

export function loadLocalItems(): Item[] {
  if (typeof window === "undefined") return [];
  return parseLocalItems(window.localStorage.getItem(LOCAL_ITEMS_KEY));
}

function subscribeToLocalItems(onStoreChange: () => void): () => void {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(ITEMS_CHANGED_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(ITEMS_CHANGED_EVENT, onStoreChange);
  };
}

function getLocalItemsSnapshot(): string {
  return window.localStorage.getItem(LOCAL_ITEMS_KEY) ?? "[]";
}

function getServerLocalItemsSnapshot(): string {
  return "[]";
}

export function saveLocalItem(item: Item): void {
  const items = loadLocalItems();
  const nextItems = [item, ...items.filter((candidate) => candidate.id !== item.id)];
  window.localStorage.setItem(LOCAL_ITEMS_KEY, JSON.stringify(nextItems));
  window.dispatchEvent(new Event(ITEMS_CHANGED_EVENT));
}

export function useLocalItems(): {
  readonly localItems: readonly Item[];
  readonly loading: boolean;
  readonly reload: () => void;
} {
  const snapshot = useSyncExternalStore(
    subscribeToLocalItems,
    getLocalItemsSnapshot,
    getServerLocalItemsSnapshot,
  );
  const localItems = useMemo(() => parseLocalItems(snapshot), [snapshot]);
  const reload = useCallback(
    () => window.dispatchEvent(new Event(ITEMS_CHANGED_EVENT)),
    [],
  );

  return { localItems, loading: false, reload };
}
