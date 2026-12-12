import { defineConfig } from "@playwright/test";
const baseURL = process.env.PLAYWRIGHT_TEST_BASE_URL || "http://127.0.0.1:4179";
const databasePath = process.env.MCP_TODO_E2E_DB;
const backupDirectory = process.env.MCP_TODO_E2E_BACKUP_DIR;

if (!databasePath || !backupDirectory) {
  throw new Error("Run browser E2E tests with `pnpm test:e2e` to create isolated test storage.");
}

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  outputDir: "./test-results",
  use: {
    baseURL,
    browserName: "chromium",
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    headless: true,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node --experimental-strip-types src/server.ts",
    url: `${baseURL}/api/auth`,
    timeout: 30_000,
    reuseExistingServer: false,
    env: {
      ...process.env,
      MCP_TODO_DB: databasePath,
      MCP_TODO_BACKUP_DIR: backupDirectory,
      MCP_TODO_HOST: "127.0.0.1",
      MCP_TODO_PORT: new URL(baseURL).port,
      MCP_TODO_TOKEN: "",
    },
  },
});
