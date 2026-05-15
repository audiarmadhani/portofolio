import type { SiteConfig } from "./types";

/**
 * Edit this file to update copy, links, projects, and experience.
 * Add images under `public/` and reference them with paths like `/avatar.jpg`.
 */
export const site: SiteConfig = {
  meta: {
    title: "Audi Armadhani — Co-Founder | Data Analyst | Business Development",
    description:
      "Dark-mode portfolio: product design, UI systems, and scroll-polished storytelling.",
    // Set when you deploy (used for Open Graph metadata base)
    siteUrl: "https://audiarmadhani.vercel.app/",
  },
  nav: {
    brand: "AA",
    links: [
      { label: "About", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Work", href: "#work" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Get in touch", href: "#contact" },
  },
  hero: {
    greeting: "Hello — welcome",
    name: "Audi Armadhani",
    title: "Co-Founder | Data Analyst | Business Development",
    tagline:
      "I build scalable systems, data-driven workflows, and business operations that combine technical execution with strategic thinking. Based in Indonesia, I work across startups, analytics, product development, and growth-focused environments.",
    primaryCta: { label: "View work", href: "#work" },
    secondaryCta: { label: "Let’s talk", href: "#contact" },
    // heroImage: "/avatar.jpg",
    heroImageAlt: "Portrait of Alex Rivera",
    backgroundWord: "DESIGN",
  },
  about: {
    heading: "Building products that matter",
    paragraphs: [
      "I work across technology, operations, data analysis, and business development in fast-paced startup environments.",
      "I build scalable systems, automation workflows, and data-driven products with a strong focus on growth and execution.",
    ],
    // image: "/workspace.jpg",
    imageAlt: "Alex at a desk sketching flows",
  },
  stats: [
    { label: "Years experience", value: "5+" },
    { label: "Technical and Business Domains", value: "10+" },
    { label: "Web Apps", value: "2" },
    { label: "Mobile Apps", value: "1" },
  ],
  experienceSection: {
    heading: "Experience",
    subheading: "Selected roles — edit dates and copy in `content/site.ts`.",
  },
  workSection: {
    heading: "Selected work",
    subline:
      "Project titles and categories come from `content/site.ts`. Add images under `public/` when you have shots ready.",
  },
  experiences: [
    {
      period: "2023 — Present",
      title: "Co-Founder & CTO",
      organization: "HEQA & Kopi Fabriek Indonesia",
      description:
        "Leading technology strategy, backend architecture, product development, and business operations across scalable web platforms, APIs, analytics systems, and operational workflows using Next.js, Python, SQL, and cloud infrastructure.",
    },
    {
      period: "2021 — 2023",
      title: "Sales Analyst",
      organization: "Home Credit Indonesia",
      description:
        "Analyzed sales and operational performance data, developed SQL-based reporting systems and dashboards, automated reporting workflows, and generated business insights to support campaign optimization and decision-making.",
    },
    {
      period: "2021",
      title: "Data Scientist Intern",
      organization: "PT Toyota Motor Manufacturing Indonesia",
      description:
        "Built analytical models and data-driven tools for manufacturing optimization, worked with large operational datasets, and supported predictive analysis initiatives for process efficiency and quality control.",
    },
    {
      period: "2020 — 2021",
      title: "Structure Engineer",
      organization: "NAM Air",
      description:
        "Performed aircraft structural analysis, inspections, maintenance support, and technical documentation while ensuring compliance with aviation safety and operational standards.",
    },
  ],

  projects: [
    {
      title: "HEQA Operational Platform",
      category: "Full-stack platform",
      year: "2025",
    },
    {
      title: "CekRumahMurah",
      category: "Real estate analytics platform",
      year: "2025",
      href: "https://cekrumahmurah.vercel.app",
    },
    {
      title: "RFID Greenhouse Tracking System",
      category: "IoT & automation",
      year: "2025",
    },
    {
      title: "AI-Assisted Workflow & Dashboard Systems",
      category: "Analytics & automation",
      year: "2024",
    },
  ],
  
  contact: {
    headline: "Want to make something impactful?",
    subline: "Tell me about the problem space, timeline, and what success looks like.",
    email: "audiarmadhani.aa@gmail.com",
    ctaLabel: "Email me",
  },
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/audi-armadhani", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/audiarmadhani", icon: "github" },
    { label: "Email", href: "mailto:audiarmadhani.aa@gmail.com", icon: "email" },
  ],
};
