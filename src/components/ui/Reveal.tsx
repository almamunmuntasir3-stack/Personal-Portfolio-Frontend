"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export type RevealFrom = "up" | "down" | "left" | "right" | "scale";

interface RevealVars {
  delay: number;
  from: RevealFrom;
}

const HIDDEN_OFFSETS: Record<RevealFrom, { x?: number; y?: number; scale?: number }> = {
  up: { y: 28 },
  down: { y: -24 },
  left: { x: -32 },
  right: { x: 32 },
  scale: { y: 16, scale: 0.96 },
};

const variants: Variants = {
  hidden: ({ from }: RevealVars) => ({ opacity: 0, ...HIDDEN_OFFSETS[from] }),
  visible: ({ delay }: RevealVars) => ({
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

interface RevealProps {
  children: ReactNode;
  delay?: number;
  /** Entrance direction: fade/rise (up), slide from sides, or gentle scale. */
  from?: RevealFrom;
  className?: string;
}

/**
 * Scroll-triggered reveal (plays once, never replays on scroll-back).
 * Animates only transform + opacity. With `prefers-reduced-motion`,
 * MotionConfig in the root layout disables transform animation entirely,
 * and the globals.css `scripting: none` fallback keeps content visible
 * even if JavaScript never runs.
 */
export function Reveal({ children, delay = 0, from = "up", className }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      custom={{ delay, from } satisfies RevealVars}
    >
      {children}
    </motion.div>
  );
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};
