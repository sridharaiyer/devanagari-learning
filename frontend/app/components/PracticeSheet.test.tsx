import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach } from "vitest";
import PracticeSheet from "./PracticeSheet";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

const VOWEL_ROW = ["अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ए"];
const VOWEL_ROW2 = ["ऐ", "ओ", "औ", "अं", "अः", "ऑ", "ॐ", "—"];
const CONSONANT_ROW = ["क", "का", "कि", "की", "कु", "कू", "कृ"];
const CONSONANT_ROW2 = ["कॄ", "के", "कै", "को", "कौ", "कं", "कः"];

describe("PracticeSheet", () => {
  it("renders the practice title and subtitle", () => {
    render(
      <PracticeSheet
        practiceTitle="स्वर — Vowels"
        practiceSubtitle="Devanagari vowels"
        row1={VOWEL_ROW}
        row2={VOWEL_ROW2}
        columns={8}
      />
    );
    expect(screen.getByText("स्वर — Vowels")).toBeInTheDocument();
    expect(screen.getByText("Devanagari vowels")).toBeInTheDocument();
  });

  it("renders the Back to Varnamala link", () => {
    render(
      <PracticeSheet
        practiceTitle="Practice Sheet"
        practiceSubtitle="ka"
        row1={CONSONANT_ROW}
        row2={CONSONANT_ROW2}
        columns={7}
      />
    );
    const link = screen.getByRole("link", { name: /Back to Varnamala/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/varnamala");
  });

  describe("Save as PDF button", () => {
    beforeEach(() => {
      vi.stubGlobal("print", vi.fn());
    });

    it("renders the Save as PDF button", () => {
      render(
        <PracticeSheet
          practiceTitle="Practice Sheet"
          practiceSubtitle="ka"
          row1={CONSONANT_ROW}
          row2={CONSONANT_ROW2}
          columns={7}
        />
      );
      expect(screen.getByRole("button", { name: /Save as PDF/i })).toBeInTheDocument();
    });

    it("calls window.print when the Save as PDF button is clicked", () => {
      render(
        <PracticeSheet
          practiceTitle="Practice Sheet"
          practiceSubtitle="ka"
          row1={CONSONANT_ROW}
          row2={CONSONANT_ROW2}
          columns={7}
        />
      );
      fireEvent.click(screen.getByRole("button", { name: /Save as PDF/i }));
      expect(window.print).toHaveBeenCalledTimes(1);
    });
  });

  it("renders all row1 characters in the letters row", () => {
    render(
      <PracticeSheet
        practiceTitle="Practice Sheet"
        practiceSubtitle="ka"
        row1={CONSONANT_ROW}
        row2={CONSONANT_ROW2}
        columns={7}
      />
    );
    for (const ch of CONSONANT_ROW) {
      // getAllByText because the title might coincidentally contain a character
      expect(screen.getAllByText(ch).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("renders all row2 characters in the letters row", () => {
    render(
      <PracticeSheet
        practiceTitle="Practice Sheet"
        practiceSubtitle="ka"
        row1={CONSONANT_ROW}
        row2={CONSONANT_ROW2}
        columns={7}
      />
    );
    for (const ch of CONSONANT_ROW2) {
      expect(screen.getAllByText(ch).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("renders 8 practice rows total (4 per letter row)", () => {
    const { container } = render(
      <PracticeSheet
        practiceTitle="Practice Sheet"
        practiceSubtitle="ka"
        row1={CONSONANT_ROW}
        row2={CONSONANT_ROW2}
        columns={7}
      />
    );
    // Each PracticeRow is a grid div with 7 children; count grids that contain only practice cells
    // (no text content from letters). We identify them by their direct-child count matching columns
    // and having no text. The simplest proxy: count all grid divs with exactly `columns` children
    // inside practice-sheet-wrap but not the LettersRow grids (which contain char text).
    const wrap = container.querySelector(".practice-sheet-wrap")!;
    const grids = Array.from(wrap.querySelectorAll<HTMLDivElement>('div[style*="grid"]'));
    // LettersRow grids have visible text; PracticeRow grids do not
    const practiceGrids = grids.filter((g) => g.textContent?.trim() === "");
    expect(practiceGrids).toHaveLength(8);
  });

  it("practice-sheet-wrap has the correct class for print targeting", () => {
    const { container } = render(
      <PracticeSheet
        practiceTitle="Practice Sheet"
        practiceSubtitle="ka"
        row1={CONSONANT_ROW}
        row2={CONSONANT_ROW2}
        columns={7}
      />
    );
    expect(container.querySelector(".practice-sheet-wrap")).toBeTruthy();
  });

  it("the button toolbar has no-print class so it is hidden when printing", () => {
    const { container } = render(
      <PracticeSheet
        practiceTitle="Practice Sheet"
        practiceSubtitle="ka"
        row1={CONSONANT_ROW}
        row2={CONSONANT_ROW2}
        columns={7}
      />
    );
    const toolbar = container.querySelector(".no-print");
    expect(toolbar).toBeTruthy();
    expect(toolbar).toContainElement(screen.getByRole("button", { name: /Save as PDF/i }));
  });

  it("row-group-gap element is present between the two letter rows", () => {
    const { container } = render(
      <PracticeSheet
        practiceTitle="Practice Sheet"
        practiceSubtitle="ka"
        row1={CONSONANT_ROW}
        row2={CONSONANT_ROW2}
        columns={7}
      />
    );
    expect(container.querySelector(".row-group-gap")).toBeTruthy();
  });

  it("print CSS uses position absolute (not fixed) to prevent content repeating across pages", () => {
    const { container } = render(
      <PracticeSheet
        practiceTitle="Practice Sheet"
        practiceSubtitle="ka"
        row1={CONSONANT_ROW}
        row2={CONSONANT_ROW2}
        columns={7}
      />
    );
    const styleEl = container.querySelector("style");
    expect(styleEl?.textContent).toContain("position: absolute");
    expect(styleEl?.textContent).not.toContain("position: fixed");
  });

  it("print CSS sets box-sizing: border-box to prevent right-margin overflow", () => {
    const { container } = render(
      <PracticeSheet
        practiceTitle="Practice Sheet"
        practiceSubtitle="ka"
        row1={CONSONANT_ROW}
        row2={CONSONANT_ROW2}
        columns={7}
      />
    );
    const styleEl = container.querySelector("style");
    expect(styleEl?.textContent).toContain("box-sizing: border-box");
  });
});
