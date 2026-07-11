import { spawn, spawnSync } from "node:child_process";

const pnpm = process.platform === "win32" ? "pnpm.cmd" : "pnpm";

const docker = spawnSync("docker", ["info"], { stdio: "ignore" });

if (docker.status !== 0) {
  console.error(
    "Docker no está disponible. Inicia Docker Desktop y vuelve a ejecutar `pnpm dev`.",
  );
  process.exit(1);
}

const database = spawnSync(pnpm, ["exec", "supabase", "start"], {
  stdio: "inherit",
});

if (database.status !== 0) {
  console.error("No se pudo iniciar Supabase local.");
  process.exit(database.status ?? 1);
}

const apps = spawn(pnpm, ["exec", "turbo", "run", "dev", "--parallel"], {
  stdio: "inherit",
});

let stopping = false;

function stop(exitCode = 0) {
  if (stopping) return;
  stopping = true;
  apps.kill("SIGTERM");
  spawnSync(pnpm, ["exec", "supabase", "stop"], { stdio: "inherit" });
  process.exit(exitCode);
}

apps.on("exit", (code) => stop(code ?? 0));
process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));
