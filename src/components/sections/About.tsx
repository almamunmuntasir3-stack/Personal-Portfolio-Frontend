import { CheckCircle2, GraduationCap, Lightbulb, Rocket, SearchCode } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { skillCategories } from "@/data/skills";
import { services } from "@/data/services";

const values = [
  {
    icon: Rocket,
    title: "Modern & Responsive",
    text: "Websites built mobile-first with today's tools, so they look sharp on every device your visitors use.",
  },
  {
    icon: SearchCode,
    title: "Problem-Solving Mindset",
    text: "Every project starts with the problem — who is it for, what must it achieve — then the cleanest solution.",
  },
  {
    icon: CheckCircle2,
    title: "Commitment to Clean Code",
    text: "Semantic, readable, maintainable code that the next developer (or future me) will thank you for.",
  },
  {
    icon: GraduationCap,
    title: "Always Learning",
    text: "Web technology moves fast. I keep learning, building, and refining my craft with every project.",
  },
];

/** Honest counts derived from the data files — no invented stats. */
const facts = [
  { value: String(skillCategories[0].skills.length), label: "Core programming languages" },
  { value: String(skillCategories[3].skills.length), label: "Tools & platforms in daily use" },
  { value: String(services.length), label: "Services available to hire" },
  { value: "100%", label: "Hand-written, responsive builds" },
];

export function About() {
  return (
    <section id="about" className="relative bg-cream/60 py-24 sm:py-32 dark:bg-stone-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="A developer who cares about"
          highlight="the details"
          description="Good websites are not an accident — they are the result of clear thinking, clean code, and genuine care for the people who will use them."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Story + facts */}
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-stone-700 sm:text-lg dark:text-stone-300">
              <p>
                <strong className="font-semibold text-stone-950 dark:text-white">I&apos;m Muntasir Al Mamun</strong>, a
                Full Stack Web Developer who loves turning ideas into fast, beautiful, and genuinely useful websites.
              </p>
              <p>
                My focus is on modern, responsive applications — the kind that feel effortless on a phone and still
                impress on a widescreen monitor. From the first sketch of a layout to the final line of clean,
                maintainable code, I care about how things look, how they work, and how easy they are to build on.
              </p>
              <p>
                I approach every project with a problem-solving mindset: understand the goal, design around the
                user, then build carefully and test thoroughly. And because the web never stands still, neither do I —
                continuous learning is part of how I work.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft dark:border-stone-800 dark:bg-stone-900 dark:hover:border-brand-500/50"
                >
                  <dt className="order-2 mt-1 block text-sm text-stone-500 dark:text-stone-400">{fact.label}</dt>
                  <dd className="order-1 font-display text-3xl font-bold text-brand-600 dark:text-brand-400">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Values */}
          <div className="grid gap-5 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <article className="group h-full rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-soft dark:border-stone-800 dark:bg-stone-900 dark:hover:border-brand-500/50">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-amber-400 text-white shadow-glow transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <value.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-stone-900 dark:text-white">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">{value.text}</p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.32} className="sm:col-span-2">
              <p className="flex items-start gap-3 rounded-3xl border border-brand-200/70 bg-gradient-to-r from-brand-50 to-amber-50 p-6 text-sm leading-relaxed text-stone-700 dark:border-brand-500/25 dark:from-brand-500/10 dark:to-amber-500/5 dark:text-stone-200">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">My approach, simply:</strong> listen first, design with purpose,
                  build with clean code, test on real screen sizes — then launch something I&apos;d be proud to show
                  anyone.
                </span>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
