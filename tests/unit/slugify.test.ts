import { describe, it, expect } from "vitest";
import { slugify } from "@/lib/slugify";

describe("slugify", () => {
  it("lowercases the input", () => {
    expect(slugify("Art Deco Bookcase")).toBe("art-deco-bookcase");
  });

  it("replaces spaces with hyphens", () => {
    expect(slugify("rimu hall table")).toBe("rimu-hall-table");
  });

  it("strips special characters", () => {
    expect(slugify("Drawers & Cabinets!")).toBe("drawers-cabinets");
  });

  it("collapses multiple spaces", () => {
    expect(slugify("Victorian  Writing   Desk")).toBe("victorian-writing-desk");
  });

  it("trims leading and trailing spaces", () => {
    expect(slugify("  hall table  ")).toBe("hall-table");
  });

  it("handles an empty string", () => {
    expect(slugify("")).toBe("");
  });
});
