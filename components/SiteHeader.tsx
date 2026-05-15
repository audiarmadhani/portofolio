"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:px-4">
      <div className="pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[color-mix(in_oklab,var(--surface)_82%,transparent)] px-4 py-3 shadow-[0_12px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5">
        <Link
          href="#top"
          className="text-sm font-semibold tracking-tight text-white transition-opacity hover:opacity-80"
          onClick={() => setOpen(false)}
        >
          {site.nav.brand}
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">
          {site.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href={site.nav.cta.href}
            className="inline-flex items-center rounded-full bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_var(--accent-glow)] transition-transform hover:scale-[1.02]"
          >
            {site.nav.cta.label}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
          </div>
        </button>
      </div>

      {open ? (
        <div className="pointer-events-auto absolute left-3 right-3 top-[calc(100%+0.5rem)] rounded-2xl border border-white/10 bg-[color-mix(in_oklab,var(--surface)_95%,transparent)] p-4 shadow-2xl backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-3 text-sm text-zinc-200">
            {site.nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-2 py-2 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={site.nav.cta.href}
              className="mt-1 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] px-4 py-2 text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              {site.nav.cta.label}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
