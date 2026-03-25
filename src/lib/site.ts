import { env } from "@/lib/env";
import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  contactEmail: env.CONTACT_EMAIL,
  description:
    "Modern full-stack portfolio built with Next.js App Router, server-first rendering, motion-led sections, and a clean reusable UI system.",
  footerNote:
    "Built with Next.js App Router, lean client islands, and production-ready foundations.",
  name: env.NEXT_PUBLIC_SITE_NAME,
  nav: [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
  ],
  url: env.NEXT_PUBLIC_SITE_URL,
};
