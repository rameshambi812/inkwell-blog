import Link from "next/link";
import { Newsletter } from "@/components/Newsletter";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const posts = getAllPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured?.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-200 dark:border-ink-800">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="animate-fade-in text-xs font-medium uppercase tracking-[0.25em] text-accent opacity-0">
            Inkwell Journal
          </p>
          <h1
            className="animate-fade-up mt-4 max-w-3xl font-display text-4xl leading-[1.1] text-ink-900 opacity-0 dark:text-ink-50 md:text-6xl lg:text-7xl"
            style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}
          >
            Ideas worth sitting with
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-xl text-lg text-ink-600 opacity-0 dark:text-ink-400 md:text-xl"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            Essays on building software, cultivating focus, and making work that
            outlasts the sprint.
          </p>
          <div
            className="animate-fade-up mt-10 flex flex-wrap gap-4 opacity-0"
            style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}
          >
            <Link
              href="/blog"
              className="rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-ink-50 transition hover:bg-accent dark:bg-ink-100 dark:text-ink-900 dark:hover:bg-accent-light dark:hover:text-white"
            >
              Read articles
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-ink-300 px-6 py-3 text-sm font-medium text-ink-700 transition hover:border-accent hover:text-accent dark:border-ink-600 dark:text-ink-300"
            >
              About this journal
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl text-ink-900 dark:text-ink-50 md:text-3xl">
              Latest writing
            </h2>
            <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
              {posts.length} essays and counting
            </p>
          </div>
          <Link
            href="/blog"
            className="hidden text-sm text-accent link-underline sm:inline"
          >
            View all
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featured && <PostCard post={featured} featured />}
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/blog" className="text-sm text-accent link-underline">
            View all articles
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <Newsletter />
      </section>
    </>
  );
}
