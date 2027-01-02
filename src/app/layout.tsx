import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider, themeInitScript } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop, CursorGlow, ScrollProgress, SiteLoader } from "@/components/layout/ScrollChrome";
import { MotionConfig } from "framer-motion";
import { siteConfig } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Muntasir Codes — Muntasir Al Mamun | Full Stack Web Developer",
    template: "%s | Muntasir Codes",
  },
  description:
    "Muntasir Al Mamun is a Full Stack Web Developer crafting beautiful, modern, responsive websites with HTML, CSS, JavaScript and Python. Explore projects, services, and get in touch.",
  keywords: [
    "Muntasir Al Mamun",
    "Muntasir Codes",
    "Full Stack Web Developer",
    "Web Developer Portfolio",
    "Frontend Development",
    "Responsive Websites",
    "Landing Page Development",
    "Business Website Development",
    "Website Redesign",
  ],
  authors: [{ name: "Muntasir Al Mamun", url: siteConfig.siteUrl }],
  creator: "Muntasir Codes",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: "Muntasir Codes",
    title: "Muntasir Codes — Crafting Beautiful Websites With Modern Technology",
    description:
      "Portfolio of Muntasir Al Mamun, Full Stack Web Developer. Modern, responsive, user-friendly websites built with clean code.",
    images: [
      {
        url: siteConfig.ogImage,
        width: 900,
        height: 1231,
        alt: "Muntasir Al Mamun — Full Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muntasir Codes — Full Stack Web Developer",
    description:
      "Crafting beautiful websites with modern technology. Explore projects, services, and hire Muntasir Al Mamun.",
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Applies the saved theme before first paint — prevents flashing. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Without JavaScript the splash loader could never dismiss itself. */}
        <noscript>
          <style>{".mc-loader{display:none!important}"}</style>
        </noscript>
      </head>
      <body className="bg-white font-sans text-stone-900 antialiased dark:bg-stone-950 dark:text-stone-50">
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[110] focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>
            <SiteLoader />
            <CursorGlow />
            <ScrollProgress />
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <BackToTop />
          </MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}
