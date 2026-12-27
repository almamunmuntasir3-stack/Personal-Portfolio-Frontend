import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, ExternalLink, FolderGit2, Pizza, Tag } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — ${project.category} Project`,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${siteConfig.brand}`,
      description: project.tagline,
      url: `${siteConfig.siteUrl}/projects/${project.slug}`,
      images: project.image ? [{ url: project.image, alt: project.imageAlt }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const otherProjects = projects.filter((p) => p.slug !== project.slug);

  return (
    <article className="relative overflow-hidden pt-36 pb-24">
      <div aria-hidden="true" className="bg-grid absolute inset-x-0 top-0 h-[28rem] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-72 w-72 rounded-full bg-brand-400/20 blur-[110px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-stone-600 transition-colors hover:text-brand-600 dark:text-stone-300 dark:hover:text-brand-300"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            Back to all projects
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-wrap items-center gap-2.5 font-mono text-xs font-semibold tracking-wide">
            <span className="rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-3.5 py-1.5 text-white shadow-glow">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
              <Tag className="h-3.5 w-3.5" aria-hidden="true" /> {project.domainLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {project.year}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-stone-950 sm:text-5xl lg:text-6xl dark:text-white">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-stone-600 dark:text-stone-300">{project.tagline}</p>
        </Reveal>

        <Reveal delay={0.16}>
          <figure className="mt-10 overflow-hidden rounded-[2rem] border border-stone-200/80 shadow-soft dark:border-stone-800">
            {project.image ? (
              <div className="relative aspect-[16/9]">
                <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 1024px) 100vw, 960px" className="object-cover" priority />
              </div>
            ) : (
              <div className="flex aspect-[16/9] flex-col items-center justify-center gap-4 bg-gradient-to-br from-brand-600 via-brand-500 to-amber-400 text-white">
                <span className="flex h-24 w-24 items-center justify-center rounded-[1.8rem] bg-white/15 ring-1 ring-white/30 backdrop-blur">
                  <Pizza className="h-12 w-12" aria-hidden="true" />
                </span>
                <span className="font-display text-2xl font-bold">{project.title}</span>
                <span className="rounded-full bg-white/15 px-4 py-1.5 font-mono text-xs tracking-[0.18em] uppercase ring-1 ring-white/25">
                  Screenshot to be added
                </span>
              </div>
            )}
            <figcaption className="bg-white px-6 py-3.5 text-sm text-stone-500 dark:bg-stone-900 dark:text-stone-400">
              {project.imageAlt}
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-white">About this project</h2>
              {project.longDescription.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="leading-relaxed text-stone-700 dark:text-stone-300">
                  {paragraph}
                </p>
              ))}
              {project.highlights.length > 0 && (
                <div>
                  <h3 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                    Visible in the project screenshot
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-stone-700 dark:text-stone-300">
                        <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-brand-500 to-amber-400" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-wrap gap-3 pt-2">
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-3 font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
                  >
                    Visit Live Demo <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-stone-300 px-6 py-3 font-semibold text-stone-500 dark:border-stone-700 dark:text-stone-400" title="Live demo URL will be published here once deployed">
                    Live demo link coming soon
                  </span>
                )}
                {project.sourceUrl ? (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3 font-semibold text-stone-800 transition-colors hover:border-brand-500 hover:text-brand-700 dark:border-stone-700 dark:text-stone-100 dark:hover:border-brand-300"
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" /> View Source
                  </a>
                ) : (
                  <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-stone-300 px-6 py-3 font-semibold text-stone-500 dark:border-stone-700 dark:text-stone-400" title="Source repository will be published here once public">
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" /> Source link coming soon
                  </span>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="rounded-[1.6rem] border border-stone-200/80 bg-white p-7 shadow-sm dark:border-stone-800 dark:bg-stone-900/60">
              <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase dark:text-stone-400">
                Technologies used
              </h2>
              {project.technologies.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded-full bg-brand-50 px-3.5 py-1.5 font-mono text-xs font-medium text-brand-700 ring-1 ring-brand-100 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-500/30">
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">
                  Technology details to be documented from confirmed project information.
                </p>
              )}
              <dl className="mt-7 space-y-3 border-t border-stone-100 pt-6 text-sm dark:border-stone-800">
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">Domain</dt>
                  <dd className="font-semibold text-stone-900 dark:text-white">{project.domainLabel}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">Category</dt>
                  <dd className="font-semibold text-stone-900 dark:text-white">{project.category}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">Status</dt>
                  <dd className="font-semibold text-stone-900 dark:text-white">Case study in progress</dd>
                </div>
              </dl>
              <Link
                href="/#contact"
                className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600 dark:bg-white dark:text-stone-950 dark:hover:bg-brand-500 dark:hover:text-white"
              >
                Start a similar project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </aside>
          </Reveal>
        </div>

        {otherProjects.length > 0 && (
          <Reveal delay={0.1}>
            <nav aria-label="More projects" className="mt-20 border-t border-stone-200/80 pt-10 dark:border-stone-800">
              <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase dark:text-stone-400">
                More projects
              </h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {otherProjects.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/projects/${other.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-3xl border border-stone-200/80 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft dark:border-stone-800 dark:bg-stone-900/60 dark:hover:border-brand-500/50"
                    >
                      <span>
                        <span className="block font-display text-lg font-bold text-stone-900 dark:text-white">{other.title}</span>
                        <span className="block text-sm text-stone-500 dark:text-stone-400">{other.tagline}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 dark:text-brand-400" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        )}
      </div>
    </article>
  );
}
