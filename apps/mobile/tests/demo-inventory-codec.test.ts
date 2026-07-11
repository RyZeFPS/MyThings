import { describe, expect, it } from "vitest";

import { demoItems } from "@mythings/demo-data";

import {
  mergeStoredItems,
  parseStoredItems,
  serializeStoredItems,
} from "../src/state/demo-inventory-codec";

describe("mobile demo inventory storage", () => {
  it("round-trips valid local items", () => {
    const item = demoItems[0];
    if (item === undefined) throw new Error("Expected demo data.");

    const serialized = serializeStoredItems([item]);

    expect(parseStoredItems(serialized)).toEqual([item]);
  });

  it("rejects malformed stored values", () => {
    expect(parseStoredItems("not-json")).toEqual([]);
    expect(parseStoredItems(JSON.stringify([{ id: "broken" }]))).toEqual([]);
  });

  it("keeps the preferred copy and removes duplicate ids", () => {
    const preferred = demoItems[0];
    const fallback = demoItems[1];
    if (preferred === undefined || fallback === undefined) {
      throw new Error("Expected at least two demo items.");
    }

    const merged = mergeStoredItems([preferred], [fallback, preferred]);

    expect(merged).toEqual([preferred, fallback]);
  });
});
