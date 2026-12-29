/**
 * Central site configuration.
 *
 * PLACEHOLDERS: email, phone and social URLs below are intentional
 * placeholders. Replace them with real values — every component on the
 * site reads from this single file, so no other file needs editing.
 */
export const siteConfig = {
  brand: "Muntasir Codes",
  initials: "MCs",
  name: "Muntasir Al Mamun",
  title: "Full Stack Web Developer",
  headline: "Crafting Beautiful Websites With Modern Technology.",
  intro:
    "Hi, I'm Muntasir Al Mamun, a Full Stack Web Developer passionate about building modern, responsive, and user-friendly digital experiences.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://personal-portfolio-frontend-psi.vercel.app/",
  /**
   * Resume/CV file served from frontend/public/. To update the resume,
   * replace that PDF (or point this to a new path) — the Resume section,
   * the hero CV button and the terminal `resume` command all read it here.
   */
  cvPath: "/Muntasir-Al-Mamun-CV.pdf",
  // AI background-removed transparent PNG derived from the supplied photo in
  // elements/ (original untouched; face/clothing unchanged). Used in the Hero.
  profileImage: "/images/profile-cutout.png",
  // Opaque portrait kept for social/Open Graph previews (transparent images
  // render unpredictably in some crawlers).
  ogImage: "/images/profile.jpg",

  /**
   * Freelance availability — THE single place to change it.
   * One of: "available" | "open-to-projects" | "busy" | "unavailable".
   * The Hero badge and the Contact section update automatically.
   */
  availabilityStatus: "available" as AvailabilityStatus,

  // TODO: replace with real contact details.
  contact: {
    email: "almamunmuntasir3@gmail.com", // placeholder
    phone: "+880 1842212675", // placeholder
    location: "Remote — working worldwide",
  },

  // TODO: replace "#" placeholders with real profile URLs.
  socials: {
    github: "https://github.com/almamunmuntasir3-stack",
    linkedin: "https://www.linkedin.com/in/muntasir-almamun-3a2b8b1a9/",
    facebook: "https://www.facebook.com/share/1EWb9H6r4Q/",
    instagram:
      "https://www.instagram.com/muntasiralmamun5?jplx=MXI4cHFvNHlpdWZ2cg==",
  },

  navLinks: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Services", href: "#services", id: "services" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Process", href: "#process", id: "process" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] as const,
} as const;

export type NavLink = (typeof siteConfig.navLinks)[number];

/** Freelance availability states shown in the Hero and Contact sections. */
export type AvailabilityStatusValue =
  | "available"
  | "open-to-projects"
  | "busy"
  | "unavailable";
type AvailabilityStatus = AvailabilityStatusValue;

export interface AvailabilityMeta {
  label: string;
  description: string;
  /** Tailwind classes for the status dot (and its ping halo when pulsing). */
  dotClass: string;
  pulse: boolean;
}

export const availabilityMeta: Record<
  AvailabilityStatusValue,
  AvailabilityMeta
> = {
  available: {
    label: "Available for Freelance Work",
    description: "Booking new freelance projects now.",
    dotClass: "bg-emerald-500",
    pulse: true,
  },
  "open-to-projects": {
    label: "Open to New Projects",
    description: "Interested in new projects — let's talk.",
    dotClass: "bg-teal-500",
    pulse: true,
  },
  busy: {
    label: "Currently Busy",
    description: "Fully booked at the moment — message to join the waitlist.",
    dotClass: "bg-amber-500",
    pulse: false,
  },
  unavailable: {
    label: "Not Available",
    description: "Not taking on new work right now.",
    dotClass: "bg-stone-400",
    pulse: false,
  },
};

/** Resolved meta for the status currently configured in siteConfig. */
export const currentAvailability: AvailabilityMeta =
  availabilityMeta[siteConfig.availabilityStatus as AvailabilityStatusValue];
