"use client";

import Link from "next/link";

interface PracticeSheetProps {
  practiceTitle: string;
  practiceSubtitle: string;
  row1: string[];
  row2: string[];
  columns?: number;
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
  const fontSize = columns === 7 ? "clamp(18px, 7.5vw, 60.5px)" : "clamp(18px, 6.5vw, 47px)";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        marginBottom: 3,
      }}
    >
      {chars.map((ch, i) => (
        <div
          key={i}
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
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        marginBottom: "clamp(4px, 1.5vw, 10px)",
      }}
    >
      {Array.from({ length: columns }).map((_, i) => (
        <div
          key={i}
          style={{
            ...CELL_STYLE,
            ...(i === columns - 1 ? { borderRight: "1px solid #c9b6d6" } : {}),
            aspectRatio: "1 / 0.8",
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
}: PracticeSheetProps) {

  return (
    <>
      <style>{`
        @page { size: A4 portrait; margin: 0; }
        @media print {
          body * { visibility: hidden; }
          .practice-sheet-wrap, .practice-sheet-wrap * { visibility: visible; }
          .practice-sheet-wrap {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            box-sizing: border-box;
            max-width: none !important;
            padding: 10mm 8mm !important;
            margin: 0 !important;
          }
          .no-print { display: none !important; }
          .row-group-gap { height: 4mm !important; }
          body { background: none; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      <div className="no-print mb-4 flex items-center gap-4">
        <Link
          href="/varnamala"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          ← Back to Varnamala
        </Link>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
        >
          Save as PDF
        </button>
      </div>

      <div
        className="practice-sheet-wrap"
        style={{
          fontFamily: '"Noto Sans Devanagari", "Mangal", "Nirmala UI", sans-serif',
          maxWidth: 720,
          margin: "0 auto",
          background: "#fff",
          padding: "clamp(12px, 3vw, 24px)",
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontSize: "clamp(18px, 4vw, 26px)",
            fontWeight: 700,
            marginBottom: 2,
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
        <PracticeRow columns={columns} />
        <PracticeRow columns={columns} />

        <div className="row-group-gap" style={{ height: "clamp(6px, 2vw, 16px)" }} />

        <LettersRow chars={row2} columns={columns} />
        <PracticeRow columns={columns} />
        <PracticeRow columns={columns} />
        <PracticeRow columns={columns} />
        <PracticeRow columns={columns} />
      </div>
    </>
  );
}
