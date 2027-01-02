"use client";

import { Facebook, Github, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const socialMeta = [
  { key: "github", label: "GitHub", icon: Github },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin },
  { key: "facebook", label: "Facebook", icon: Facebook },
  { key: "instagram", label: "Instagram", icon: Instagram },
] as const;

export function SocialLinks({ className, iconClassName }: { className?: string; iconClassName?: string }) {
  return (
    <ul className={cn("flex items-center gap-2.5", className)} aria-label="Social media links">
      {socialMeta.map(({ key, label, icon: Icon }) => {
        const href = siteConfig.socials[key];
        return (
          <li key={key}>
            <a
              href={href}
              aria-label={label}
              title={label}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white/80 text-stone-600 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-600 hover:shadow-glow dark:border-stone-800 dark:bg-stone-900/80 dark:text-stone-300 dark:hover:text-brand-400",
                iconClassName,
              )}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
