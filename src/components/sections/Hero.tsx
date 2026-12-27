"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Code2, Download, Sparkles, Terminal } from "lucide-react";
import { siteConfig, currentAvailability } from "@/data/site";
import { cn } from "@/lib/utils";
import { SocialLinks } from "@/components/ui/SocialLinks";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease },
});

function GlowOrbs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <motion.div
        animate={{ y: [0, -24, 0], x: [0, 14, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 right-[8%] h-96 w-96 rounded-full bg-brand-400/25 blur-[110px] dark:bg-brand-500/15"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-8rem] left-[-4%] h-80 w-80 rounded-full bg-amber-300/30 blur-[100px] dark:bg-amber-500/10"
      />
    </div>
  );
}

function CodeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: -3 }}
      transition={{ duration: 0.8, delay: 0.85, ease }}
      className="absolute -bottom-8 -left-4 z-20 hidden w-60 rounded-2xl border border-stone-200/80 bg-white/90 shadow-soft backdrop-blur-md sm:block lg:-left-14 dark:border-stone-700/60 dark:bg-stone-900/90"
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-stone-100 px-4 py-2.5 dark:border-stone-800">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-2 font-mono text-[0.65rem] text-stone-400">developer.js</span>
      </div>
      <pre className="overflow-hidden px-4 py-3 font-mono text-[0.7rem] leading-relaxed">
        <code>
          <span className="text-violet-500 dark:text-violet-400">const</span>{" "}
          <span className="text-stone-700 dark:text-stone-200">developer</span>{" "}
          <span className="text-stone-400">=</span> <span className="text-stone-400">{"{"}</span>
          {"\n"}
          {"  "}
          <span className="text-brand-600 dark:text-brand-400">name</span>
          <span className="text-stone-400">:</span>{" "}
          <span className="text-emerald-600 dark:text-emerald-400">&apos;Muntasir&apos;</span>
          <span className="text-stone-400">,</span>
          {"\n"}
          {"  "}
          <span className="text-brand-600 dark:text-brand-400">role</span>
          <span className="text-stone-400">:</span>{" "}
          <span className="text-emerald-600 dark:text-emerald-400">&apos;Full-Stack&apos;</span>
          <span className="text-stone-400">,</span>
          {"\n"}
          {"  "}
          <span className="text-brand-600 dark:text-brand-400">hireable</span>
          <span className="text-stone-400">:</span>{" "}
          <span className="font-semibold text-brand-600 dark:text-brand-400">true</span>
          {"\n"}
          <span className="text-stone-400">{"}"}</span>
          <span className="text-stone-400">;</span>
        </code>
      </pre>
    </motion.div>
  );
}

