import Link from "next/link";
import { ArrowRight, CheckCircle2, Download, FileText } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";
import { skillCategories } from "@/data/skills";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

const contents = [
  "Professional summary and headline skills",
  "Tools & platforms I work with daily",
  "Services available for hire",
  "Verified projects with live links",
];

/**
 * Resume section. The downloadable file is configured in data/site.ts
 * (`cvPath`) — replace frontend/public/Muntasir-Al-Mamun-CV.pdf with a
 * newer real CV and this section (plus the hero button and the terminal
 * `resume` command) picks it up automatically. The preview below renders
 * only facts already used elsewhere on this site.
 */
export function ResumeSection() {
  const languageSkills = skillCategories[0]?.skills ?? [];
  const toolSkills = skillCategories[3]?.skills ?? [];

  return (
    <section id="resume" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-brand-300/20 blur-[120px] dark:bg-brand-500/10"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume / CV"
          title="Take my resume"
          highlight="with you"
          description="A clean one-page CV summarising my skills, services and verified work — ready to download and share."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* Document preview */}
          <Reveal from="left">
            <div className="group relative mx-auto max-w-md lg:mx-0">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-400/35 via-transparent to-amber-300/30 opacity-70 blur-xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <article
                aria-label="Resume preview"
                className="relative rotate-[-1.2deg] overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft transition-transform duration-500 group-hover:rotate-0 dark:border-stone-800 dark:bg-stone-900"
              >
                <div className="h-2 bg-gradient-to-r from-brand-600 via-brand-500 to-amber-400" aria-hidden="true" />
                <div className="p-7 sm:p-8">
                  <header className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
                        {siteConfig.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs font-semibold tracking-[0.18em] text-brand-600 uppercase dark:text-brand-400">
                        {siteConfig.title}
                      </p>
                    </div>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-500/30">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </header>

                  <p className="mt-5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">{siteConfig.intro}</p>

                  <h4 className="mt-6 font-mono text-[0.7rem] font-semibold tracking-[0.2em] text-stone-400 uppercase">
                    Programming Languages
                  </h4>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {languageSkills.map((s) => (
                      <li key={s.name} className="rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-200">
                        {s.name}
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-5 font-mono text-[0.7rem] font-semibold tracking-[0.2em] text-stone-400 uppercase">
                    Tools &amp; Platforms
                  </h4>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {toolSkills.map((s) => (
                      <li key={s.name} className="rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-200">
                        {s.name}
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-5 font-mono text-[0.7rem] font-semibold tracking-[0.2em] text-stone-400 uppercase">
                    Selected Work
                  </h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {projects.slice(0, 3).map((p) => (
                      <li key={p.slug} className="flex items-baseline justify-between gap-3 text-sm">
                        <span className="font-semibold text-stone-800 dark:text-stone-100">{p.title}</span>
                        <span className="truncate font-mono text-xs text-stone-400">{p.domainLabel}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </Reveal>

          {/* Copy + CTA */}
          <Reveal from="right" delay={0.1}>
            <h3 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-white">
              Everything on this site, in one printable page.
            </h3>
            <p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-300">
              The downloadable CV contains exactly what you&apos;ll find across this portfolio — my headline,
              languages, tools, services and verified projects — and nothing invented beyond it. Save it, share it
              with your team, or attach it to a job application.
            </p>
            <ul className="mt-6 space-y-3">
              {contents.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-stone-700 dark:text-stone-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-stone-500 dark:text-stone-400">
              Services covered: {services.map((s) => s.title).join(" · ")}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={siteConfig.cvPath}
                download
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-7 py-3.5 font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_-8px_rgb(249_115_22/0.65)]"
                aria-label="Download Muntasir Al Mamun's resume as a PDF"
              >
                <Download className="h-5 w-5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                Download Resume
              </a>
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/70 px-7 py-3.5 font-semibold text-stone-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 dark:border-stone-700 dark:bg-stone-900/70 dark:text-white dark:hover:border-brand-400 dark:hover:text-brand-300"
              >
                See the Work First
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
