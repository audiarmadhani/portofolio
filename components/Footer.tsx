"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { SocialGlyph } from "@/components/SocialGlyph";

export function Footer() {
  const mailto = `mailto:${site.contact.email}`;

  return (
    <footer
      id="contact"
      className="scroll-mt-28 border-t border-white/5 bg-gradient-to-b from-black/40 to-black py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {site.contact.headline}
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-[var(--muted)]">
                {site.contact.subline}
              </p>
              <div className="pt-4">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href={mailto}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_40px_var(--accent-glow)] transition-shadow hover:shadow-[0_0_56px_var(--accent-glow)]"
                  >
                    {site.contact.ctaLabel}
                    <span aria-hidden>↗</span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-sm font-medium text-zinc-300">Connect</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {site.socials.map((s) => (
                  <Link
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
                  >
                    <SocialGlyph icon={s.icon} />
                  </Link>
                ))}
              </div>
              <p className="mt-6 text-xs text-zinc-500">
                © {new Date().getFullYear()} {site.hero.name}. All rights reserved.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
