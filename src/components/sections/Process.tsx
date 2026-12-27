"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, staggerContainer, staggerItem } from "@/components/ui/Reveal";
import { processSteps, qualityChecks } from "@/data/content";
import { skillCategories } from "@/data/skills";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const STAGE_LABELS = ["Wireframe", "Design", "Development", "Testing", "Live Website"] as const;

/**
 * Behind-the-scenes toolkit per stage. Names are resolved against the
 * central skills data (skillCategories) so icons/labels stay in sync —
 * only technologies from the supplied skills list are referenced.
 */
const STAGE_TOOLS: string[][] = [
  ["Figma"],
  ["Figma"],
  ["Visual Studio Code", "HTML", "CSS", "JavaScript", "Git"],
  ["GitHub", "Visual Studio Code"],
  ["Git", "GitHub", "Firebase"],
];

const skillByName = new Map(skillCategories.flatMap((c) => c.skills).map((s) => [s.name, s]));

/* ------------------------------------------------------------------ */
/* Transformation stage illustrations (decorative; stage named in text) */
/* ------------------------------------------------------------------ */

function WireframeVisual() {
  return (
    <div className="flex h-full flex-col gap-3" aria-hidden="true">
      <div className="flex items-center gap-2">
        <div className="h-5 w-16 rounded bg-stone-300 dark:bg-stone-600" />
        <div className="ml-auto flex gap-2">
          <div className="h-4 w-12 rounded bg-stone-200 dark:bg-stone-700" />
          <div className="h-4 w-12 rounded bg-stone-200 dark:bg-stone-700" />
          <div className="h-4 w-12 rounded bg-stone-200 dark:bg-stone-700" />
        </div>
      </div>
      <div className="flex flex-1 gap-3">
        <div className="flex flex-1 flex-col justify-center gap-2.5 rounded-xl border-2 border-dashed border-stone-300 p-4 dark:border-stone-600">
          <div className="h-4 w-3/4 rounded bg-stone-300 dark:bg-stone-600" />
          <div className="h-4 w-1/2 rounded bg-stone-300 dark:bg-stone-600" />
          <div className="mt-1 h-3 w-2/3 rounded bg-stone-200 dark:bg-stone-700" />
          <div className="mt-2 h-8 w-28 rounded-lg border-2 border-dashed border-stone-300 dark:border-stone-600" />
        </div>
        <div className="hidden w-2/5 rounded-xl border-2 border-dashed border-stone-300 sm:block dark:border-stone-600" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-xl border-2 border-dashed border-stone-300 p-3 dark:border-stone-600">
            <div className="h-10 rounded-lg bg-stone-200 dark:bg-stone-700" />
            <div className="mt-2 h-2.5 w-4/5 rounded bg-stone-300 dark:bg-stone-600" />
            <div className="mt-1.5 h-2.5 w-3/5 rounded bg-stone-200 dark:bg-stone-700" />
          </div>
        ))}
      </div>
    </div>
  );
}

