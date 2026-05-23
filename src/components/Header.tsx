"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Articles" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-ink-200/80 bg-ink-50/90 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-tight text-ink-900 transition group-hover:text-accent dark:text-ink-50 dark:group-hover:text-accent-light">
            Inkwell
          </span>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-ink-400 sm:inline dark:text-ink-500">
            Journal
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map(({ href, label }) => {
            const active =
              href === "/"
                ? pathname === "/"
                : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-full px-3 py-1.5 text-sm transition sm:px-4 ${
                  active
                    ? "bg-ink-900 text-ink-50 dark:bg-ink-100 dark:text-ink-900"
                    : "text-ink-600 hover:text-accent dark:text-ink-400 dark:hover:text-accent-light"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <div className="ml-2 sm:ml-4">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
