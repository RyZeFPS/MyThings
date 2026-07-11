import { describe, expect, it } from "vitest";

import {
  PERSONAL_SPACE_ID,
  calculatePortfolioSummary,
  filterItems,
  formatMoney,
  getItemById,
} from "../src/index";

import type { Item } from "../src/index";

const item = (overrides: Partial<Item> = {}): Item => ({
  id: "item-1",
  spaceId: PERSONAL_SPACE_ID,
  name: "Cámara de prueba",
  brand: "Canon",
  model: "EOS Test",
  category: "Fotografía",
  status: "owned",
  condition: "excellent",
  currentValueMinor: 100_00,
  currency: "EUR",
  isDormant: false,
  tags: ["equipo"],
  createdAt: "2026-01-01T10:00:00.000Z",
  updatedAt: "2026-01-01T10:00:00.000Z",
  ...overrides,
});

describe("calculatePortfolioSummary", () => {
  it("scopes owned items and computes active portfolio signals", () => {
    const items = [
      item({
        warranty: {
          provider: "Fabricante",
          startsAt: "2026-01-01T00:00:00.000Z",
          expiresAt: "2027-01-01T00:00:00.000Z",
        },
      }),
      item({
        id: "item-2",
        name: "Objeto dormido",
        category: "Hogar",
        currentValueMinor: 50_00,
        isDormant: true,
        status: "loaned",
        loan: {
          borrowerName: "Marta",
          status: "active",
          startsAt: "2026-06-01T00:00:00.000Z",
        },
      }),
      item({ id: "item-3", status: "transferred", currentValueMinor: 999_00 }),
      item({ id: "item-4", spaceId: "another-space", currentValueMinor: 999_00 }),
    ];

    expect(
      calculatePortfolioSummary(
        items,
        PERSONAL_SPACE_ID,
        new Date("2026-07-11T00:00:00.000Z"),
      ),
    ).toMatchObject({
      itemCount: 2,
      totalValueMinor: 150_00,
      activeWarrantyCount: 1,
      activeLoanCount: 1,
      dormantValueMinor: 50_00,
    });
  });
});

describe("item utilities", () => {
  const items = [
    item(),
    item({ id: "item-2", name: "Lámpara", category: "Hogar", status: "maintenance" }),
  ];

  it("filters by accent-insensitive query, category and status", () => {
    expect(filterItems(items, { query: "camara", category: "Fotografía" })).toEqual([
      items[0],
    ]);
    expect(filterItems(items, { status: "maintenance" })).toEqual([items[1]]);
  });

  it("finds an item without changing the collection", () => {
    expect(getItemById(items, "item-2")).toBe(items[1]);
    expect(getItemById(items, "missing")).toBeUndefined();
  });

  it("formats minor currency units in the Spanish locale", () => {
    expect(formatMoney(1_248_000, "eur")).toMatch(/^12\.480(?:[\u00a0\u202f ]+)€$/);
    expect(formatMoney(123_456, "EUR")).toContain("1234,56");
  });
});
