export type SocialIcon =
  | "linkedin"
  | "github"
  | "twitter"
  | "dribbble"
  | "behance"
  | "instagram"
  | "email";

export type Stat = {
  label: string;
  value: string;
};

export type Experience = {
  period: string;
  title: string;
  organization: string;
  description: string;
  href?: string;
};

export type Project = {
  title: string;
  category: string;
  year: string;
  href?: string;
  /** Path under `public/`, e.g. `/project-1.jpg`. Omit for a gradient placeholder. */
  image?: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type CTA = {
  label: string;
  href: string;
};

export type SiteConfig = {
  meta: {
    title: string;
    description: string;
    siteUrl?: string;
  };
  nav: {
    brand: string;
    links: NavLink[];
    cta: CTA;
  };
  hero: {
    greeting: string;
    name: string;
    title: string;
    tagline: string;
    primaryCta: CTA;
    secondaryCta: CTA;
    heroImage?: string;
    heroImageAlt?: string;
    backgroundWord: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    image?: string;
    imageAlt?: string;
  };
  stats: Stat[];
  experienceSection?: {
    heading: string;
    subheading?: string;
  };
  workSection?: {
    heading: string;
    subline?: string;
  };
  experiences: Experience[];
  projects: Project[];
  contact: {
    headline: string;
    subline: string;
    email: string;
    ctaLabel: string;
  };
  socials: Array<{
    label: string;
    href: string;
    icon: SocialIcon;
  }>;
};
