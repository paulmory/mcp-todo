# Changelog

This project has no release tags yet. Dates below are commit dates, not release dates. Version numbers reflect `package.json` at the time.

## Unreleased

Add future changes here as part of the same change that introduces them.

## 0.9.0 (current, untagged)

### 2026-12-12

- Switched project commands and the lockfile from npm to pnpm. Added Vitest unit tests and a Playwright browser test for task creation and edit persistence. Expanded the isolated smoke test to verify saved edits ([09ab52f](https://github.com/paulmory/mcp-todo/commit/09ab52f)).
- Added persistent drag-and-drop ordering for the day plan, with keyboard controls. The plan now contains dated tasks only, and deferred tasks have an action to return them to work ([09ab52f](https://github.com/paulmory/mcp-todo/commit/09ab52f)).

### 2026-10-27

- Converted the application to TypeScript, introduced the first FSD modules and SQLite migration setup, and set the application version to `0.9.0` ([07a616f](https://github.com/paulmory/mcp-todo/commit/07a616f)).
- Added user-scoped task and tag storage, access tokens, browser sessions, and a SQLite adapter boundary. The unauthenticated local workspace remains available on loopback ([c4964f5](https://github.com/paulmory/mcp-todo/commit/c4964f5)).
- Split the web application further into entities, features, widgets, pages, and shared modules ([cda2c14](https://github.com/paulmory/mcp-todo/commit/cda2c14)).
- Added verified SQLite snapshots, including daily backups and backups before migrations ([5dd97b8](https://github.com/paulmory/mcp-todo/commit/5dd97b8)).
- Improved large task lists with virtual rendering, incremental pagination, and leaner repository queries ([b006a7f](https://github.com/paulmory/mcp-todo/commit/b006a7f), [2a3fe60](https://github.com/paulmory/mcp-todo/commit/2a3fe60), [22ceb7d](https://github.com/paulmory/mcp-todo/commit/22ceb7d)).
- Expanded MCP task management with `get_task`, `delete_task`, search and pagination filters; refined the web interface and smoke coverage ([cf92014](https://github.com/paulmory/mcp-todo/commit/cf92014)).

## 0.1.0 (initial, untagged)

### 2026-10-27

- Separated the web/API server from the MCP stdio process, expanded task fields and interface languages, and removed legacy project/section MCP behavior ([e78c440](https://github.com/paulmory/mcp-todo/commit/e78c440)).

### 2026-10-26

- Created the local Vite web interface and MCP task manager backed by SQLite, with task tags, dates, priorities, statuses, and a suggested day plan ([03209cb](https://github.com/paulmory/mcp-todo/commit/03209cb)).
