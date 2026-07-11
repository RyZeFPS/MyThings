import { describe, expect, it } from "vitest";

import { PERSONAL_SPACE_ID } from "@mythings/domain";

import { createItemSchema, inputToItem } from "../src/index";

describe("createItemSchema", () => {
  it("normalizes a valid manual item and supplies safe defaults", () => {
    expect(
      createItemSchema.parse({
        name: "  MacBook Pro  ",
        category: "Tecnología",
        currency: "eur",
      }),
    ).toMatchObject({
      name: "MacBook Pro",
      category: "Tecnología",
      condition: "good",
      currentValueMinor: 0,
      currency: "EUR",
      isDormant: false,
      tags: [],
    });
  });

  it("rejects unknown fields and invalid minor-unit amounts", () => {
    expect(
      createItemSchema.safeParse({
        name: "Cámara",
        category: "Fotografía",
        currentValueMinor: 12.5,
      }).success,
    ).toBe(false);
    expect(
      createItemSchema.safeParse({
        name: "Cámara",
        category: "Fotografía",
        privateSerial: "must-not-pass-through",
      }).success,
    ).toBe(false);
  });
});

describe("inputToItem", () => {
  it("maps validated input to a new owned domain item", () => {
    const created = inputToItem(
      {
        name: "Canon EOS R6",
        brand: "Canon",
        model: "EOS R6",
        category: "Fotografía",
        currentValueMinor: 190_000,
      },
      {
        id: "item-new",
        spaceId: PERSONAL_SPACE_ID,
        now: new Date("2026-07-11T10:30:00.000Z"),
      },
    );

    expect(created).toMatchObject({
      id: "item-new",
      spaceId: PERSONAL_SPACE_ID,
      status: "owned",
      currency: "EUR",
      createdAt: "2026-07-11T10:30:00.000Z",
      updatedAt: "2026-07-11T10:30:00.000Z",
    });
    expect(created.loan).toBeUndefined();
    expect(created.warranty).toBeUndefined();
  });
});
