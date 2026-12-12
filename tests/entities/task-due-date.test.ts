import { afterEach, describe, expect, it, vi } from "vitest";
import { isDueWithinNextHour, isOverdue } from "../../src/entities/task/model/due-date.ts";

afterEach(() => vi.useRealTimers());

describe("task due-date helpers", () => {
  it("does not mark undated or later tasks overdue", () => {
    expect(isOverdue(null, null, "2026-12-09", "12:00:00")).toBe(false);
    expect(isOverdue("2026-12-10", "09:00", "2026-12-09", "12:00:00")).toBe(false);
  });

  it("marks earlier dates and elapsed times today as overdue", () => {
    expect(isOverdue("2026-12-08", null, "2026-12-09", "12:00:00")).toBe(true);
    expect(isOverdue("2026-12-09", "11:59", "2026-12-09", "12:00:00")).toBe(true);
  });

  it("does not mark a time due later today as overdue", () => {
    expect(isOverdue("2026-12-09", "12:01", "2026-12-09", "12:00:00")).toBe(false);
    expect(isOverdue("2026-12-09", null, "2026-12-09", "12:00:00")).toBe(false);
  });

  it("identifies a task due within the next hour on the selected day", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-09T12:00:00"));

    expect(isDueWithinNextHour("2026-12-09", "13:00", "2026-12-09")).toBe(true);
    expect(isDueWithinNextHour("2026-12-09", "13:01", "2026-12-09")).toBe(false);
    expect(isDueWithinNextHour("2026-12-10", "12:30", "2026-12-09")).toBe(false);

    vi.useRealTimers();
  });
});
