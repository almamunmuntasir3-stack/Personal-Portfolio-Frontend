import type { LucideIcon } from "lucide-react";
import {
  Braces,
  Code2,
  Database,
  FileCode2,
  Figma,
  Flame,
  GitBranch,
  Github,
  LayoutTemplate,
  MonitorSmartphone,
  Palette,
  Server,
  Smartphone,
  Terminal,
} from "lucide-react";

export interface SkillItem {
  name: string;
  icon: LucideIcon;
  /** Short, honest note — no invented proficiency percentages. */
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  skills: SkillItem[];
}

/**
 * Data-driven skills. To add a technology, append it to the relevant
 * category here — the Skills section renders from this file only.
 * Only technologies supplied by Muntasir are listed.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "The core languages I build with every day.",
    icon: Code2,
    skills: [
      { name: "HTML", icon: FileCode2, note: "Semantic, accessible markup" },
      { name: "CSS", icon: Palette, note: "Modern layouts & styling" },
      { name: "JavaScript", icon: Braces, note: "Interactive web experiences" },
      { name: "Python", icon: Terminal, note: "Scripting & fundamentals" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Interfaces that look great on every screen.",
    icon: MonitorSmartphone,
    skills: [
      { name: "Responsive Design", icon: Smartphone, note: "Mobile-first layouts" },
      { name: "Semantic HTML", icon: LayoutTemplate, note: "Clean page structure" },
      { name: "Modern CSS", icon: Palette, note: "Flexbox, grid & animation" },
      { name: "UI Implementation", icon: MonitorSmartphone, note: "Pixel-faithful builds" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "The server side that powers the experience.",
    icon: Server,
    skills: [
      { name: "Python Fundamentals", icon: Terminal, note: "Logic & scripting basics" },
      { name: "Firebase Services", icon: Flame, note: "Hosted app services" },
      { name: "Data Handling", icon: Database, note: "Structured data flows" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description: "My everyday development toolkit.",
    icon: GitBranch,
    skills: [
      { name: "Visual Studio Code", icon: Code2, note: "Primary code editor" },
      { name: "Git", icon: GitBranch, note: "Version control" },
      { name: "GitHub", icon: Github, note: "Repositories & collaboration" },
      { name: "Figma", icon: Figma, note: "Design handoff & mockups" },
      { name: "Firebase", icon: Flame, note: "Hosting & backend services" },
    ],
  },
];
