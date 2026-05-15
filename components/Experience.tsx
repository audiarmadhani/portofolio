import Link from "next/link";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  if (!site.experiences.length) return null;

  const heading = site.experienceSection?.heading ?? "Experience";
  const sub = site.experienceSection?.subheading;

  return (
    <section
      id="experience"
      className="scroll-mt-28 border-t border-white/5 bg-black/20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {heading}
            </h2>
            {sub ? (
              <p className="text-base text-[var(--muted)]">{sub}</p>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {site.experiences.map((job, i) => {
            const Card = (
              <article
                className={`group h-full rounded-2xl border border-white/10 bg-[color-mix(in_oklab,var(--surface)_88%,transparent)] p-6 shadow-[0_16px_60px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:-translate-y-1 hover:border-white/15 hover:bg-[color-mix(in_oklab,var(--surface-hover)_90%,transparent)] ${
                  job.href ? "cursor-pointer" : ""
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-violet-300/90">
                  {job.period}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {job.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-300">
                  {job.organization}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  {job.description}
                </p>
                {job.href ? (
                  <p className="mt-4 text-sm font-medium text-violet-300 transition-colors group-hover:text-violet-200">
                    View link →
                  </p>
                ) : null}
              </article>
            );

            return (
              <Reveal key={`${job.organization}-${job.period}`} delay={0.05 * i}>
                {job.href ? (
                  <Link href={job.href} className="block h-full" target="_blank" rel="noreferrer">
                    {Card}
                  </Link>
                ) : (
                  Card
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
