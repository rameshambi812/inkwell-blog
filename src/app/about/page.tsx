import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Inkwell Journal.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
      <h1 className="font-display text-4xl text-ink-900 dark:text-ink-50 md:text-5xl">
        About Inkwell
      </h1>
      <div className="prose-ink mt-10 space-y-6 text-lg text-ink-700 dark:text-ink-300">
        <p>
          Inkwell is a personal journal about the overlap between thoughtful
          engineering and the slower crafts of writing, design, and attention.
        </p>
        <p>
          Each essay here is written to be useful months later — not just
          timely. That means fewer hot takes and more durable frameworks you can
          apply on Monday morning.
        </p>
        <p>
          This site is built with Next.js, Markdown, and Tailwind CSS. Posts live
          in <code className="text-sm">content/posts</code> as plain Markdown
          files, so you own your words and your stack.
        </p>
      </div>

      <div className="mt-12 rounded-2xl border border-ink-200 bg-ink-100/50 p-8 dark:border-ink-800 dark:bg-ink-900/40">
        <h2 className="font-display text-xl text-ink-900 dark:text-ink-50">
          Start writing
        </h2>
        <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">
          Add a new <code>.md</code> file in{" "}
          <code>content/posts/your-slug.md</code> with frontmatter for title,
          date, excerpt, author, and tags.
        </p>
        <Link
          href="/blog"
          className="mt-6 inline-block rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition hover:bg-accent-dark"
        >
          Browse articles
        </Link>
      </div>
    </div>
  );
}
