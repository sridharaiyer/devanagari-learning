export type LetterEntry = {
  slug: string;
  devanagari: string;
  roman: string;
  category: "vowel" | "consonant" | "conjunct";
  sectionLabel: string;
  sectionLabelEng: string;
  practiceTitle: string;
  practiceSubtitle: string;
  row1: string[];
  row2: string[];
};

const MATRA_SUFFIXES = [
  "", "ा", "ि", "ी", "ु", "ू", "ृ", "ॄ",
  "ॢ", "ॣ", "े", "ै", "ो", "ौ", "ं", "ः",
];

function consonantRows(base: string): { row1: string[]; row2: string[] } {
  const all = MATRA_SUFFIXES.map((m) => base + m).filter((_, i) => i !== 8 && i !== 9);
  return { row1: all.slice(0, 7), row2: all.slice(7, 14) };
}

const VOWELS: LetterEntry[] = [
  {
    slug: "swar",
    devanagari: "स्वर",
    roman: "Swar",
    category: "vowel",
    sectionLabel: "स्वर",
    sectionLabelEng: "Vowels",
    practiceTitle: "देवनागिरि स्वर लेखन अभ्यासः",
    practiceSubtitle: "Devanagari Vowel Writing Practice",
    row1: ["अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ॠ"],
    row2: ["ऌ", "ॡ", "ए", "ऐ", "ओ", "औ", "अं", "अः"],
  },
];

const CONSONANT_DEFS: Array<{
  slug: string;
  base: string;
  roman: string;
  sectionLabel: string;
  sectionLabelEng: string;
}> = [
  { slug: "ka", base: "क", roman: "ka", sectionLabel: "क-वर्ग", sectionLabelEng: "Velar" },
  { slug: "kha", base: "ख", roman: "kha", sectionLabel: "क-वर्ग", sectionLabelEng: "Velar" },
  { slug: "ga", base: "ग", roman: "ga", sectionLabel: "क-वर्ग", sectionLabelEng: "Velar" },
  { slug: "gha", base: "घ", roman: "gha", sectionLabel: "क-वर्ग", sectionLabelEng: "Velar" },
  { slug: "nga", base: "ङ", roman: "ṅa", sectionLabel: "क-वर्ग", sectionLabelEng: "Velar" },
  { slug: "ca", base: "च", roman: "ca", sectionLabel: "च-वर्ग", sectionLabelEng: "Palatal" },
  { slug: "cha", base: "छ", roman: "cha", sectionLabel: "च-वर्ग", sectionLabelEng: "Palatal" },
  { slug: "ja", base: "ज", roman: "ja", sectionLabel: "च-वर्ग", sectionLabelEng: "Palatal" },
  { slug: "jha", base: "झ", roman: "jha", sectionLabel: "च-वर्ग", sectionLabelEng: "Palatal" },
  { slug: "nya", base: "ञ", roman: "ña", sectionLabel: "च-वर्ग", sectionLabelEng: "Palatal" },
  { slug: "tta", base: "ट", roman: "ṭa", sectionLabel: "ट-वर्ग", sectionLabelEng: "Retroflex" },
  { slug: "ttha", base: "ठ", roman: "ṭha", sectionLabel: "ट-वर्ग", sectionLabelEng: "Retroflex" },
  { slug: "dda", base: "ड", roman: "ḍa", sectionLabel: "ट-वर्ग", sectionLabelEng: "Retroflex" },
  { slug: "ddha", base: "ढ", roman: "ḍha", sectionLabel: "ट-वर्ग", sectionLabelEng: "Retroflex" },
  { slug: "nna", base: "ण", roman: "ṇa", sectionLabel: "ट-वर्ग", sectionLabelEng: "Retroflex" },
  { slug: "ta", base: "त", roman: "ta", sectionLabel: "त-वर्ग", sectionLabelEng: "Dental" },
  { slug: "tha", base: "थ", roman: "tha", sectionLabel: "त-वर्ग", sectionLabelEng: "Dental" },
  { slug: "da", base: "द", roman: "da", sectionLabel: "त-वर्ग", sectionLabelEng: "Dental" },
  { slug: "dha", base: "ध", roman: "dha", sectionLabel: "त-वर्ग", sectionLabelEng: "Dental" },
  { slug: "na", base: "न", roman: "na", sectionLabel: "त-वर्ग", sectionLabelEng: "Dental" },
  { slug: "pa", base: "प", roman: "pa", sectionLabel: "प-वर्ग", sectionLabelEng: "Labial" },
  { slug: "pha", base: "फ", roman: "pha", sectionLabel: "प-वर्ग", sectionLabelEng: "Labial" },
  { slug: "ba", base: "ब", roman: "ba", sectionLabel: "प-वर्ग", sectionLabelEng: "Labial" },
  { slug: "bha", base: "भ", roman: "bha", sectionLabel: "प-वर्ग", sectionLabelEng: "Labial" },
  { slug: "ma", base: "म", roman: "ma", sectionLabel: "प-वर्ग", sectionLabelEng: "Labial" },
  { slug: "ya", base: "य", roman: "ya", sectionLabel: "अन्तस्थ", sectionLabelEng: "Semi-vowels" },
  { slug: "ra", base: "र", roman: "ra", sectionLabel: "अन्तस्थ", sectionLabelEng: "Semi-vowels" },
  { slug: "la", base: "ल", roman: "la", sectionLabel: "अन्तस्थ", sectionLabelEng: "Semi-vowels" },
  { slug: "va", base: "व", roman: "va", sectionLabel: "अन्तस्थ", sectionLabelEng: "Semi-vowels" },
  { slug: "sha", base: "श", roman: "śa", sectionLabel: "ऊष्मन्", sectionLabelEng: "Sibilants" },
  { slug: "ssa", base: "ष", roman: "ṣa", sectionLabel: "ऊष्मन्", sectionLabelEng: "Sibilants" },
  { slug: "sa", base: "स", roman: "sa", sectionLabel: "ऊष्मन्", sectionLabelEng: "Sibilants" },
  { slug: "ha", base: "ह", roman: "ha", sectionLabel: "ऊष्मन्", sectionLabelEng: "Sibilants" },
];

