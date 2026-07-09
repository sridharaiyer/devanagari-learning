import Link from "next/link";

export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="max-w-2xl mx-auto">
        <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold uppercase tracking-widest rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
          संस्कृतम्
        </span>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-5">
          Learn{" "}
          <span className="text-indigo-600 dark:text-indigo-400">Sanskrit</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          Master the Devanagari script — explore the alphabet, practise writing each letter, and build a foundation in Samskritham.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/varnamala"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 dark:hover:bg-indigo-500 transition-colors shadow-sm"
          >
            Learn Devanagari →
          </Link>
        </div>
      </div>
    </section>
  );
}
