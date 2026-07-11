import { demoItems } from "@mythings/demo-data";
import { describe, expect, it } from "vitest";

import { categoryPalette, getVaultItems } from "../src/lib/mobile-view-model";

describe("mobile demo view model", () => {
  it("filters the vault by search and operational segments", () => {
    expect(getVaultItems(demoItems, "Canon", "all").map((item) => item.id)).toEqual([
      "item-canon-eos-r6",
    ]);
    expect(getVaultItems(demoItems, "", "loaned")).toHaveLength(3);
    expect(getVaultItems(demoItems, "", "dormant")).toHaveLength(3);
  });

  it("keeps category presentation deterministic", () => {
    expect(categoryPalette("Fotografía")).toEqual({
      background: "#E8F7F0",
      foreground: "#067647",
    });
  });
});
