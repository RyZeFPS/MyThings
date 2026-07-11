import { describe, expect, it } from "vitest";

import {
  BUSINESS_SPACE_ID,
  PERSONAL_SPACE_ID,
  calculatePortfolioSummary,
} from "@mythings/domain";

import {
  demoActivities,
  demoBusinessItems,
  demoDataset,
  demoItems,
  demoSpaces,
} from "../src/index";

const SEED_DATE = new Date("2026-07-11T12:00:00.000Z");

describe("personal demo data", () => {
  it("matches the product brief portfolio invariants", () => {
    const summary = calculatePortfolioSummary(demoItems, PERSONAL_SPACE_ID, SEED_DATE);

    expect(summary).toMatchObject({
      itemCount: 86,
      totalValueMinor: 1_248_000,
      currency: "EUR",
      activeWarrantyCount: 4,
      activeLoanCount: 3,
      dormantValueMinor: 84_000,
    });
  });

  it("contains exactly the three requested personal categories", () => {
    expect(new Set(demoItems.map((item) => item.category))).toEqual(
      new Set(["Tecnología", "Hogar", "Fotografía"]),
    );
  });

  it("has the Canon loaned to Marta and the MacBook under warranty", () => {
    const canon = demoItems.find((item) => item.name === "Canon EOS R6");
    const macBook = demoItems.find((item) => item.name.startsWith("MacBook Pro"));

    expect(canon?.status).toBe("loaned");
    expect(canon?.loan).toMatchObject({ borrowerName: "Marta", status: "active" });
    expect(macBook?.warranty?.expiresAt).toBe("2027-11-03T23:59:59.999Z");
  });

  it("keeps PlayStation 5 out of currently owned items and only in a completed transfer activity", () => {
    expect(demoItems.some((item) => item.name.includes("PlayStation 5"))).toBe(false);
    expect(demoBusinessItems.some((item) => item.name.includes("PlayStation 5"))).toBe(
      false,
    );

    const playStationActivities = demoActivities.filter(
      (activity) => activity.itemName === "PlayStation 5",
    );
    expect(playStationActivities).toHaveLength(1);
    expect(playStationActivities[0]?.type).toBe("transfer_completed");
  });
});

describe("space separation", () => {
  it("keeps business inventory outside the personal collection", () => {
    expect(demoItems.every((item) => item.spaceId === PERSONAL_SPACE_ID)).toBe(true);
    expect(demoBusinessItems.every((item) => item.spaceId === BUSINESS_SPACE_ID)).toBe(
      true,
    );
    expect(demoSpaces.map((space) => space.id)).toEqual([
      PERSONAL_SPACE_ID,
      BUSINESS_SPACE_ID,
    ]);
  });

  it("provides a stable aggregate dataset", () => {
    expect(demoDataset.items).toBe(demoItems);
    expect(demoDataset.activities).toBe(demoActivities);
    expect(demoDataset.businessItems).toBe(demoBusinessItems);
    expect(demoDataset.spaces).toBe(demoSpaces);
  });
});
