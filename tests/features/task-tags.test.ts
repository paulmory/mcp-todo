import { describe, expect, it } from "vitest";
import { parseTaskTags } from "../../src/features/task-editor/model/tags.ts";

describe("task tag parsing", () => {
  it("trims, normalizes, and de-duplicates comma-separated tags", () => {
    expect(parseTaskTags(" Home, work,HOME, , Reading ")).toEqual([
      "home",
      "work",
      "reading",
    ]);
  });

  it("returns an empty list for empty input", () => {
    expect(parseTaskTags(" ,  ")).toEqual([]);
  });
});
