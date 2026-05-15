import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
            {site.about.image ? (
              <Image
                src={site.about.image}
                alt={site.about.imageAlt ?? site.about.heading}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.35),transparent_55%),radial-gradient(circle_at_80%_60%,rgba(56,189,248,0.25),transparent_50%)] text-sm text-zinc-400">
                Add `about.image` in content/site.ts
              </div>
            )}
          </div>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.05}>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {site.about.heading}
            </h2>
          </Reveal>
          <div className="space-y-4 text-base leading-relaxed text-zinc-300">
            {site.about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 + i * 0.05}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {site.stats.map((stat, i) => (
          <Reveal key={stat.label} delay={0.04 * i}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-6 transition-colors hover:border-white/15 hover:bg-white/[0.05]">
              <p className="text-3xl font-semibold text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
