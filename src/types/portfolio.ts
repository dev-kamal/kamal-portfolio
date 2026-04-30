import type { StaticImageData } from "next/image";

export type IconName =
  | "briefcase"
  | "clock"
  | "code"
  | "github"
  | "globe"
  | "graduation-cap"
  | "layers"
  | "linkedin"
  | "mail"
  | "map-pin"
  | "message-circle"
  | "phone"
  | "sparkles"
  | "zap";

export type NavItem = {
  href: string;
  label: string;
};

export type CtaLink = {
  href: string;
  label: string;
  variant: "primary" | "secondary";
};

export type SocialLink = {
  href: string;
  icon: IconName;
  label: string;
};

export type HeroContent = {
  description: string;
  location: string;
  name: string;
  primaryCta: CtaLink;
  role: string;
  secondaryCta: CtaLink;
  socialLinks: SocialLink[];
  status: string;
  techStack: string[];
};

export type ServiceCard = {
  description: string;
  icon: IconName;
  title: string;
};

export type Stat = {
  label: string;
  suffix: string;
  value: number;
};

export type AboutContent = {
  initials: string;
  location: string;
  paragraphs: string[];
  services: ServiceCard[];
  stats: Stat[];
  title: string;
};

export type Skill = {
  icon: string;
  level: number;
  name: string;
};

export type SkillCategory = {
  accent: string;
  skills: Skill[];
  title: string;
};

export type Project = {
  accent: string;
  category: string;
  description: string;
  githubUrl?: string;
  liveUrl?: string;
  number: string;
  tags: string[];
  title: string;
  image?: string | StaticImageData;
};

export type TimelineItem = {
  current: boolean;
  description: string;
  organization: string;
  period: string;
  tags: string[];
  title: string;
  type: "education" | "work";
};

export type ContactMethod = {
  href: string;
  icon: IconName;
  label: string;
  sublabel: string;
};

export type ContactDetail = {
  icon: IconName;
  label: string;
  value: string;
};

export type FooterContent = {
  note: string;
  socialLinks: SocialLink[];
  year: number;
};

export type PortfolioSnapshot = {
  about: AboutContent;
  contact: {
    description: string;
    details: ContactDetail[];
    methods: ContactMethod[];
    title: string;
  };
  experience: {
    items: TimelineItem[];
    title: string;
  };
  footer: FooterContent;
  hero: HeroContent;
  navigation: NavItem[];
  projects: {
    items: Project[];
    title: string;
  };
  skills: {
    categories: SkillCategory[];
    description: string;
    title: string;
  };
};
