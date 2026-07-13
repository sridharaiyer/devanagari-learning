import Link from "next/link";

type CharCell = { deva: string; roman: string; slug: string };
type EmptyCell = { empty: true };
type InfoCell = { info: true; devanagari: string; sanskrit: string; english: string };
type Cell = CharCell | EmptyCell | InfoCell;

type Row = {
  labelDeva: string;
  labelEng: string;
  cells: Cell[];
};

const VOWEL_ROWS: Row[] = [
  {
    labelDeva: "स्वरः",
    labelEng: "Svaraḥ",
    cells: [
      { deva: "अ", roman: "a", slug: "swar" },
      { deva: "आ", roman: "ā", slug: "swar" },
      { deva: "इ", roman: "i", slug: "swar" },
      { deva: "ई", roman: "ī", slug: "swar" },
      { deva: "उ", roman: "u", slug: "swar" },
      { deva: "ऊ", roman: "ū", slug: "swar" },
      { deva: "ऋ", roman: "ṛ", slug: "swar" },
      { deva: "ॠ", roman: "ṝ", slug: "swar" },
    ],
  },
  {
    labelDeva: "",
    labelEng: "",
    cells: [
      { deva: "ऌ", roman: "ḷ", slug: "swar" },
      { deva: "ॡ", roman: "ḹ", slug: "swar" },
      { deva: "ए", roman: "e", slug: "swar" },
      { deva: "ऐ", roman: "ai", slug: "swar" },
      { deva: "ओ", roman: "o", slug: "swar" },
      { deva: "औ", roman: "au", slug: "swar" },
      { deva: "अं", roman: "aṃ", slug: "swar" },
      { deva: "अः", roman: "aḥ", slug: "swar" },
    ],
  },
];

const CONSONANT_ROWS: Row[] = [
  {
    labelDeva: "क-वर्गः", labelEng: "Kavargaḥ",
    cells: [
      { deva: "क", roman: "ka", slug: "ka" },
      { deva: "ख", roman: "kha", slug: "kha" },
      { deva: "ग", roman: "ga", slug: "ga" },
      { deva: "घ", roman: "gha", slug: "gha" },
      { deva: "ङ", roman: "ṅa", slug: "nga" },
      { empty: true }, { empty: true },
      { info: true, devanagari: "कण्ठ्यः", sanskrit: "kaṇṭhyaḥ", english: "Velar" },
    ],
  },
  {
    labelDeva: "च-वर्गः", labelEng: "Cavargaḥ",
    cells: [
      { deva: "च", roman: "ca", slug: "ca" },
      { deva: "छ", roman: "cha", slug: "cha" },
      { deva: "ज", roman: "ja", slug: "ja" },
      { deva: "झ", roman: "jha", slug: "jha" },
      { deva: "ञ", roman: "ña", slug: "nya" },
      { empty: true }, { empty: true },
      { info: true, devanagari: "तालव्यः", sanskrit: "tālavyaḥ", english: "Palatal" },
    ],
  },
  {
    labelDeva: "ट-वर्गः", labelEng: "Ṭavargaḥ",
    cells: [
      { deva: "ट", roman: "ṭa", slug: "tta" },
      { deva: "ठ", roman: "ṭha", slug: "ttha" },
      { deva: "ड", roman: "ḍa", slug: "dda" },
      { deva: "ढ", roman: "ḍha", slug: "ddha" },
      { deva: "ण", roman: "ṇa", slug: "nna" },
      { empty: true }, { empty: true },
      { info: true, devanagari: "मूर्धन्यः", sanskrit: "mūrdhanyaḥ", english: "Retroflex" },
    ],
  },
  {
    labelDeva: "त-वर्गः", labelEng: "Tavargaḥ",
    cells: [
      { deva: "त", roman: "ta", slug: "ta" },
      { deva: "थ", roman: "tha", slug: "tha" },
      { deva: "द", roman: "da", slug: "da" },
      { deva: "ध", roman: "dha", slug: "dha" },
      { deva: "न", roman: "na", slug: "na" },
      { empty: true }, { empty: true },
      { info: true, devanagari: "दन्त्यः", sanskrit: "dantyaḥ", english: "Dental" },
    ],
  },
  {
    labelDeva: "प-वर्गः", labelEng: "Pavargaḥ",
    cells: [
      { deva: "प", roman: "pa", slug: "pa" },
      { deva: "फ", roman: "pha", slug: "pha" },
      { deva: "ब", roman: "ba", slug: "ba" },
      { deva: "भ", roman: "bha", slug: "bha" },
      { deva: "म", roman: "ma", slug: "ma" },
      { empty: true }, { empty: true },
      { info: true, devanagari: "ओष्ठ्यः", sanskrit: "oṣṭhyaḥ", english: "Labial" },
    ],
  },
  {
    labelDeva: "अन्तस्थः", labelEng: "Antasthaḥ",
    cells: [
      { deva: "य", roman: "ya", slug: "ya" },
      { deva: "र", roman: "ra", slug: "ra" },
      { deva: "ल", roman: "la", slug: "la" },
      { deva: "व", roman: "va", slug: "va" },
      { empty: true }, { empty: true }, { empty: true },
      { info: true, devanagari: "अन्तस्थः", sanskrit: "antasthaḥ", english: "Semi-vowels" },
    ],
  },
  {
    labelDeva: "ऊष्मन्", labelEng: "ūṣman",
    cells: [
      { deva: "श", roman: "śa", slug: "sha" },
      { deva: "ष", roman: "ṣa", slug: "ssa" },
      { deva: "स", roman: "sa", slug: "sa" },
      { deva: "ह", roman: "ha", slug: "ha" },
      { empty: true }, { empty: true }, { empty: true },
      { info: true, devanagari: "ऊष्मन्", sanskrit: "ūṣman", english: "Sibilants" },
    ],
  },
];

