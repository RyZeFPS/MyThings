import { describe, expect, it } from "vitest";

import { createBusinessSpaceSchema } from "../src";

describe("createBusinessSpaceSchema", () => {
  it("normaliza el nombre de una empresa", () => {
    expect(
      createBusinessSpaceSchema.parse({ kind: "business", name: "  Norte Studio  " }),
    ).toEqual({ kind: "business", name: "Norte Studio" });
  });

  it("admite espacios de tipo equipo", () => {
    expect(
      createBusinessSpaceSchema.safeParse({ kind: "team", name: "Equipo de foto" })
        .success,
    ).toBe(true);
  });

  it.each([
    { kind: "personal", name: "No permitido" },
    { kind: "business", name: "   " },
    { kind: "business", name: "a".repeat(101) },
  ])("rechaza datos que el formulario empresarial no permite", (input) => {
    expect(createBusinessSpaceSchema.safeParse(input).success).toBe(false);
  });
});
