"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/components/ui/Reveal";
import { services } from "@/data/services";

/** Remember the chosen service so the contact form can pre-fill its subject. */
function rememberService(title: string) {
  try {
    window.sessionStorage.setItem("mc-contact-subject", title);
  } catch {
    /* storage unavailable — form simply starts blank */
  }
}

export function Services() {
  return (
    <section id="services" className="relative bg-cream/60 py-24 sm:py-32 dark:bg-stone-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="What I can build"
          highlight="for you"
          description="Focused services for individuals, businesses, and startups — pick starting point below and tell me about your project."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.li key={service.id} variants={staggerItem}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-stone-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-soft dark:border-stone-800 dark:bg-stone-900 dark:hover:border-brand-500/50">
                <span
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-brand-400/0 blur-2xl transition-all duration-500 group-hover:bg-brand-400/25"
                />
                <span className="relative inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-amber-400 p-3 text-white shadow-glow transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <service.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="relative mt-6 font-display text-lg font-bold text-stone-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  {service.description}
                </p>
                <ul className="relative mt-5 space-y-1.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-300">
                      <Check className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#contact"
                  onClick={() => rememberService(service.title)}
                  className="relative mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-600 dark:text-brand-300 dark:hover:text-brand-200"
                  aria-label={`Start a project: ${service.title}`}
                >
                  Start a project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
