import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllPosts,
  getPostBySlug,
  getPostSlugs,
  markdownToHtml,
} from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const html = await markdownToHtml(post.content);
  const related = getAllPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-20">
      <Link
        href="/blog"
        className="text-sm text-ink-500 transition hover:text-accent dark:text-ink-400"
      >
        ← All articles
      </Link>

      <header className="mt-8 border-b border-ink-200 pb-10 dark:border-ink-800">
        <div className="flex flex-wrap gap-2 text-xs uppercase tracking-wider text-ink-400">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{post.readingTime}</span>
          <span aria-hidden>·</span>
          <span>{post.author}</span>
        </div>
        <h1 className="mt-4 font-display text-4xl leading-tight text-ink-900 dark:text-ink-50 md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-ink-600 dark:text-ink-400">{post.excerpt}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag.toLowerCase())}`}
              className="rounded-full bg-ink-100 px-3 py-1 text-xs text-ink-600 transition hover:bg-accent/10 hover:text-accent dark:bg-ink-800 dark:text-ink-300"
            >
              {tag}
            </Link>
          ))}
        </div>
      </header>

      <div
        className="prose-ink mt-10"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {related.length > 0 && (
        <aside className="mt-16 border-t border-ink-200 pt-10 dark:border-ink-800">
          <h2 className="text-sm font-medium uppercase tracking-wider text-ink-500">
            Continue reading
          </h2>
          <ul className="mt-4 space-y-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="font-display text-lg text-ink-900 transition hover:text-accent dark:text-ink-50"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}
