import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function PostCard({
  post,
  featured = false,
}: {
  post: PostMeta;
  featured?: boolean;
}) {
  return (
    <article
      className={`group animate-fade-up opacity-0 ${
        featured ? "md:col-span-2" : ""
      }`}
      style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
    >
      <Link
        href={`/blog/${post.slug}`}
        className={`flex h-full flex-col rounded-2xl border border-ink-200 bg-white p-6 transition hover:border-accent/40 hover:shadow-lg hover:shadow-ink-900/5 dark:border-ink-800 dark:bg-ink-900/40 dark:hover:border-accent/30 dark:hover:shadow-black/20 ${
          featured ? "md:p-8" : ""
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-ink-400 dark:text-ink-500">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{post.readingTime}</span>
        </div>

        <h2
          className={`font-display text-ink-900 transition group-hover:text-accent dark:text-ink-50 dark:group-hover:text-accent-light ${
            featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
          }`}
        >
          {post.title}
        </h2>

        <p
          className={`mt-3 flex-1 text-ink-600 dark:text-ink-400 ${
            featured ? "text-base md:text-lg" : "text-sm"
          }`}
        >
          {post.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-ink-100 px-2.5 py-0.5 text-xs text-ink-600 dark:bg-ink-800 dark:text-ink-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </article>
  );
}
