"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Pizza } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, projectCategories, type ProjectCategoryFilter } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Designed placeholder shown until a real PizzaHub screenshot is supplied. */
function ProjectPlaceholder({ title }: { title: string }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder visual for ${title} — screenshot to be added`}
      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-600 via-brand-500 to-amber-400 text-white transition-transform duration-700 group-hover:scale-[1.04]"
    >
      <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 ring-1 ring-white/30 backdrop-blur">
        <Pizza className="h-10 w-10" aria-hidden="true" />
      </span>
      <span className="font-display text-xl font-bold tracking-tight">{title}</span>
      <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[0.65rem] tracking-[0.18em] uppercase ring-1 ring-white/25">
        Screenshot coming soon
      </span>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategoryFilter>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-brand-300/20 blur-[120px] dark:bg-brand-500/10"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected"
          highlight="work"
          description="A look at projects I have designed and built. Each card opens a dedicated case-study page with full details."
        />

        {/* Category filter */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="Filter projects by category">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300",
                filter === category
                  ? "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow"
                  : "border border-stone-200 bg-white text-stone-600 hover:border-brand-400 hover:text-brand-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-brand-500/60 dark:hover:text-brand-300",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-10 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-soft dark:border-stone-800 dark:bg-stone-900 dark:hover:border-brand-500/50">
                  {/* Custom project visual (illustrative artwork, not a screenshot).
                      Deliberately NOT a link, so it cannot be confused with the
                      external Live Demo button below. */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 600px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <ProjectPlaceholder title={project.title} />
                    )}
                    <span className="absolute top-4 left-4 rounded-full bg-stone-950/70 px-3.5 py-1.5 font-mono text-xs font-semibold text-white backdrop-blur">
                      {project.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 font-medium text-stone-500 dark:text-stone-400">{project.tagline}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                      {project.description}
                    </p>
                    {project.technologies.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-stone-200 bg-cream px-3 py-1 font-mono text-xs text-stone-600 dark:border-stone-800 dark:bg-stone-800/60 dark:text-stone-300"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/case inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgb(249_115_22/0.6)]"
                        aria-label={`View the ${project.title} project details page`}
                      >
                        View Project
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/case:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-12 text-center text-sm text-stone-500 dark:text-stone-400">
          More projects are on the way — new case studies will appear here as they ship.
        </p>
      </div>
    </section>
  );
}
