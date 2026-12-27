"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/components/ui/Reveal";
import { skillCategories } from "@/data/skills";

const marqueeItems = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Python",
  "Git",
  "GitHub",
  "Figma",
  "Firebase",
  "VS Code",
  "Responsive Design",
  "Semantic HTML",
  "Clean Code",
];

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-brand-300/20 blur-[120px] dark:bg-brand-500/10"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title="Tools I build"
          highlight="with every day"
          description="An honest picture of my current toolkit — the languages and platforms I genuinely work with. This list grows as I learn and ship."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 md:grid-cols-2"
        >
          {skillCategories.map((category) => (
            <motion.article
              key={category.id}
              variants={staggerItem}
              className="group rounded-[1.75rem] border border-stone-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft sm:p-8 dark:border-stone-800 dark:bg-stone-900/60 dark:hover:border-brand-500/50"
            >
              <header className="flex items-start gap-4">
                <span className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-amber-400 p-3 text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                  <category.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-stone-900 dark:text-white">{category.title}</h3>
                  <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{category.description}</p>
                </div>
              </header>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    title={skill.note}
                    className="inline-flex cursor-default items-center gap-2 rounded-full border border-stone-200 bg-cream px-3.5 py-2 text-sm font-medium text-stone-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700 hover:shadow-glow dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-brand-500/60 dark:hover:bg-brand-500/10 dark:hover:text-brand-300"
                  >
                    <skill.icon className="h-4 w-4 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>

        <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-stone-500 dark:text-stone-400">
          <Sparkles className="h-4 w-4 text-brand-500" aria-hidden="true" />
          No percentages, no exaggeration — just the technologies I actually build with.
        </p>
      </div>

      {/* Rolling technology marquee */}
      <div
        aria-hidden="true"
        className="relative mt-14 overflow-hidden border-y border-stone-200/70 py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] dark:border-stone-800/80"
      >
        <div className="animate-marquee flex w-max items-center gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-10 font-mono text-sm font-semibold tracking-wide whitespace-nowrap text-stone-400 dark:text-stone-500">
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
