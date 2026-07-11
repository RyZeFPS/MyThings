import { spawn, spawnSync } from "node:child_process";
import { resolve } from "node:path";

const appDirectory = process.cwd();
const workspaceRoot = resolve(appDirectory, "../..");
const nextCli = resolve(appDirectory, "node_modules/next/dist/bin/next");
const playwrightCli = resolve(workspaceRoot, "node_modules/@playwright/test/cli.js");
const baseUrl = "http://127.0.0.1:3000";

const server = spawn(
  process.execPath,
  [nextCli, "start", "-H", "127.0.0.1", "-p", "3000"],
  {
    cwd: appDirectory,
    stdio: "inherit",
  },
);

let stopping = false;

function stopServer() {
  if (stopping || server.exitCode !== null) return;
  stopping = true;

  if (process.platform === "win32") {
    spawnSync("taskkill", ["/PID", String(server.pid), "/T", "/F"], { stdio: "ignore" });
  } else {
    server.kill("SIGTERM");
  }
}

async function waitForServer() {
  const deadline = Date.now() + 120_000;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`Next.js exited before becoming ready (code ${server.exitCode}).`);
    }

    try {
      const response = await fetch(baseUrl, { redirect: "manual" });
      if (response.status < 500) return;
    } catch {
      // The server is still starting.
    }

    await new Promise((resolveDelay) => setTimeout(resolveDelay, 250));
  }

  throw new Error(`Next.js did not become ready at ${baseUrl} within 120 seconds.`);
}

async function run() {
  try {
    await waitForServer();
    const tests = spawn(process.execPath, [playwrightCli, "test"], {
      cwd: appDirectory,
      env: { ...process.env, BASE_URL: baseUrl },
      stdio: "inherit",
    });
    const exitCode = await new Promise((resolveExit) => {
      tests.on("exit", (code) => resolveExit(code ?? 1));
    });
    stopServer();
    process.exit(exitCode);
  } catch (error) {
    stopServer();
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

process.on("SIGINT", () => {
  stopServer();
  process.exit(130);
});
process.on("SIGTERM", () => {
  stopServer();
  process.exit(143);
});

await run();
