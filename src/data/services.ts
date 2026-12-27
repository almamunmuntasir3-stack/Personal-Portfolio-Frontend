import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Code2,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  RefreshCw,
  UserRound,
} from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
}

/** Service catalogue shown on the site. Edit copy here only. */
export const services: Service[] = [
  {
    id: "website-design",
    title: "Website Design",
    description:
      "Clean, modern visual design tailored to your brand — planned around your goals, your audience, and how people actually browse.",
    icon: Palette,
    deliverables: ["Visual direction", "Layout concepts", "Brand-friendly styling"],
  },
  {
    id: "responsive-development",
    title: "Responsive Website Development",
    description:
      "Fully responsive websites that adapt beautifully to phones, tablets, and desktops — built mobile-first from the ground up.",
    icon: MonitorSmartphone,
    deliverables: ["Mobile-first build", "Cross-device testing", "Fast loading pages"],
  },
  {
    id: "landing-pages",
    title: "Landing Page Development",
    description:
      "Focused, high-converting landing pages for launches, campaigns, and products — one clear message, one clear call to action.",
    icon: MousePointerClick,
    deliverables: ["Conversion-focused layout", "Compelling sections", "Clear CTAs"],
  },
  {
    id: "portfolio-websites",
    title: "Portfolio Website Development",
    description:
      "Personal portfolio websites that present your work with confidence — exactly like the one you are browsing right now.",
    icon: UserRound,
    deliverables: ["Work showcase", "About & services sections", "Contact integration"],
  },
  {
    id: "business-websites",
    title: "Business Website Development",
    description:
      "Professional websites for small businesses and startups that explain what you do and make it easy for customers to reach you.",
    icon: Briefcase,
    deliverables: ["Service pages", "Contact forms", "Trust-building design"],
  },
  {
    id: "website-redesign",
    title: "Website Redesign",
    description:
      "A fresh, modern rebuild of an outdated website — keeping what works, fixing what doesn't, and elevating the whole experience.",
    icon: RefreshCw,
    deliverables: ["UX refresh", "Modern look & feel", "Preserved content"],
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description:
      "Semantic, accessible frontend builds from design mockups — clean code that is easy to maintain and ready to grow.",
    icon: Code2,
    deliverables: ["Semantic markup", "Accessible interfaces", "Clean, typed code"],
  },
];
