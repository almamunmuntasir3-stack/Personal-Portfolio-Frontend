import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { BrandMark } from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 pt-24 pb-16">
      <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-400/25 blur-[100px]"
      />
      <div className="relative max-w-xl text-center">
        <BrandMark className="mx-auto h-16 w-16 rounded-3xl text-xl" />
        <p className="mt-8 font-mono text-sm font-semibold tracking-[0.3em] text-brand-600 uppercase dark:text-brand-400">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-stone-950 sm:text-5xl dark:text-white">
          This page wandered{" "}
          <span className="bg-gradient-to-r from-brand-600 to-amber-400 bg-clip-text text-transparent">off the map</span>
        </h1>
        <p className="mt-4 text-stone-600 dark:text-stone-300">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you back to something
          useful.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-3 font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
          >
            Back to Home
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3 font-semibold text-stone-800 transition-all hover:border-brand-500 hover:text-brand-700 dark:border-stone-700 dark:text-stone-100 dark:hover:border-brand-400 dark:hover:text-brand-300"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Explore Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
