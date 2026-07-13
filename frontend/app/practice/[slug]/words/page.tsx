import { notFound } from "next/navigation";
import Link from "next/link";
import { ALL_LETTERS, getLetterBySlug } from "@/lib/letters";
import { WORDS_BY_SLUG } from "@/lib/wordsData";
import WordsTable from "@/app/components/WordsTable";

export function generateStaticParams() {
  return ALL_LETTERS.map((l) => ({ slug: l.slug }));
}

export default async function WordsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const letter = getLetterBySlug(slug);
  if (!letter) notFound();

  const wordsEntries = WORDS_BY_SLUG[slug] ?? null;
  if (!wordsEntries) notFound();

  return (
    <div className="max-w-[820px] mx-auto px-4 py-6">
      <div className="mb-4 flex items-center gap-4">
        <Link
          href={`/practice/${slug}`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          ← Back to Practice Sheet
        </Link>
      </div>
      <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-1">
        {letter.practiceTitle}
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        {letter.practiceSubtitle}
      </p>
      <WordsTable entries={wordsEntries} />
    </div>
  );
}
