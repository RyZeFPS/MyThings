import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const pnpm = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
const destination = resolve("packages/api-client/src/database.types.ts");
const result = spawnSync(
  pnpm,
  ["exec", "supabase", "gen", "types", "--local", "--lang", "typescript"],
  { encoding: "utf8" },
);

if (result.status !== 0) {
  process.stderr.write(
    result.stderr || "No se pudieron generar los tipos de Supabase.\n",
  );
  process.exit(result.status ?? 1);
}

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, result.stdout, "utf8");
console.log(`Tipos generados en ${destination}`);
