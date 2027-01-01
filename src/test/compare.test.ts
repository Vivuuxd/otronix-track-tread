import { describe, expect, it } from "vitest";

import { MAX_COMPARE, toggleCompare } from "@/lib/compare";

describe("product comparison", () => {
  it("adds any product and removes it again", () => {
    expect(toggleCompare([], "a")).toEqual({ list: ["a"], result: "added" });
    expect(toggleCompare(["a", "b"], "a")).toEqual({ list: ["b"], result: "removed" });
  });

  it("holds at most three products", () => {
    expect(MAX_COMPARE).toBe(3);
    expect(toggleCompare(["a", "b", "c"], "d")).toEqual({ list: ["a", "b", "c"], result: "full" });
  });
});
