import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:net";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const tempDirectory = await mkdtemp(join(tmpdir(), "mcp-todo-playwright-"));

async function getFreePort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address() as AddressInfo;
  await new Promise<void>((resolveClose, reject) =>
    server.close((error) => (error ? reject(error) : resolveClose())),
  );
  return port;
}

let exitCode = 1;
try {
  const port = await getFreePort();
  const child = spawn(
    process.execPath,
    [join(projectRoot, "node_modules", "@playwright", "test", "cli.js"), "test"],
    {
      cwd: projectRoot,
      env: {
        ...process.env,
        PLAYWRIGHT_TEST_BASE_URL: `http://127.0.0.1:${port}`,
        MCP_TODO_E2E_DB: join(tempDirectory, "e2e.sqlite"),
        MCP_TODO_E2E_BACKUP_DIR: join(tempDirectory, "backups"),
        MCP_TODO_PORT: String(port),
      },
      stdio: "inherit",
    },
  );
  const [code, signal] = await once(child, "exit");
  exitCode = typeof code === "number" ? code : signal ? 1 : 0;
} finally {
  await rm(tempDirectory, { recursive: true, force: true });
}

process.exitCode = exitCode;