export function Hero() {
  // Subtle scroll parallax on the portrait card — disabled entirely for
  // visitors who prefer reduced motion.
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 700], [0, 44]);

  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
      <GlowOrbs />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        {/* Copy */}
        <div className="max-w-2xl">
          <motion.div {...fadeUp(0.1)}>
            <span
              className="inline-flex items-center gap-2.5 rounded-full border border-brand-200 bg-brand-50/80 py-1.5 pr-4 pl-2.5 text-sm font-medium text-brand-800 backdrop-blur dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-200"
              role="status"
              aria-label={`Availability: ${currentAvailability.label}`}
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                {currentAvailability.pulse && (
                  <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", currentAvailability.dotClass)} />
                )}
                <span className={cn("relative inline-flex h-2.5 w-2.5 rounded-full", currentAvailability.dotClass)} />
              </span>
              {currentAvailability.label}
            </span>
          </motion.div>

          <motion.p {...fadeUp(0.2)} className="mt-7 flex items-center gap-2 font-mono text-sm font-semibold tracking-wide text-brand-600 sm:text-base dark:text-brand-400">
            <Terminal className="h-4 w-4" aria-hidden="true" />
            Hi, I&apos;m Muntasir Al Mamun
          </motion.p>

          <motion.h1
            {...fadeUp(0.3)}
            className="mt-4 font-display text-[2.6rem] leading-[1.05] font-bold tracking-tight text-stone-950 sm:text-6xl lg:text-[4.2rem] dark:text-white"
          >
            Crafting{" "}
            <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-amber-400 bg-clip-text text-transparent">
              Beautiful Websites
            </span>{" "}
            With Modern Technology.
          </motion.h1>

          <motion.p {...fadeUp(0.42)} className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600 dark:text-stone-300">
            {siteConfig.intro} I design and build fast, responsive websites that help businesses and individuals
            stand out online.
          </motion.p>

          <motion.div {...fadeUp(0.54)} className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-7 py-3.5 text-base font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_-8px_rgb(249_115_22/0.65)]"
            >
              Explore My Work
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/70 px-7 py-3.5 text-base font-semibold text-stone-900 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 dark:border-stone-700 dark:bg-stone-900/70 dark:text-white dark:hover:border-brand-400 dark:hover:text-brand-300"
            >
              Hire Me
            </Link>
            <a
              href={siteConfig.cvPath}
              download
              className="group inline-flex items-center gap-2 px-2 py-3 text-base font-semibold text-stone-700 transition-colors hover:text-brand-600 dark:text-stone-200 dark:hover:text-brand-300"
            >
              <Download className="h-5 w-5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              Download CV
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.66)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <SocialLinks />
            <span aria-hidden="true" className="hidden h-8 w-px bg-stone-200 sm:block dark:bg-stone-800" />
            <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
              HTML · CSS · JavaScript · Python
            </p>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-brand-500/25 via-amber-300/20 to-transparent blur-2xl"
          />
          <motion.div
            style={reduceMotion ? undefined : { y: portraitY }}
            className="relative overflow-hidden rounded-[2.2rem] rounded-tl-[6rem] border border-stone-200/70 bg-gradient-to-b from-brand-50 via-white to-amber-50 shadow-soft dark:border-stone-800 dark:from-stone-900 dark:via-stone-900 dark:to-brand-950"
          >
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
            {/* Transparent cutout derived from Muntasir's supplied photo in elements/
                (background removed; original untouched). Presented on a soft warm glow
                with a ground shadow so he appears to stand in the card. */}
            <div className="relative aspect-[4/4.6] sm:aspect-[4/4.2]">
              <div
                aria-hidden="true"
                className="absolute top-[14%] left-1/2 h-[74%] w-[78%] -translate-x-1/2 rounded-full bg-gradient-to-tr from-brand-300/60 via-amber-200/50 to-brand-100/20 blur-2xl dark:from-brand-500/25 dark:via-brand-400/15 dark:to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-[3%] left-1/2 h-8 w-[62%] -translate-x-1/2 rounded-[100%] bg-stone-900/20 blur-lg dark:bg-black/50"
              />
              <Image
                src={siteConfig.profileImage}
                alt="Portrait of Muntasir Al Mamun, Full Stack Web Developer"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-contain object-bottom drop-shadow-[0_22px_26px_rgba(28,25,23,0.28)]"
              />
            </div>
            <div className="relative flex items-center justify-between px-6 py-4">
              <div>
                <p className="font-display text-base font-bold text-stone-900 dark:text-white">{siteConfig.name}</p>
                <p className="text-sm text-stone-500 dark:text-stone-400">{siteConfig.title}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100 dark:bg-brand-500/15 dark:text-brand-300 dark:ring-brand-500/30">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" /> &lt;/&gt;
              </span>
            </div>
          </motion.div>

          <CodeCard />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05, ease }}
            className="absolute -top-5 -right-2 z-20 sm:-right-5"
            aria-hidden="true"
          >
            <div className="animate-floaty flex items-center gap-2.5 rounded-2xl border border-stone-200/80 bg-white/90 px-4 py-3 shadow-soft backdrop-blur-md dark:border-stone-700/60 dark:bg-stone-900/90">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-amber-400 text-white">
                <Sparkles className="h-4.5 w-4.5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-bold text-stone-900 dark:text-white">Modern &amp; Responsive</span>
                <span className="block text-[0.7rem] text-stone-500 dark:text-stone-400">Clean code, every time</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
