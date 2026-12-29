import type { LucideIcon } from "lucide-react";
import {
  ClipboardCheck,
  Compass,
  Gauge,
  HeartHandshake,
  Palette,
  Rocket,
  ShieldCheck,
  Code2,
} from "lucide-react";

/** Development process steps (section: Process). */
export interface ProcessStep {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Detailed activities revealed when a process card is expanded. */
  details: string[];
  /** Concrete deliverables produced by this step. */
  deliverables: string[];
}

export const processSteps: ProcessStep[] = [
  {
    title: "Discover",
    description:
      "We talk through your goals, audience, and must-haves so the website is planned around results — not guesswork.",
    icon: Compass,
    details: [
      "Goals, audience and must-have features clarified",
      "Existing content, brand assets and references reviewed",
      "Pages and sections mapped into a simple sitemap",
      "Timeline and success criteria agreed upfront",
    ],
    deliverables: ["Project brief", "Sitemap / page list", "Content checklist"],
  },
  {
    title: "Design",
    description:
      "Clean layouts and a visual direction that fits your brand, reviewed with you before a single line of code is built.",
    icon: Palette,
    details: [
      "Visual direction matched to your brand and audience",
      "Wireframes for the key pages and sections",
      "Colour, typography and spacing system defined",
      "Your feedback round — revisions before build starts",
    ],
    deliverables: ["Homepage concept", "Style direction", "Approved layout"],
  },
  {
    title: "Develop",
    description:
      "Semantic, responsive, hand-written code — the design is brought to life exactly as approved, on every screen size.",
    icon: Code2,
    details: [
      "Semantic, accessible HTML structure",
      "Mobile-first responsive layouts for every screen",
      "Interactions and animations wired in",
      "Forms and integrations connected and tested",
    ],
    deliverables: [
      "Working website preview",
      "Responsive on all devices",
      "Clean, maintainable code",
    ],
  },
  {
    title: "Test & Refine",
    description:
      "Checked on mobile, tablet, and desktop for layout, speed, accessibility, and bugs — then polished until it feels right.",
    icon: ClipboardCheck,
    details: [
      "Checked on mobile, tablet and desktop viewports",
      "Accessibility, contrast and keyboard-focus pass",
      "Speed and image-optimisation pass",
      "Bug-fix round until the polish feels right",
    ],
    deliverables: ["Tested build", "Performance pass", "Fix list cleared"],
  },
  {
    title: "Launch & Support",
    description:
      "Deployed, documented, and handed over with clear next steps — plus support for questions after launch day.",
    icon: Rocket,
    details: [
      "Final content proofread and links verified",
      "Deployment to your host with environment setup",
      "Handover notes: how everything works",
      "Post-launch support window for questions",
    ],
    deliverables: ["Live website URL", "Handover summary", "Support window"],
  },
];

/**
 * Quality gates applied in the Test & Refine step of every build.
 * These describe the workflow itself — no per-project results are claimed.
 */
export interface QualityCheck {
  title: string;
  description: string;
}

export const qualityChecks: QualityCheck[] = [
  {
    title: "Responsive Design",
    description: "Checked on phones, tablets and desktops before launch.",
  },
  {
    title: "Performance",
    description: "Images optimized and loading kept fast on real connections.",
  },
  {
    title: "Accessibility",
    description: "Keyboard focus, contrast and semantic structure verified.",
  },
  {
    title: "SEO",
    description: "Title, meta description, headings and crawl basics in place.",
  },
  {
    title: "Cross-Browser Testing",
    description: "Layout and behaviour checked beyond a single browser.",
  },
];

/** "Why work with me" value cards. No unverifiable claims are made. */
export interface ValueCard {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const valueCards: ValueCard[] = [
  {
    title: "Clean, Readable Code",
    description:
      "Well-organised code that is easy to maintain and extend — so your website can grow without becoming a headache.",
    icon: Code2,
  },
  {
    title: "Responsive by Default",
    description:
      "Every layout is designed mobile-first and tested across screen sizes, because most of your visitors are on phones.",
    icon: Gauge,
  },
  {
    title: "Honest Communication",
    description:
      "Clear updates, realistic timelines, and straight answers — no jargon, no surprises, no unfinished promises.",
    icon: HeartHandshake,
  },
  {
    title: "Careful Quality Checks",
    description:
      "Accessibility, performance, and cross-device behaviour are checked before delivery — not left for your visitors to find.",
    icon: ShieldCheck,
  },
];
