"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Download, BookOpen } from "lucide-react";

interface PracticeSheetProps {
  practiceTitle: string;
  practiceSubtitle: string;
  row1: string[];
  row2: string[];
  columns?: number;
  slug?: string;
  category?: "vowel" | "consonant" | "conjunct";
  roman?: string;
  hasWords?: boolean;
}

const CELL_STYLE: React.CSSProperties = {
  border: "1px solid #c9b6d6",
  borderRight: "none",
  position: "relative",
  backgroundImage:
    "repeating-linear-gradient(to right, #999 0px, #999 3px, transparent 3px, transparent 7px)",
  backgroundSize: "100% 1px",
  backgroundPosition: "0 50%",
  backgroundRepeat: "no-repeat",
};

const GUIDE_BEFORE: React.CSSProperties = {
  content: '""',
  position: "absolute",
  left: 0,
  right: 0,
  top: "30%",
  borderTop: "1px solid #7fb3d5",
  pointerEvents: "none",
};

const GUIDE_AFTER: React.CSSProperties = {
  content: '""',
  position: "absolute",
  left: 0,
  right: 0,
  top: "70%",
  borderTop: "1px solid #7fb3d5",
  pointerEvents: "none",
};

function LetterCell({ char }: { char: string }) {
  return (
    <div
      style={{
        ...CELL_STYLE,
        aspectRatio: "1 / 1",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: "14%",
        fontSize: "clamp(18px, 7vw, 52px)",
        lineHeight: 1,
      }}
    >
      <span style={GUIDE_BEFORE} />
      <span style={GUIDE_AFTER} />
      {char}
    </div>
  );
}

function PracticeCell() {
  return (
    <div
      style={{
        ...CELL_STYLE,
        aspectRatio: "1 / 0.8",
      }}
    >
      <span style={GUIDE_BEFORE} />
      <span style={GUIDE_AFTER} />
    </div>
  );
}

function LettersRow({ chars, columns }: { chars: string[]; columns: number }) {
  const paddingTop = "14%";
  const fontSize = columns === 7 ? "clamp(18px, 7.5vw, 66px)" : "clamp(18px, 7.5vw, 60px)";

  return (
    <div
      className="letters-row-print"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        marginBottom: 8,
      }}
    >
      {chars.map((ch, i) => (
        <div
          key={i}
          className={`lrc-${columns}`}
          style={{
            ...CELL_STYLE,
            ...(i === columns - 1 ? { borderRight: "1px solid #c9b6d6" } : {}),
            aspectRatio: "1 / 1",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop,
            fontSize,
            lineHeight: 1,
          }}
        >
          <span style={GUIDE_BEFORE} />
          <span style={GUIDE_AFTER} />
          {ch}
        </div>
      ))}
    </div>
  );
}

function PracticeRow({ columns }: { columns: number }) {
  return (
    <div
      className="practice-row-print"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        marginBottom: 8,
      }}
    >
      {Array.from({ length: columns }).map((_, i) => (
        <div
          key={i}
          style={{
            ...CELL_STYLE,
            ...(i === columns - 1 ? { borderRight: "1px solid #c9b6d6" } : {}),
            aspectRatio: "1 / 1",
          }}
        >
          <span style={GUIDE_BEFORE} />
          <span style={GUIDE_AFTER} />
        </div>
      ))}
    </div>
  );
}

export default function PracticeSheet({
  practiceTitle,
  practiceSubtitle,
  row1,
  row2,
  columns = 8,
  slug,
  category,
  roman,
  hasWords = false,
}: PracticeSheetProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const filename = category === "vowel" ? "devanagari_vowels" : `devanagari_${slug}_series`;
    document.title = filename;
    return () => { document.title = "Devanagari Learning"; };
  }, [slug, category]);

  function SheetBody() {
    return (
      <div
        style={{
          fontFamily: '"Noto Sans Devanagari", "Mangal", "Nirmala UI", sans-serif',
          background: "#fff",
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontSize: "clamp(18px, 4vw, 26px)",
            fontWeight: 700,
            marginBottom: 4,
          }}
        >
          {practiceTitle}
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: "clamp(10px, 2vw, 13px)",
            color: "#444",
            marginBottom: "clamp(8px, 2vw, 16px)",
            letterSpacing: "0.3px",
          }}
        >
          {practiceSubtitle}
        </div>

        <LettersRow chars={row1} columns={columns} />
        <PracticeRow columns={columns} />
        <PracticeRow columns={columns} />

        <div className="row-group-gap" style={{ height: "clamp(8px, 2vw, 20px)" }} />

        <LettersRow chars={row2} columns={columns} />
        <PracticeRow columns={columns} />
        <PracticeRow columns={columns} />
      </div>
    );
  }

  return (
    <>
      <style>{`
        @page { size: A4 portrait; margin: 0; }
        @media print {
          html, body {
            margin: 0; padding: 0;
            background: none; -webkit-print-color-adjust: exact; print-color-adjust: exact;
          }
          .app-shell { display: none !important; }
          .practice-sheet-print-portal {
            display: block !important;
            position: absolute;
            top: 0; left: 0;
            width: 210mm;
            box-sizing: border-box;
            padding: 8mm 8mm;
            background: #fff;
          }
          .no-print { display: none !important; }
          .row-group-gap { height: 5mm !important; }
          .letters-row-print { margin-bottom: 6.5mm !important; }
          .practice-row-print { margin-bottom: 6.5mm !important; }
        }
      `}</style>

      {/* Screen view — inside the app shell */}
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div
          className="no-print flex items-center gap-4"
          style={{ padding: "4px clamp(12px, 3vw, 24px) 20px" }}
        >
          <Link
            href="/varnamala"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            ← Back to Varnamala
          </Link>
          {hasWords && slug && (
            <Link
              href={`/practice/${slug}/words`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 text-sm font-medium hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors"
            >
              <BookOpen size={16} strokeWidth={2} />
              Words &amp; Sentences
            </Link>
          )}
          <button
            onClick={() => window.print()}
            title="Save as PDF"
            aria-label="Save as PDF"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
          >
            <Download size={18} strokeWidth={2} />
          </button>
        </div>
        <div style={{ padding: "clamp(12px, 3vw, 24px)", background: "#fff" }}>
          <SheetBody />
        </div>
      </div>

      {/* Print portal — direct child of <body>, outside .app-shell, hidden on screen */}
      {mounted && createPortal(
        <div className="practice-sheet-print-portal" style={{ display: "none" }}>
          <SheetBody />
        </div>,
        document.body
      )}
    </>
  );
}