const CONJUNCT_ROWS: Row[] = [
  {
    labelDeva: "संयुक्तः", labelEng: "Saṃyuktaḥ",
    cells: [
      { deva: "क्ष", roman: "kṣa", slug: "ksha" },
      { deva: "त्र", roman: "tra", slug: "tra" },
      { deva: "ज्ञ", roman: "jña", slug: "jna" },
      { empty: true }, { empty: true }, { empty: true }, { empty: true }, { empty: true },
    ],
  },
];

function VarnaGrid({ rows }: { rows: Row[] }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "clamp(46px, 8.5vw, 76px) repeat(8, 1fr)",
        border: "1px solid #c9b6d6",
        borderRight: "none",
        borderBottom: "none",
      }}
    >
      {rows.map((row, ri) => (
        <GridRow key={ri} row={row} />
      ))}
    </div>
  );
}

function GridRow({ row }: { row: Row }) {
  return (
    <>
      <div
        style={{
          background: "#ede4f7",
          borderRight: "1px solid #c9b6d6",
          borderBottom: "1px solid #c9b6d6",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "3px 2px",
          textAlign: "center",
        }}
      >
        {row.labelDeva && (
          <span style={{ fontSize: "clamp(13px, 2.5vw, 18px)", fontWeight: 700, lineHeight: 1.3 }}>
            {row.labelDeva}
          </span>
        )}
        {row.labelEng && (
          <span style={{ fontSize: "clamp(10px, 1.8vw, 13px)", color: "#666", fontStyle: "italic", marginTop: 1 }}>
            {row.labelEng}
          </span>
        )}
      </div>
      {row.cells.map((cell, ci) =>
        "empty" in cell ? (
          <div
            key={ci}
            style={{
              background: "#fafafa",
              borderRight: "1px solid #c9b6d6",
              borderBottom: "1px solid #c9b6d6",
            }}
          />
        ) : "info" in cell ? (
          <div
            key={ci}
            style={{
              background: "#ede4f7",
              borderRight: "1px solid #c9b6d6",
              borderBottom: "1px solid #c9b6d6",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "3px 2px",
              textAlign: "center",
              minHeight: "clamp(42px, 8vw, 58px)",
            }}
          >
            <span style={{ fontSize: "clamp(13px, 2.5vw, 18px)", fontWeight: 700, lineHeight: 1.2, color: "#2d1a4e" }}>
              {cell.devanagari}
            </span>
            <span style={{ fontSize: "clamp(9px, 1.6vw, 12px)", fontWeight: 600, lineHeight: 1.3, color: "#4b3a6e", marginTop: 1 }}>
              {cell.sanskrit}
            </span>
            <span style={{ fontSize: "clamp(10px, 1.6vw, 13px)", color: "#666", fontStyle: "italic", marginTop: 1 }}>
              {cell.english}
            </span>
          </div>
        ) : (
          <Link
            key={ci}
            href={`/practice/${cell.slug}`}
            title={`Practice ${cell.deva} (${cell.roman})`}
            style={{
              borderRight: "1px solid #c9b6d6",
              borderBottom: "1px solid #c9b6d6",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "4px 2px 3px",
              minHeight: "clamp(42px, 8vw, 58px)",
              cursor: "pointer",
              textDecoration: "none",
              transition: "background 0.15s",
            }}
            className="hover:bg-indigo-50 dark:hover:bg-indigo-950/40"
          >
            <span style={{ fontSize: "clamp(18px, 3.8vw, 30px)", lineHeight: 1.15, color: "#111" }}>
              {cell.deva}
            </span>
            <span style={{ fontSize: "clamp(7px, 1.3vw, 9px)", color: "#666", fontStyle: "italic", marginTop: 2 }}>
              {cell.roman}
            </span>
          </Link>
        )
      )}
    </>
  );
}

export default function VarnamalaPage() {
  return (
    <div
      style={{
        fontFamily: '"Noto Sans Devanagari", "Mangal", "Nirmala UI", sans-serif',
        maxWidth: 730,
        margin: "0 auto",
      }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-1 text-center"
        style={{ fontFamily: "inherit" }}
      >
        देवनागरी वर्णमाला
      </h1>
      <p className="text-center text-gray-500 dark:text-gray-400 mb-6 text-sm">
        Devanagari Alphabet — click any letter to open its practice sheet
      </p>

      <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400"
        style={{ borderBottom: "2px solid #c9b6d6", paddingBottom: 3 }}>
        स्वरः — Svaraḥ (Vowels)
      </div>
      <div className="mb-5">
        <VarnaGrid rows={VOWEL_ROWS} />
      </div>

      <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400"
        style={{ borderBottom: "2px solid #c9b6d6", paddingBottom: 3 }}>
        व्यञ्जनम् — Vyañjanam (Consonants)
      </div>
      <div className="mb-5">
        <VarnaGrid rows={CONSONANT_ROWS} />
      </div>

      <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400"
        style={{ borderBottom: "2px solid #c9b6d6", paddingBottom: 3 }}>
        संयुक्तः — Saṃyuktaḥ (Conjuncts)
      </div>
      <div className="mb-5">
        <VarnaGrid rows={CONJUNCT_ROWS} />
      </div>
    </div>
  );
}
