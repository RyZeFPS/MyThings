import { describe, expect, it } from "vitest";

import { isCurrentPath } from "./personal-navigation";

describe("isCurrentPath", () => {
  it("solo activa Inicio en la raíz del área personal", () => {
    expect(isCurrentPath("/app", "/app")).toBe(true);
    expect(isCurrentPath("/app/things", "/app")).toBe(false);
  });

  it("mantiene activa la sección en sus rutas anidadas", () => {
    expect(isCurrentPath("/app/things/item-1", "/app/things")).toBe(true);
    expect(isCurrentPath("/app/shared", "/app/shared")).toBe(true);
  });

  it("no confunde prefijos de rutas diferentes", () => {
    expect(isCurrentPath("/app/things-old", "/app/things")).toBe(false);
  });
});
