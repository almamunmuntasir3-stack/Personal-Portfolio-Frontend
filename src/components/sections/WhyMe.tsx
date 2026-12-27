"use client";

import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/components/ui/Reveal";
import { valueCards } from "@/data/content";

const checklist = [
  "Direct communication — you talk to the person building your site",
  "Honest timelines and clear pricing conversations upfront",
  "Your feedback welcomed at every stage, not just at the end",
  "Handover with documentation, so you are never locked in",
];

export function WhyMe() {
  return (
    <section id="why-me" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Work With Me"
          title="A developer you can"
          highlight="rely on"
          description="Skills get you a website. Care, communication, and clean engineering get you one that keeps working for your business."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {valueCards.map((card) => (
            <motion.li key={card.title} variants={staggerItem}>
              <article className="group h-full rounded-[1.6rem] border border-stone-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-soft dark:border-stone-800 dark:bg-stone-900/60 dark:hover:border-brand-500/50">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-amber-400 group-hover:text-white dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-500/30">
                  <card.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-stone-900 dark:text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">{card.description}</p>
              </article>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-10 grid items-center gap-8 rounded-[2rem] border border-brand-200/70 bg-gradient-to-br from-brand-50 via-white to-amber-50 p-8 shadow-sm sm:p-10 lg:grid-cols-[1.4fr_1fr] dark:border-brand-500/25 dark:from-brand-500/10 dark:via-stone-900 dark:to-stone-900">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
              Working together, without the headaches
            </h3>
            <ul className="mt-5 space-y-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.95rem] text-stone-700 dark:text-stone-200">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:text-right">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-7 py-3.5 font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5"
            >
              Let&apos;s Talk About Your Project
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">Tell me what you&apos;re building — no pressure, no obligation.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
