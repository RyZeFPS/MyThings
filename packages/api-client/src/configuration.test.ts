import { describe, expect, it } from "vitest";

import { resolveSupabasePublicConfig } from "./index";

describe("resolveSupabasePublicConfig", () => {
  it("returns null until both public values exist", () => {
    expect(resolveSupabasePublicConfig(undefined, undefined)).toBeNull();
    expect(resolveSupabasePublicConfig("http://127.0.0.1:54321", "")).toBeNull();
  });

  it("accepts local and hosted HTTP endpoints", () => {
    expect(resolveSupabasePublicConfig("http://127.0.0.1:54321", "publishable")).toEqual({
      publishableKey: "publishable",
      url: "http://127.0.0.1:54321",
    });
  });

  it("rejects non-HTTP URLs", () => {
    expect(resolveSupabasePublicConfig("file:///tmp/supabase", "publishable")).toBeNull();
  });
});
