"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { site } from "@/content/site";
import { ParallaxBlob } from "@/components/ParallaxBlob";

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yWord = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [48, -320],
  );
  const scaleWord = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [1, 1] : [1, 1.12],
  );
  const opacityWord = useTransform(scrollYProgress, [0, 0.55], [0.28, 0]);
  const yForeground = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [0, 110],
  );
  const yPortrait = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [-36, 160],
  );

  const initials = site.hero.name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[90vh] items-center overflow-hidden pt-28 pb-24 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <ParallaxBlob
          scrollTargetRef={ref}
          inputSpan={0.85}
          className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.45),transparent_65%)] blur-3xl"
          range={140}
        />
        <ParallaxBlob
          scrollTargetRef={ref}
          inputSpan={0.85}
          className="absolute right-[-10%] top-1/3 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.35),transparent_70%)] blur-3xl"
          range={-120}
        />
        <ParallaxBlob
          scrollTargetRef={ref}
          inputSpan={0.85}
          className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.25),transparent_70%)] blur-3xl"
          range={100}
        />
      </div>

      <motion.div
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 flex justify-center"
        style={{ y: yWord, opacity: opacityWord, scale: scaleWord }}
        aria-hidden
      >
        <span className="select-none text-[clamp(4rem,18vw,14rem)] font-black uppercase leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.16)]">
          {site.hero.backgroundWord}
        </span>
      </motion.div>

      <motion.div
        style={{ y: yForeground }}
        className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16"
      >
        <div className="relative z-10 flex-1 space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
            {site.hero.greeting}
          </p>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {site.hero.name}
            </h1>
            <p className="text-lg text-[var(--muted)] sm:text-xl">
              {site.hero.title}
            </p>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {site.hero.tagline}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={site.hero.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_40px_var(--accent-glow)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
            >
              {site.hero.primaryCta.label}
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
            <Link
              href={site.hero.secondaryCta.href}
              className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-white/10"
            >
              {site.hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 justify-center lg:justify-end">
          <motion.div
            style={{ y: yPortrait }}
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 shadow-[0_20px_80px_rgba(0,0,0,0.55)] sm:max-w-[380px]"
          >
            {site.hero.heroImage ? (
              <Image
                src={site.hero.heroImage}
                alt={site.hero.heroImageAlt ?? site.hero.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 80vw, 380px"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-600/40 via-slate-900 to-sky-600/30 text-5xl font-bold text-white/90">
                {initials}
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
