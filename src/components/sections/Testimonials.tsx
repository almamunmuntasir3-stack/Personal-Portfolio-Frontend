import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Testimonials are read from data/testimonials.ts once authentic client
 * quotes are available. Until then this honest empty state is shown —
 * no invented clients, quotes, or ratings.
 */
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section id="testimonials" className="relative bg-cream/60 py-24 sm:py-32 dark:bg-stone-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Kind words from"
          highlight="clients"
          description="Real feedback from real projects. This space is reserved for authentic client stories."
        />

        {hasTestimonials ? (
          <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={t.name}>
                <Reveal delay={i * 0.08} className="h-full">
                <figure className="flex h-full flex-col rounded-[1.6rem] border border-stone-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft dark:border-stone-800 dark:bg-stone-900 dark:hover:border-brand-500/50">
                  <Quote className="h-8 w-8 text-brand-500" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-stone-700 dark:text-stone-200">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-6">
                    <p className="font-display font-bold text-stone-900 dark:text-white">{t.name}</p>
                    <p className="text-sm text-stone-500 dark:text-stone-400">
                      {t.role}
                      {t.company ? ` · ${t.company}` : ""}
                    </p>
                  </figcaption>
                </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal className="mx-auto mt-16 max-w-2xl">
            <div className="relative overflow-hidden rounded-[2rem] border border-dashed border-brand-300 bg-white/70 px-8 py-12 text-center shadow-sm dark:border-brand-500/40 dark:bg-stone-900/60">
              <span
                aria-hidden="true"
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-amber-400 text-white shadow-glow"
              >
                <Quote className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-stone-900 dark:text-white">
                Client stories coming soon
              </h3>
              <p className="mx-auto mt-3 max-w-md text-stone-600 dark:text-stone-300">
                I&apos;m currently building my first client projects, and their honest words will live right here — no
                stock quotes, no invented names.
              </p>
              <Link
                href="#contact"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-3 font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5"
              >
                Become a success story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
