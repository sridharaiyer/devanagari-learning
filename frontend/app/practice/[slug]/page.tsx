import { notFound } from "next/navigation";
import { ALL_LETTERS, getLetterBySlug } from "@/lib/letters";
import { WORDS_BY_SLUG } from "@/lib/wordsData";
import PracticeSheet from "@/app/components/PracticeSheet";

export function generateStaticParams() {
  return ALL_LETTERS.map((l) => ({ slug: l.slug }));
}

export default async function PracticePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const letter = getLetterBySlug(slug);
  if (!letter) notFound();

  const hasWords = Boolean(WORDS_BY_SLUG[slug]);

  return (
    <PracticeSheet
      practiceTitle={letter.practiceTitle}
      practiceSubtitle={letter.practiceSubtitle}
      row1={letter.row1}
      row2={letter.row2}
      columns={letter.category === "vowel" ? 8 : 7}
      slug={letter.slug}
      category={letter.category}
      roman={letter.roman}
      hasWords={hasWords}
    />
  );
}
