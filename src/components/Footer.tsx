import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-ink-200 dark:border-ink-800">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl text-ink-900 dark:text-ink-50">Inkwell</p>
            <p className="mt-2 max-w-sm text-sm text-ink-500 dark:text-ink-400">
              Stories on craft, code, and the quiet art of building things that last.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-ink-500 dark:text-ink-400">
            <Link href="/blog" className="link-underline hover:text-accent">
              All articles
            </Link>
            <Link href="/about" className="link-underline hover:text-accent">
              About
            </Link>
            <a
              href="https://github.com"
              className="link-underline hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
        <p className="mt-10 text-xs text-ink-400 dark:text-ink-600">
          © {year} Inkwell Journal. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