function DesignVisual() {
  return (
    <div className="flex h-full flex-col gap-3" aria-hidden="true">
      <div className="flex items-center gap-2">
        <div className="h-5 w-16 rounded bg-gradient-to-r from-brand-600 to-amber-400" />
        <div className="ml-auto flex gap-2">
          <div className="h-4 w-12 rounded bg-stone-300 dark:bg-stone-600" />
          <div className="h-4 w-12 rounded bg-stone-300 dark:bg-stone-600" />
          <div className="h-4 w-12 rounded bg-stone-300 dark:bg-stone-600" />
        </div>
      </div>
      <div className="flex flex-1 gap-3">
        <div className="flex flex-1 flex-col justify-center gap-2.5 rounded-xl bg-gradient-to-br from-brand-600 via-brand-500 to-amber-400 p-4">
          <div className="h-4 w-3/4 rounded bg-white/90" />
          <div className="h-4 w-1/2 rounded bg-white/80" />
          <div className="mt-1 h-3 w-2/3 rounded bg-white/60" />
          <div className="mt-2 h-8 w-28 rounded-lg bg-white shadow" />
        </div>
        <div className="hidden w-2/5 rounded-xl bg-gradient-to-br from-amber-200 via-amber-300 to-brand-300 sm:block" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
            <div className="h-10 bg-gradient-to-r from-brand-400 to-amber-300" />
            <div className="p-2.5">
              <div className="h-2.5 w-4/5 rounded bg-stone-300 dark:bg-stone-600" />
              <div className="mt-1.5 h-2.5 w-3/5 rounded bg-stone-200 dark:bg-stone-700" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CodeVisual() {
  const lines: Array<Array<[string, string]>> = [
    [["<header", "text-rose-300"], [" class", "text-stone-300"], ["=\"site-nav\"", "text-amber-300"], [">", "text-rose-300"]],
    [["  <nav", "text-rose-300"], [" aria-label", "text-stone-300"], ["=\"Primary\"", "text-amber-300"], [">…</nav>", "text-rose-300"]],
    [["</header>", "text-rose-300"]],
    [["<main", "text-rose-300"], [" class", "text-stone-300"], ["=\"hero\"", "text-amber-300"], [">", "text-rose-300"]],
    [["  <h1>", "text-rose-300"], ["Crafting Beautiful Websites…", "text-emerald-300"], ["</h1>", "text-rose-300"]],
    [["  <a", "text-rose-300"], [" href", "text-stone-300"], ["=\"#contact\"", "text-amber-300"], [" class", "text-stone-300"], ["=\"btn-primary\"", "text-amber-300"], [">", "text-rose-300"]],
    [["    Hire Me", "text-emerald-300"]],
    [["  </a>", "text-rose-300"]],
    [["</main>", "text-rose-300"]],
  ];
  return (
    <div className="h-full overflow-hidden rounded-xl bg-[#0b0f14] p-4 font-mono text-[0.72rem] leading-relaxed sm:text-xs" aria-hidden="true">
      {lines.map((parts, i) => (
        <p key={i} className="whitespace-pre">
          <span className="mr-3 text-stone-600">{i + 1}</span>
          {parts.map(([text, cls], j) => (
            <span key={j} className={cls}>
              {text}
            </span>
          ))}
        </p>
      ))}
      <p className="mt-2 text-stone-600">
        {"// semantic · responsive · accessible"}
        <span className="ml-2 animate-pulse text-brand-400">▌</span>
      </p>
    </div>
  );
}

function TestingVisual() {
  const checks = ["Mobile layout", "Accessibility & contrast", "Performance pass", "Links & forms verified"];
  return (
    <div className="flex h-full items-center gap-5" aria-hidden="true">
      <ul className="flex-1 space-y-3">
        {checks.map((label) => (
          <li key={label} className="flex items-center gap-2.5 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-900 ring-1 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            {label}
          </li>
        ))}
      </ul>
      <div className="hidden items-end gap-2 sm:flex">
        <div className="h-28 w-14 rounded-lg border-2 border-stone-300 dark:border-stone-600">
          <div className="mx-auto mt-1.5 h-1 w-5 rounded bg-stone-300 dark:bg-stone-600" />
        </div>
        <div className="h-36 w-24 rounded-lg border-2 border-stone-300 dark:border-stone-600">
          <div className="mx-auto mt-1.5 h-1 w-6 rounded bg-stone-300 dark:bg-stone-600" />
        </div>
        <div className="hidden h-44 w-36 rounded-lg border-2 border-brand-400 lg:block">
          <div className="m-2 h-3 w-3/4 rounded bg-brand-300" />
          <div className="mx-2 mt-2 h-10 rounded bg-gradient-to-br from-brand-400 to-amber-300" />
        </div>
      </div>
    </div>
  );
}

function LiveVisual() {
  return (
    <div className="flex h-full flex-col" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5 dark:border-stone-800">
        <div className="h-4 w-12 rounded bg-gradient-to-r from-brand-600 to-amber-400" />
        <div className="ml-auto flex gap-2">
          <div className="h-3.5 w-10 rounded bg-stone-300 dark:bg-stone-600" />
          <div className="h-3.5 w-10 rounded bg-stone-300 dark:bg-stone-600" />
          <div className="h-3.5 w-14 rounded-full bg-brand-500" />
        </div>
      </div>
      <div className="flex flex-1 items-center gap-4 pt-2">
        <div className="flex-1 space-y-2.5">
          <div className="h-4 w-5/6 rounded bg-stone-800 dark:bg-stone-200" />
          <div className="h-4 w-2/3 rounded bg-stone-700 dark:bg-stone-300" />
          <div className="h-3 w-3/4 rounded bg-stone-300 dark:bg-stone-600" />
          <div className="flex gap-2 pt-1.5">
            <div className="h-8 w-24 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 shadow-glow" />
            <div className="h-8 w-24 rounded-full border-2 border-stone-300 dark:border-stone-600" />
          </div>
        </div>
        <div className="relative hidden h-full w-2/5 shrink-0 sm:block">
          <Image
            src={siteConfig.profileImage}
            alt=""
            fill
            sizes="200px"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </div>
  );
}

const STAGE_VISUALS = [WireframeVisual, DesignVisual, CodeVisual, TestingVisual, LiveVisual];

/* ------------------------------------------------------------------ */

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState<number | null>(null);
  const [scrollStep, setScrollStep] = useState(0);

  // Scroll-driven journey: orange glow sweeps the connector left → right
  // and the step under the "reading line" becomes active.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.45"],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(processSteps.length - 1, Math.max(0, Math.floor(v * processSteps.length)));
    setScrollStep((prev) => (prev === idx ? prev : idx));
  });

  const activeStep = expanded ?? scrollStep;
  const ActiveVisual = STAGE_VISUALS[activeStep];
  const expandDuration = reduceMotion ? 0.01 : 0.45;
  const stageDuration = reduceMotion ? 0.01 : 0.4;

  const toggleStep = (i: number) => setExpanded((prev) => (prev === i ? null : i));
  const stepStage = (i: number) => setExpanded(i);

  // Quality checklist: gates complete (once) as the journey reaches the
  // Testing stage, mirroring the real Test & Refine workflow. Visitors can
  // also toggle any gate themselves; manual choices are never overridden.
  const [qualityChecked, setQualityChecked] = useState<boolean[]>(() => qualityChecks.map(() => false));
  const manualQuality = useRef<Set<number>>(new Set());
  const qualityAutoRan = useRef(false);

  useEffect(() => {
    if (activeStep < 3 || qualityAutoRan.current) return;
    qualityAutoRan.current = true;
    qualityChecks.forEach((_, i) => {
      window.setTimeout(
        () => {
          if (!manualQuality.current.has(i)) {
            setQualityChecked((prev) => prev.map((v, idx) => (idx === i ? true : v)));
          }
        },
        reduceMotion ? 0 : 350 * (i + 1),
      );
    });
  }, [activeStep, reduceMotion]);

  const toggleQuality = (i: number) => {
    manualQuality.current.add(i);
    setQualityChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };
  const qualityCount = qualityChecked.filter(Boolean).length;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-cream py-24 sm:py-32 dark:bg-stone-900/50"
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-brand-400/20 blur-[120px] dark:bg-brand-500/20"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Development Process"
          title="From first idea"
          highlight="to launch day"
          description="A clear, five-step process so you always know what is happening with your website — and what comes next. Tap any step to see exactly what happens inside it."
        />

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5"
        >
          {/* Base connector + scroll-driven orange glow progress */}
          <span aria-hidden="true" className="absolute top-10 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent lg:block" />
          <motion.span
            aria-hidden="true"
            style={{ scaleX: reduceMotion ? 0 : lineProgress }}
            className="absolute top-10 right-[10%] left-[10%] hidden h-[3px] origin-left rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-amber-400 shadow-[0_0_14px_2px_rgba(249,115,22,0.65)] lg:block"
          />
          {processSteps.map((step, i) => {
            const isActive = activeStep === i;
            const isOpen = expanded === i;
            return (
              <motion.li key={step.title} variants={staggerItem} className="group relative">
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-[1.6rem] border bg-white p-6 shadow-sm backdrop-blur transition-all duration-300 group-hover:-translate-y-1.5",
                    "border-stone-200/80 group-hover:border-brand-300 group-hover:shadow-soft",
                    "dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:group-hover:border-brand-400/50 dark:group-hover:bg-white/[0.07] dark:group-hover:shadow-none",
                    isActive &&
                      "border-brand-400 shadow-glow group-hover:shadow-glow dark:border-brand-400/70 dark:shadow-glow dark:group-hover:shadow-glow",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-amber-400 text-white shadow-glow transition-transform duration-300 group-hover:scale-110",
                        isActive && "scale-110 ring-4 ring-brand-500/25",
                      )}
                    >
                      <step.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-mono text-4xl font-bold text-stone-200 transition-colors group-hover:text-brand-500/40 dark:text-white/10 dark:group-hover:text-brand-400/40",
                        isActive && "text-brand-500/70 group-hover:text-brand-500/70 dark:text-brand-300/80 dark:group-hover:text-brand-300/80",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-stone-900 dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">{step.description}</p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`process-details-${i}`}
                        key="details"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: expandDuration, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-stone-200/80 pt-4 dark:border-white/10">
                          <ul className="mt-1 space-y-2">
                            {step.details.map((detail) => (
                              <li key={detail} className="flex items-start gap-2 text-[0.83rem] leading-snug text-stone-700 dark:text-stone-200">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-4 font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-stone-400 uppercase dark:text-stone-500">
                            You receive
                          </p>
                          <ul className="mt-2 flex flex-wrap gap-1.5">
                            {step.deliverables.map((item) => (
                              <li
                                key={item}
                                className="rounded-full bg-brand-50 px-2.5 py-1 text-[0.72rem] font-semibold text-brand-700 ring-1 ring-brand-100 dark:bg-brand-500/15 dark:text-brand-300 dark:ring-brand-500/30"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => toggleStep(i)}
                      aria-expanded={isOpen}
                      aria-controls={`process-details-${i}`}
                      aria-label={`${isOpen ? "Hide" : "Show"} details for step ${i + 1}: ${step.title}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-600 dark:text-brand-300 dark:hover:text-brand-200"
                    >
                      {isOpen ? "Hide details" : "View details"}
                      <ChevronDown
                        className={cn("h-4 w-4 transition-transform duration-300", isOpen && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>

        {/* Idea → Live Website transformation */}
        <Reveal from="scale" className="mx-auto mt-20 max-w-4xl">
          <div>
            <div className="overflow-hidden rounded-[1.6rem] border border-stone-200/80 bg-white shadow-soft dark:border-white/10 dark:bg-stone-900">
              <div className="flex items-center gap-3 border-b border-stone-100 px-5 py-3 dark:border-white/10">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="truncate rounded-full bg-cream px-3.5 py-1 font-mono text-xs text-stone-500 dark:bg-stone-800 dark:text-stone-400">
                  your-website.com — {STAGE_LABELS[activeStep].toLowerCase()}
                </span>
                <span className="ml-auto font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-brand-600 uppercase dark:text-brand-400">
                  {STAGE_LABELS[activeStep]}
                </span>
              </div>

              <div className="relative h-64 overflow-hidden p-5 sm:h-72 sm:p-6" role="img" aria-label={`${STAGE_LABELS[activeStep]} stage illustration`}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : 0.985 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: reduceMotion ? 0 : -24, scale: reduceMotion ? 1 : 0.985 }}
                    transition={{ duration: stageDuration, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-5 sm:inset-6"
                  >
                    <ActiveVisual />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Stage controls */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setExpanded((activeStep + processSteps.length - 1) % processSteps.length)}
                aria-label="Previous transformation stage"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 shadow-sm transition-all hover:border-brand-400 hover:text-brand-700 dark:border-white/15 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-brand-400/60 dark:hover:text-brand-300"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              {STAGE_LABELS.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => stepStage(i)}
                  aria-pressed={activeStep === i}
                  aria-label={`Show stage ${i + 1}: ${label}`}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm",
                    activeStep === i
                      ? "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow"
                      : "border border-stone-200 bg-white text-stone-600 hover:border-brand-400 hover:text-brand-700 dark:border-white/15 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-brand-400/60 dark:hover:text-brand-300",
                  )}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setExpanded((activeStep + 1) % processSteps.length)}
                aria-label="Next transformation stage"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 shadow-sm transition-all hover:border-brand-400 hover:text-brand-700 dark:border-white/15 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-brand-400 dark:hover:text-brand-300"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-stone-600 dark:text-stone-300" aria-live="polite">
              <strong className="font-semibold text-stone-900 dark:text-white">{processSteps[activeStep].title}.</strong>{" "}
              {processSteps[activeStep].description}
            </p>
          </div>
        </Reveal>

        {/* Quality checklist + Behind the scenes */}
        <div className="mt-20 grid gap-6 lg:grid-cols-2">
          <Reveal from="left">
            <div className="h-full rounded-[1.6rem] border border-stone-200/80 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-amber-400 text-white shadow-glow">
                  <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">Quality Checklist</h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400">
                    Every build passes these gates in Test &amp; Refine — scroll to Testing and watch them complete, or tap to explore.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div
                  role="progressbar"
                  aria-valuenow={qualityCount}
                  aria-valuemin={0}
                  aria-valuemax={qualityChecks.length}
                  aria-label={`${qualityCount} of ${qualityChecks.length} quality gates complete`}
                  className="h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-amber-400 transition-[width] duration-700 ease-out"
                    style={{ width: `${(qualityCount / qualityChecks.length) * 100}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-stone-500 dark:text-stone-400" aria-live="polite">
                  {qualityCount} of {qualityChecks.length} quality gates included in every build
                </p>
              </div>

              <ul className="mt-5 space-y-2.5">
                {qualityChecks.map((item, i) => {
                  const checked = qualityChecked[i];
                  return (
                    <li key={item.title}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        aria-label={`${item.title}: ${checked ? "included" : "not marked complete"}. Toggle to ${checked ? "unmark" : "mark"} complete.`}
                        onClick={() => toggleQuality(i)}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-300 hover:-translate-y-px",
                          checked
                            ? "border-brand-300 bg-brand-50 dark:border-brand-500/40 dark:bg-brand-500/10"
                            : "border-stone-200 bg-white hover:border-brand-300 dark:border-white/10 dark:bg-transparent dark:hover:border-brand-400/50",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-300",
                            checked
                              ? "border-transparent bg-gradient-to-br from-brand-500 to-amber-400 text-white shadow-glow"
                              : "border-stone-300 text-transparent dark:border-stone-600",
                          )}
                        >
                          <Check className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-stone-900 dark:text-white">{item.title}</span>
                          <span className="mt-0.5 block text-[0.83rem] leading-snug text-stone-500 dark:text-stone-400">
                            {item.description}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal from="right" delay={0.1}>
            <div className="h-full rounded-[1.6rem] border border-stone-200/80 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-amber-400 text-white shadow-glow">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">Behind the Scenes</h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400">
                    The actual toolkit behind each stage — from my supplied skills list.
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-4">
                {processSteps.map((step, i) => (
                  <li key={step.title} className="flex flex-col gap-2 border-b border-stone-100 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center dark:border-white/10">
                    <span className="w-36 shrink-0 font-mono text-[0.7rem] font-semibold tracking-[0.16em] text-stone-500 uppercase dark:text-stone-400">
                      <span className="text-brand-600 dark:text-brand-400">{String(i + 1).padStart(2, "0")}</span> {step.title}
                    </span>
                    <ul className="flex flex-wrap gap-1.5" aria-label={`Tools used in the ${step.title} stage`}>
                      {STAGE_TOOLS[i]
                        .map((name) => skillByName.get(name))
                        .filter((s): s is NonNullable<typeof s> => Boolean(s))
                        .map((skill) => (
                          <li
                            key={skill.name}
                            className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-stone-200 bg-cream px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-700 hover:shadow-glow dark:border-white/15 dark:bg-white/[0.04] dark:text-stone-200 dark:hover:border-brand-400/60 dark:hover:text-brand-300"
                          >
                            <skill.icon className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                            {skill.name}
                          </li>
                        ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Start your project CTA */}
        <Reveal from="scale" className="mt-16">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-500 to-amber-500 px-6 py-12 text-center text-white shadow-glow sm:px-12">
            <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full border-[22px] border-white/10" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-28 h-72 w-72 rounded-full border-[26px] border-white/10" />
            <div aria-hidden="true" className="pointer-events-none absolute top-8 right-[18%] h-2.5 w-2.5 rounded-full bg-white/50" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-10 left-[16%] h-2 w-2 rounded-full bg-white/40" />
            <h3 className="relative mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Have a project in mind? Let&apos;s build it together.
            </h3>
            <p className="relative mx-auto mt-4 max-w-xl text-white/85">
              Tell me what you&apos;re building — a business site, a landing page, a redesign or something new — and
              I&apos;ll reply with honest next steps.
            </p>
            <a
              href="#contact"
              className="group relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-semibold text-brand-700 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.35)]"
              aria-label="Start your project — scroll to the contact form"
            >
              Start Your Project
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
