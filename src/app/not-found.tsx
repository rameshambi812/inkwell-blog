import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-6 py-32 text-center">
      <p className="text-6xl font-display text-ink-300 dark:text-ink-700">404</p>
      <h1 className="mt-4 font-display text-2xl text-ink-900 dark:text-ink-50">
        Page not found
      </h1>
      <p className="mt-2 text-ink-600 dark:text-ink-400">
        This page may have moved or never existed.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-ink-900 px-6 py-2.5 text-sm text-ink-50 dark:bg-ink-100 dark:text-ink-900"
      >
        Back home
      </Link>
    </div>
  );
}
