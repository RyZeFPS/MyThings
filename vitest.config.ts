import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: [
      "packages/**/*.test.ts",
      "apps/mobile/tests/**/*.test.ts",
      "apps/web/src/**/*.test.{ts,tsx}",
    ],
    exclude: ["**/e2e/**", "**/node_modules/**", "**/.next/**", "**/dist/**"],
  },
});
