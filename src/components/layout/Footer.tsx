import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandMark } from "./Navbar";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Reveal } from "@/components/ui/Reveal";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200/80 bg-cream dark:border-stone-800/80 dark:bg-stone-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <Reveal className="max-w-sm">
            <div className="flex items-center gap-3">
              <BrandMark />
              <span className="font-display text-lg font-bold tracking-tight text-stone-900 dark:text-white">
                Muntasir{" "}
                <span className="text-brand-600 dark:text-brand-400">
                  Codes
                </span>
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Modern, responsive websites crafted with clean code and care — for
              clients, businesses, and founders everywhere.
            </p>

            <SocialLinks className="mt-5" />
          </Reveal>

          <Reveal from="right" delay={0.08}>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-10 sm:gap-16"
          >
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase dark:text-stone-400">
                Explore
              </h3>

              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-stone-600 transition-colors hover:text-brand-600 dark:text-stone-300 dark:hover:text-brand-400"
                    >
                      {link.label}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase dark:text-stone-400">
                Services
              </h3>

              <ul className="mt-4 space-y-2.5 text-sm text-stone-600 dark:text-stone-300">
                <li>Website Design</li>
                <li>Responsive Development</li>
                <li>Landing Pages</li>
                <li>Portfolio Websites</li>
                <li>Business Websites</li>
                <li>Website Redesign</li>
              </ul>
            </div>
          </nav>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-stone-200/80 pt-7 text-sm text-stone-500 sm:flex-row dark:border-stone-800/80 dark:text-stone-400">
          <p>
            © {year} {siteConfig.brand}. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5">
            Built with
            <Heart
              className="h-4 w-4 fill-brand-500 text-brand-500"
              aria-hidden="true"
            />
            using Next.js & Tailwind CSS
          </p>
        </div>
        </Reveal>
      </div>
    </footer>
  );
}
