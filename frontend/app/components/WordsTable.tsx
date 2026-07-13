import type { WordsTableEntry } from "@/lib/wordsData";

interface WordsTableProps {
  entries: WordsTableEntry[];
}

export default function WordsTable({ entries }: WordsTableProps) {
  return (
    <div className="no-print mt-8 max-w-[720px] mx-auto overflow-x-auto">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
        Example Words &amp; Sentences
      </h2>
      <table className="w-full text-xl border-collapse">
        <thead>
          <tr className="bg-indigo-50 dark:bg-indigo-950">
            <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300 w-12">
              Sign
            </th>
            <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300">
              Word
            </th>
            <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300">
              Meaning
            </th>
            <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300">
              Sentence
            </th>
            <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300">
              Sentence Meaning
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((row, i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? "bg-white dark:bg-gray-900" : "bg-gray-50 dark:bg-gray-800"}
            >
              <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-center">
                <div className="text-2xl font-semibold" style={{ fontFamily: '"Noto Sans Devanagari", "Mangal", "Nirmala UI", sans-serif' }}>
                  {row.sign}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  {row.signTransliteration}
                </div>
              </td>
              <td className="border border-gray-300 dark:border-gray-600 px-3 py-2">
                <div className="text-xl" style={{ fontFamily: '"Noto Sans Devanagari", "Mangal", "Nirmala UI", sans-serif' }}>
                  {row.word}
                </div>
                <div className="text-base italic text-gray-500 dark:text-gray-400 mt-0.5">
                  {row.transliteration}
                </div>
              </td>
              <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-700 dark:text-gray-300">
                {row.meaning}
              </td>
              <td className="border border-gray-300 dark:border-gray-600 px-3 py-2">
                <div style={{ fontFamily: '"Noto Sans Devanagari", "Mangal", "Nirmala UI", sans-serif' }}>
                  {row.sentence}
                </div>
                <div className="text-base italic text-gray-500 dark:text-gray-400 mt-0.5">
                  {row.sentenceTransliteration}
                </div>
              </td>
              <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-600 dark:text-gray-400">
                {row.sentenceMeaning}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