const CONJUNCT_DEFS: Array<{
  slug: string;
  base: string;
  roman: string;
}> = [
  { slug: "ksha", base: "क्ष", roman: "kṣa" },
  { slug: "tra", base: "त्र", roman: "tra" },
  { slug: "jna", base: "ज्ञ", roman: "jña" },
];

const CONSONANTS: LetterEntry[] = CONSONANT_DEFS.map(({ slug, base, roman, sectionLabel, sectionLabelEng }) => ({
  slug,
  devanagari: base,
  roman,
  category: "consonant",
  sectionLabel,
  sectionLabelEng,
  practiceTitle: "देवनागिरि व्यञ्जन लेखन अभ्यासः",
  practiceSubtitle: `Devanagari Consonant Writing Practice — ${base} (${roman})`,
  ...consonantRows(base),
}));

const CONJUNCTS: LetterEntry[] = CONJUNCT_DEFS.map(({ slug, base, roman }) => ({
  slug,
  devanagari: base,
  roman,
  category: "conjunct",
  sectionLabel: "संयुक्त",
  sectionLabelEng: "Conjunct",
  practiceTitle: "देवनागिरि व्यञ्जन लेखन अभ्यासः",
  practiceSubtitle: `Devanagari Conjunct Writing Practice — ${base} (${roman})`,
  ...consonantRows(base),
}));

export const ALL_LETTERS: LetterEntry[] = [...VOWELS, ...CONSONANTS, ...CONJUNCTS];

export function getLetterBySlug(slug: string): LetterEntry | undefined {
  return ALL_LETTERS.find((l) => l.slug === slug);
}
