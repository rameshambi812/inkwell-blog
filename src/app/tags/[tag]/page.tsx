import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/PostCard";
import { getAllTags, getPostsByTag } from "@/lib/posts";

type Props = { params: Promise<{ tag: string }> };

export async function generateStaticParams() {
  return getAllTags().map((tag) => ({
    tag: tag.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  const posts = getPostsByTag(decoded);
  if (posts.length === 0) return { title: "Tag not found" };
  const label = posts[0].tags.find(
    (t) => t.toLowerCase() === decoded.toLowerCase()
  ) ?? decoded;
  return {
    title: `Tag: ${label}`,
    description: `Articles tagged with ${label}.`,
  };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  const posts = getPostsByTag(decoded);
  if (posts.length === 0) notFound();

  const label =
    posts[0].tags.find((t) => t.toLowerCase() === decoded.toLowerCase()) ??
    decoded;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <Link
        href="/blog"
        className="text-sm text-ink-500 transition hover:text-accent dark:text-ink-400"
      >
        ← All articles
      </Link>
      <h1 className="mt-6 font-display text-4xl text-ink-900 dark:text-ink-50">
        <span className="text-accent">#</span>
        {label}
      </h1>
      <p className="mt-2 text-ink-600 dark:text-ink-400">
        {posts.length} article{posts.length === 1 ? "" : "s"}
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
