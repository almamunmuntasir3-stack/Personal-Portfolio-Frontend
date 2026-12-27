import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, highlight, description, align = "center" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={cn("max-w-2xl", centered ? "mx-auto text-center" : "text-left")}>
      <span
        className={cn(
          "inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.22em] text-brand-600 uppercase dark:text-brand-400",
          centered && "justify-center",
        )}
      >
        <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-brand-500" />
        {eyebrow}
        <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-brand-500" />
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl lg:text-[2.75rem] dark:text-white">
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-amber-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">{description}</p>
      )}
    </Reveal>
  );
}
