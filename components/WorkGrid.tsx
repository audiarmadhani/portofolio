import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";

const gradients = [
  "from-violet-500/45 via-fuchsia-500/35 to-sky-500/35",
  "from-amber-500/45 via-orange-500/35 to-rose-500/35",
  "from-emerald-500/40 via-cyan-500/35 to-blue-600/40",
  "from-indigo-500/45 via-violet-600/35 to-pink-500/35",
  "from-sky-500/40 via-indigo-500/35 to-violet-600/40",
  "from-fuchsia-500/40 via-purple-600/35 to-blue-500/35",
];

export function WorkGrid() {
  return (
    <section
      id="work"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6 sm:py-24"
    >
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {site.workSection?.heading ?? "Selected work"}
            </h2>
            {site.workSection?.subline ? (
              <p className="mt-2 max-w-xl text-[var(--muted)]">
                {site.workSection.subline}
              </p>
            ) : null}
          </div>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {site.projects.map((project, i) => {
          const grad = gradients[i % gradients.length];
          const inner = (
            <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] shadow-[0_20px_80px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1 hover:border-white/15">
              <div className="relative aspect-[16/11] overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${grad} opacity-90`}
                />
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover mix-blend-luminosity transition-transform duration-500 group-hover:scale-105 group-hover:mix-blend-normal"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-sm font-medium text-white/85">
                    {project.title}
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              </div>
              <div className="space-y-1 px-5 py-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <span className="text-xs font-medium text-zinc-400">
                    {project.year}
                  </span>
                </div>
                <p className="text-sm text-[var(--muted)]">{project.category}</p>
              </div>
            </article>
          );

          return (
            <Reveal key={project.title + project.year} delay={0.06 * i}>
              {project.href ? (
                <Link href={project.href} target="_blank" rel="noreferrer" className="block">
                  {inner}
                </Link>
              ) : (
                inner
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
