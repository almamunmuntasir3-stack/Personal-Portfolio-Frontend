"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-amber-400 font-mono text-sm font-bold tracking-tight text-white shadow-glow",
        className,
      )}
    >
      MC
    </span>
  );
}

function useActiveSection() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const ids = siteConfig.navLinks.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClasses = (id: string) =>
    cn(
      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 lg:px-4",
      activeId === id
        ? "text-brand-600 dark:text-brand-400"
        : "text-stone-600 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white",
    );

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-stone-200/70 bg-white/85 shadow-[0_8px_30px_-12px_rgb(28_25_23/0.15)] backdrop-blur-xl dark:border-stone-800/80 dark:bg-stone-950/85"
          : "bg-transparent",
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#home" className="group flex items-center gap-3" aria-label="Muntasir Codes — back to top">
          <BrandMark />
          <span className="leading-tight">
            <span className="block font-display text-[1.05rem] font-bold tracking-tight text-stone-900 dark:text-white">
              Muntasir <span className="text-brand-600 dark:text-brand-400">Codes</span>
            </span>
            <span className="block font-mono text-[0.62rem] tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
              Full-Stack Developer
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {siteConfig.navLinks.map((link) => (
            <li key={link.id}>
              <Link href={link.href} className={linkClasses(link.id)} aria-current={activeId === link.id ? "true" : undefined}>
                {link.label}
                {activeId === link.id && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-brand-50 ring-1 ring-brand-100 dark:bg-brand-500/10 dark:ring-brand-500/30"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white/80 text-stone-600 backdrop-blur transition-all hover:border-brand-400 hover:text-brand-600 dark:border-stone-800 dark:bg-stone-900/80 dark:text-stone-300 dark:hover:text-brand-400"
          >
            {theme === "light" ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
          </button>
          <Link
            href="#contact"
            className="group hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-px hover:shadow-[0_16px_44px_-8px_rgb(249_115_22/0.6)] sm:inline-flex"
          >
            Hire Me
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white/80 text-stone-700 backdrop-blur lg:hidden dark:border-stone-800 dark:bg-stone-900/80 dark:text-stone-200"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="space-y-1 px-4 pt-2 pb-6 sm:px-6">
              {siteConfig.navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={activeId === link.id ? "true" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-lg font-semibold transition-colors",
                      activeId === link.id
                        ? "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300"
                        : "text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-900",
                    )}
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                  </Link>
                </motion.li>
              ))}
              <li className="pt-3">
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-3.5 text-sm font-semibold text-white shadow-glow"
                >
                  Hire Me <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
