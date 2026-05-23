import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Articles",
  description: "All essays from Inkwell Journal.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl text-ink-900 dark:text-ink-50 md:text-5xl">
          Articles
        </h1>
        <p className="mt-4 text-lg text-ink-600 dark:text-ink-400">
          Long-form notes on craft, engineering, and the habits behind durable
          work.
        </p>
      </header>

      {tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag.toLowerCase())}`}
              className="rounded-full border border-ink-200 px-3 py-1 text-xs text-ink-600 transition hover:border-accent hover:text-accent dark:border-ink-700 dark:text-ink-400"
            >
              {tag}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
