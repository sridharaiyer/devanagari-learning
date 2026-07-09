import { describe, it, expect } from "vitest";
import { ALL_LETTERS, getLetterBySlug } from "./letters";

describe("letters data", () => {
  it("includes the swar vowel entry", () => {
    const swar = getLetterBySlug("swar");
    expect(swar).toBeDefined();
    expect(swar!.row1).toHaveLength(8);
    expect(swar!.row2).toHaveLength(8);
    expect(swar!.row1[0]).toBe("अ");
  });

  it("generates correct matra rows for ka", () => {
    const ka = getLetterBySlug("ka");
    expect(ka).toBeDefined();
    expect(ka!.row1[0]).toBe("क");
    expect(ka!.row1[1]).toBe("का");
    expect(ka!.row2[0]).toBe("कॢ");
    expect(ka!.row2).toHaveLength(8);
  });

  it("every entry has 8 items in each row", () => {
    for (const l of ALL_LETTERS) {
      expect(l.row1).toHaveLength(8);
      expect(l.row2).toHaveLength(8);
    }
  });

  it("returns undefined for unknown slug", () => {
    expect(getLetterBySlug("zzz")).toBeUndefined();
  });

  it("has unique slugs", () => {
    const slugs = ALL_LETTERS.map((l) => l.slug);
    const unique = new Set(slugs);
    expect(unique.size).toBe(slugs.length);
  });
});
