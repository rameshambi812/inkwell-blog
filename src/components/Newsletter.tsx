"use client";

import { FormEvent, useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("success");
    setEmail("");
  }

  return (
    <section className="rounded-2xl border border-ink-200 bg-gradient-to-br from-ink-100/80 to-white p-8 dark:border-ink-800 dark:from-ink-900/60 dark:to-ink-950 md:p-10">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Newsletter</p>
      <h2 className="mt-2 font-display text-2xl text-ink-900 dark:text-ink-50 md:text-3xl">
        One thoughtful essay per week
      </h2>
      <p className="mt-2 max-w-md text-sm text-ink-600 dark:text-ink-400">
        No spam, no growth hacks — just writing worth your time.
      </p>

      {status === "success" ? (
        <p className="mt-6 text-sm text-accent" role="status">
          You&apos;re on the list. Welcome aboard.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm text-ink-900 outline-none ring-accent/30 placeholder:text-ink-400 focus:ring-2 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100"
          />
          <button
            type="submit"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition hover:bg-accent-dark"
          >
            Subscribe
          </button>
        </form>
      )}
    </section>
  );
}
