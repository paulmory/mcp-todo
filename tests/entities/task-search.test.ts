import { describe, expect, it } from "vitest";
import {
  filterTasksBySearch,
  formatSearchTag,
  normalizeSearchTag,
  replaceSearchQualifier,
  searchTagTerms,
} from "../../src/entities/task/lib/search.ts";

describe("task search helpers", () => {
  it("decodes encoded tag values", () => {
    expect(normalizeSearchTag("home%20work")).toBe("home work");
  });

  it("quotes and escapes tags that need a search qualifier", () => {
    expect(formatSearchTag("home work")).toBe('"home work"');
    expect(formatSearchTag('home"work')).toBe('"home\\"work"');
  });

  it("reads quoted and unquoted tag qualifiers", () => {
    expect(searchTagTerms('plan tag:"home work" tag:daily')).toEqual([
      "home work",
      "daily",
    ]);
  });

  it("replaces a tag qualifier while preserving text search", () => {
    expect(replaceSearchQualifier('review tag:old today', "tag", "tag:new"))
      .toBe("review today tag:new");
    expect(replaceSearchQualifier("review", "status", "status:open"))
      .toBe("review");
  });

  it("matches text and every requested tag case-insensitively", () => {
    const tasks = [
      { title: "Review sprint", description: "Prepare notes", tags: ["home work", "daily"] },
      { title: "Review backlog", description: "", tags: ["daily"] },
      { title: "Plan meals", description: "", tags: ["home work"] },
    ];

    expect(filterTasksBySearch(tasks, 'review tag:"home work"', "en-US")).toEqual([
      tasks[0],
    ]);
    expect(filterTasksBySearch(tasks, "tag:daily tag:home", "en-US")).toEqual([
      tasks[0],
    ]);
  });
});
