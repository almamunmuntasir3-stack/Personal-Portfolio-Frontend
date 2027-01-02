export interface Project {
  slug: string;
  title: string;
  /** Display label only — never treat this as a live URL. */
  domainLabel: string;
  category:
    | "E-Commerce"
    | "Marketplace"
    | "Community"
    | "Fitness & Workout Tracker";
  tagline: string;
  /**
   * Derived strictly from the supplied screenshot in elements/ where one
   * exists. No features, metrics, clients or outcomes are invented.
   */
  description: string;
  longDescription: string[];
  /** Highlights actually visible in the supplied screenshot. */
  highlights: string[];
  /** Technology stack — left empty until confirmed; never guessed. */
  technologies: string[];
  /** Screenshot path under /public, or null to render a designed placeholder. */
  image: string | null;
  imageAlt: string;
  year: string;
  /**
   * Live URL from elements/read.md, verified by fetching the site.
   * Mapping confirmed against live page content (not guessed):
   *   project 1 link → NotunBazar, project 2 link → ShomajSetu.
   * PizzaHub has no URL in read.md, so it stays null ("coming soon").
   */
  liveDemoUrl: string | null;
  sourceUrl: string | null;
}

export const projects: Project[] = [
  {
    slug: "pizzahub",
    title: "PizzaHub.com",
    domainLabel: "PizzaHub.com",
    category: "E-Commerce",
    tagline: "A pizza ordering website experience.",
    description:
      "A pizza ordering website concept, presented with a custom pizza-themed visual created for this portfolio. No PizzaHub screenshot or live URL was supplied in elements/, so none is claimed — this entry will be completed with real materials when they are provided.",
    longDescription: [
      "This case study is reserved for PizzaHub.com, a pizza ordering website. The full write-up — goals, design decisions, ordering flow and results — will be documented here from real project materials when they are supplied, instead of invented details.",
      "Until then, this page honestly marks what is pending: a real PizzaHub screenshot, confirmed features and technologies, and a live demo URL (elements/read.md lists URLs for NotunBazar and ShomajSetu, but none for PizzaHub). The image above is an illustrative pizza-themed artwork made for this portfolio — it is not a screenshot of any live website.",
    ],
    highlights: [],
    technologies: [],
    image: "/images/projects/pizzahub-visual.jpg",
    imageAlt:
      "Custom pizza-themed illustration created for the PizzaHub.com project presentation — illustrative artwork, not a screenshot of a live website",
    year: "2026",
    liveDemoUrl: null,
    sourceUrl: null,
  },
  {
    slug: "notunbazar",
    title: "NotunBazar.com",
    domainLabel: "NotunBazar.com",
    category: "Marketplace",
    tagline: "Bangladesh's community marketplace — “Old treasures, New homes.”",
    description:
      "A community marketplace for buying and selling pre-loved items, as shown in the supplied homepage screenshot: “Buy and sell pre-loved items with ease. Turn what you no longer need into something someone else loves.”",
    longDescription: [
      "NotunBazar.com is presented on its homepage as “Bangladesh's Community Marketplace” under the headline “Old treasures, New homes.” Muntasir's supplied homepage screenshot (kept in elements/) informed the details below; the image above is a custom marketplace-themed illustration created for this portfolio, not a screenshot.",
      "Category chips visible on the homepage are Books, Electronics, Fashion, Furniture, Home Appliances and Vehicles, with a “Browse Items” call to action. On the live site, sellers publish products for admin approval, listings are moderated before going public, orders are confirmed through a verified payment gateway, and buyers can review delivered purchases — confirmed by visiting the live deployment linked here.",
    ],
    highlights: [
      "Product search front and centre on the homepage",
      "Category browsing: Books, Electronics, Fashion, Furniture, Home Appliances, Vehicles",
      "Featured listings hand-picked from community sellers",
      "Seller applications reviewed by admins; every listing moderated before publishing",
      "Community reviews from delivered orders",
      "AI shopping assistant that matches listings to what you describe",
      "Light/dark theme toggle and signed-in user profile menu in the header",
    ],
    technologies: [],
    image: "/images/projects/notunbazar-visual.jpg",
    imageAlt:
      "Custom marketplace-themed illustration created for presenting NotunBazar.com — shopping bag, sneaker, headphones, books and camera tiles on the marketplace's deep-green brand colours. Illustrative artwork, not a screenshot of the live website",
    year: "2026",
    liveDemoUrl: "https://a10-client-site.vercel.app",
    sourceUrl: null,
  },
  {
    slug: "shomajsetu",
    title: "ShomajSetu",
    domainLabel: "ShomajSetu Community Platform",
    category: "Community",
    tagline: "Together We Create a Better Tomorrow.",
    description:
      "A community platform connecting neighbours across Bangladesh — as shown in the supplied screenshot: cleaning waterways, planting streets, caring for families, and learning together, “one practical community drive at a time.”",
    longDescription: [
      "ShomajSetu (“Together We Create a Better Tomorrow”) is shown in the supplied screenshot as a community platform with the headline “Small actions. Real change in every neighborhood.” The homepage presents community drives with an “Explore Events” call to action and a “Start an Initiative” option. Muntasir's supplied screenshot (kept in elements/) informed the details below; the image above is a custom community-themed illustration created for this portfolio, not a screenshot.",
      "Visible in the screenshot are an Events section, a Dashboard, Login/Register actions, and homepage impact figures displayed by the platform itself (1,800+ volunteers, 240 completed drives, 32 upcoming initiatives). On the live site, volunteers discover drives by cause, location and date, organizers host events with volunteer targets, and participation hours and impact are tracked — confirmed by visiting the live deployment linked here.",
    ],
    highlights: [
      "“Explore Events” and “Start an Initiative” calls to action on the homepage",
      "Discover local drives by cause, location, and date (riverbank cleanups to reading circles)",
      "Host community events with volunteer targets in the Dashboard",
      "Track volunteer hours and impact in one place",
      "Login / Register actions and a light/dark theme toggle in the header",
      "Platform impact figures displayed on the homepage (1,800+ volunteers, 240 drives, 32 initiatives)",
    ],
    technologies: [],
    image: "/images/projects/shomajsetu-visual.jpg",
    imageAlt:
      "Custom community-themed illustration created for presenting ShomajSetu — a seedling being planted with a watering can and trowel, village houses, sun and volunteers, in the platform's teal-green colours. Illustrative artwork, not a screenshot of the live website",
    year: "2026",
    liveDemoUrl: "https://somaj-setu-the-main-project.vercel.app",
    sourceUrl: null,
  },
  {
    slug: "fitlog",
    title: "FitLog",
    domainLabel: "FitLog",
    category: "Fitness & Workout Tracker",
    tagline: "Train with intent. Log every set.",
    description:
      "A dark, modern workout companion that helps users explore exercises, organize their workout plans, and track their training activity.",

    longDescription: [
      "FitLog is a dark-themed workout library designed to make fitness tracking simple and organized. Its homepage introduces the experience with the tagline “Train with intent. Log every set.”",

      "The workout library features twelve exercises covering major muscle groups, including chest, back, legs, arms, shoulders, and core. Each workout displays information such as exercise name, required equipment, estimated duration, calories, and user rating.",

      "The interface also includes Workouts and My Plan navigation, along with Plan and Saved counters, giving users a focused space to explore workouts and organize their fitness activities.",
    ],

    highlights: [
      "Dark, modern fitness-focused user interface",
      "Workout library featuring twelve exercises",
      "Exercises covering all major muscle groups",
      "Workout details including equipment and estimated duration",
      "Estimated calorie information for each exercise",
      "Exercise ratings displayed in the workout library",
      "My Plan section for organizing workouts",
      "Saved workout counter and navigation",
    ],

    technologies: [],

    image: "/images/projects/fitlog-visual.jpg",

    imageAlt:
      "Custom fitness-themed illustration created for the FitLog project presentation — dark background with neon-lime branding, a dumbbell graphic, and the headline 'Train with intent. Log every set.' Illustrative artwork, not a screenshot of the live website",

    year: "2026",

    liveDemoUrl: "https://assignment-06-ebon.vercel.app/",

    sourceUrl: null,
  },
];

export const projectCategories = [
  "All",
  "E-Commerce",
  "Marketplace",
  "Community",
  "Fitness & Workout Tracker",
] as const;
export type ProjectCategoryFilter = (typeof projectCategories)[number];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
