import "server-only";

import { cache } from "react";

import { env } from "@/lib/env";
import type { PortfolioSnapshot } from "@/types/portfolio";
import outlook from "@/assets/images/outlook.png";
import memoryGame from "@/assets/images/memoryGame.png";
import spongein from "@/assets/images/spongein.png"
import assetSnap from "@/assets/images/asset-snap.png"

export const getPortfolioSnapshot = cache(
  async (): Promise<PortfolioSnapshot> => {
    const owner = env.PORTFOLIO_OWNER;
    const emailHref = `mailto:${env.CONTACT_EMAIL}`;
    const phoneNumber = env.CONTACT_PHONE;
    const phoneDigits = phoneNumber.replace(/\D/g, "");
    const phoneHref = `tel:${phoneNumber.replace(/\s+/g, "")}`;
    const whatsappUrl = `https://wa.me/${phoneDigits}`;
    const githubUrl = env.GITHUB_URL;
    const linkedinUrl = env.LINKEDIN_URL;
    const formatLinkLabel = (url: string) => {
      const { host, pathname } = new URL(url);

      return `${host.replace(/^www\./, "")}${pathname.replace(/\/$/, "")}`;
    };
    const githubLabel = formatLinkLabel(githubUrl);
    const linkedinLabel = formatLinkLabel(linkedinUrl);

    return {
      about: {
        initials: owner
          .split(" ")
          .map((part) => part[0]?.toUpperCase() ?? "")
          .slice(0, 2)
          .join(""),
        location: "Ahmedabad, India",
        paragraphs: [
          `I'm ${owner}, a full-stack developer focused on thoughtful interfaces, strong engineering discipline, and products that stay fast as they grow.`,
          "I work across product design, front-end architecture, and backend delivery to turn ambitious ideas into polished, production-ready web experiences.",
        ],
        services: [
          {
            description:
              "Production-ready interfaces with Next.js, React, and component systems designed to scale cleanly.",
            icon: "code",
            title: "Web Development",
          },
          {
            description:
              "Design-driven UI direction with polished interactions, information hierarchy, and visual consistency.",
            icon: "layers",
            title: "UI Systems",
          },
          {
            description:
              "Fast experiences tuned for SEO, accessibility, bundle size, and operational reliability.",
            icon: "zap",
            title: "Performance",
          },
          {
            description:
              "End-to-end delivery spanning APIs, data modeling, deployment strategy, and continuous iteration.",
            icon: "globe",
            title: "Full Stack",
          },
        ],
        stats: [
          { label: "Years Experience", suffix: "+", value: 3 },
          { label: "Projects Shipped", suffix: "+", value: 28 },
          { label: "Client Satisfaction", suffix: "%", value: 96 },
          { label: "Launch Turnaround", suffix: "w", value: 6 },
        ],
        title:
          "Designing thoughtful digital products with engineering discipline and visual clarity.",
      },
      contact: {
        description:
          "Have a product, redesign, or platform idea in mind? Share the brief and I will reply with the right next step.",
        details: [
          { icon: "map-pin", label: "Based in", value: "Ahmedabad, India" },
          { icon: "clock", label: "Response time", value: "Within 24 hours" },
        ],
        methods: [
          {
            href: emailHref,
            icon: "mail",
            label: env.CONTACT_EMAIL,
            sublabel: "Email me",
          },
          {
            href: phoneHref,
            icon: "phone",
            label: phoneNumber,
            sublabel: "Call me",
          },
          {
            href: whatsappUrl,
            icon: "message-circle",
            label: phoneNumber,
            sublabel: "WhatsApp me",
          },
          {
            href: githubUrl,
            icon: "github",
            label: githubLabel,
            sublabel: "See my code",
          },
          {
            href: linkedinUrl,
            icon: "linkedin",
            label: linkedinLabel,
            sublabel: "Connect",
          },
        ],
        title: "Let's build something sharp, fast, and memorable.",
      },
      experience: {
        items: [
          {
            current: true,
            description:
              "Leading frontend delivery for SaaS products, refining shared UI systems, and setting engineering standards for performance-focused launches.",
            organization: "Yudiz Solutions Pvt. Ltd",
            period: "2024 - Present",
            tags: ["React", "Next.js", "TypeScript", "Design Systems"],
            title: "Software Engineer",
            type: "work",
          },
          {
            current: false,
            description:
              "Built and shipped client-facing platforms across commerce, internal tooling, and marketing sites with strong collaboration between design and engineering.",
            organization: "TJ Cloud Globe, Rajkot",
            period: "2021 - 2024",
            tags: ["React", "Node.js", "MongoDB", "Express.js"],
            title: "MERN-Stack Developer",
            type: "work",
          },
          {
            current: false,
            description:
              "Studied core software engineering, data structures, and product-focused application development while building independent web projects.",
            organization: "B. H. Gardi College, Rajkot",
            period: "2017 - 2020",
            tags: ["Algorithms", "Software Engineering", "Web Development"],
            title: "B.E in Computer Science",
            type: "education",
          },
        ],
        title:
          "Experience, delivery, and foundations built over real product work.",
      },
      footer: {
        note: "Designed with care. Built for speed, clarity, and growth.",
        socialLinks: [
          { href: githubUrl, icon: "github", label: "GitHub" },
          {
            href: linkedinUrl,
            icon: "linkedin",
            label: "LinkedIn",
          },
          { href: emailHref, icon: "mail", label: "Email" },
        ],
        year: new Date().getFullYear(),
      },
      hero: {
        description:
          "I design and build modern web products that combine clean motion, strong information architecture, and production-grade engineering.",
        location: "Ahmedabad, India",
        name: owner,
        primaryCta: {
          href: "#projects",
          label: "View My Work",
          variant: "primary",
        },
        role: "Full-Stack Developer",
        secondaryCta: {
          href: "#contact",
          label: "Get In Touch",
          variant: "secondary",
        },
        socialLinks: [
          { href: githubUrl, icon: "github", label: "GitHub" },
          {
            href: linkedinUrl,
            icon: "linkedin",
            label: "LinkedIn",
          },
          { href: emailHref, icon: "mail", label: "Email" },
        ],
        status: "Available for new projects",
        techStack: [
          "Next.js",
          "TypeScript",
          "Node.js",
          "Tailwind CSS",
          "PostgreSQL",
          "Framer Motion",
          "Docker",
          "AWS",
          "GraphQL",
          "Redis",
        ],
      },
      navigation: [
        { href: "#about", label: "About" },
        { href: "#skills", label: "Skills" },
        { href: "#projects", label: "Projects" },
        { href: "#experience", label: "Experience" },
      ],
      projects: {
        items: [
          {
            accent: "from-primary via-cyan-400 to-sky-400",
            category: "Full Stack",
            description:
              "AI-assisted analytics workspace with live operational dashboards, workflow automation, and role-aware reporting.",
            githubUrl: "https://github.com",
            liveUrl: "https://example.com",
            number: "01",
            tags: ["Next.js", "Python", "PostgreSQL", "AI"],
            title: "Radiant Analytics",
          },
          {
            accent: "from-accent via-fuchsia-400 to-rose-400",
            category: "Full Stack",
            description:
              "Multi-step commerce experience with editorial layouts, subscriptions, and custom CMS-driven campaigns.",
            githubUrl: "https://github.com",
            liveUrl: "https://example.com",
            number: "02",
            tags: ["React", "Stripe", "Sanity", "Tailwind"],
            title: "Modern Commerce Platform",
          },
          {
            accent: "from-amber-400 via-orange-400 to-red-400",
            category: "Frontend",
            description:
              "Developed a Next.js-based LMS platform for the African market that enables seamless interaction between students, parents, and schools. The platform includes features such as course discovery, enrollment, progress tracking, quizzes, and badge-based rewards. It integrates secure payment systems and DRM-protected video delivery, while also improving SEO and overall user engagement through a scalable and user-friendly architecture.",
              liveUrl: "https://www.spongein.com/",
              number: "03",
              tags: ["Next.js", "SEO", "Design System", "DRM"],
              title: "Spongein",
              image: spongein
          },
          {
            accent: "from-emerald-400 via-teal-400 to-cyan-500",
            category: "Tools",
            description:
              "Developed an Outlook add-in that enables employees to quickly report phishing emails with a single click. The tool integrates into Outlook, allowing easy flagging of suspicious messages while helping the organization track, monitor, and respond to phishing threats efficiently.",
            number: "04",
            tags: ["JavaScript", "React", "Webpack"],
            title: "Outlook Extension",
            image: outlook
          },
          {
            accent: "from-violet-400 via-purple-400 to-fuchsia-500",
            category: "Frontend",
            description:
              "Developed a UK-hosted, AI-first solution for asset capture, tracking, and management used by mechanical, electrical, and fabric teams. The platform features smart image recognition for automated asset capture, offline-first mobile functionality for uninterrupted usage in low-connectivity environments, and edge processing pipelines to enhance data accuracy. It integrates with CAFM/CMMS systems via APIs and includes smart budgeting tools, streamlining asset workflows and improving overall operational efficiency.",
            liveUrl: "https://www.assetsnap.co.uk/",
            number: "05",
            tags: ["React", "Ai-powered", "Offline-first"],
            title: "Asset snap",
            image: assetSnap
          },
          {
            accent: "from-sky-400 via-blue-400 to-indigo-500",
            category: "Tools",
            description:
              "Developed an interactive memory game designed to improve cognitive sharpness through engaging pattern recognition and recall challenges. The experience focuses on smooth gameplay, responsive design, and progressively increasing difficulty to keep users mentally stimulated.",
            githubUrl: "https://github.com",
            liveUrl: "https://example.com",
            number: "06",
            tags: ["react", "tailwindcss", "vite"],
            title: "Memory Game",
            image: memoryGame
          },
        ],
        title:
          "Selected product work shaped for performance, polish, and business impact.",
      },
      skills: {
        categories: [
          {
            accent: "from-primary to-cyan-400",
            skills: [
              { icon: "⚛️", level: 96, name: "React / Next.js" },
              { icon: "🔷", level: 93, name: "TypeScript" },
              { icon: "🎨", level: 91, name: "Tailwind CSS" },
              { icon: "✨", level: 82, name: "Framer Motion" },
            ],
            title: "Frontend",
          },
          {
            accent: "from-accent to-pink-400",
            skills: [
              { icon: "🟢", level: 87, name: "Node.js" },
              { icon: "🐍", level: 76, name: "Python" },
              { icon: "🐘", level: 84, name: "PostgreSQL" },
              { icon: "🔗", level: 88, name: "REST / GraphQL" },
            ],
            title: "Backend",
          },
          {
            accent: "from-amber-400 to-orange-400",
            skills: [
              { icon: "📦", level: 90, name: "Git / GitHub" },
              { icon: "🐳", level: 78, name: "Docker" },
              { icon: "☁️", level: 72, name: "AWS" },
              { icon: "🚀", level: 80, name: "CI / CD" },
            ],
            title: "Tools & DevOps",
          },
        ],
        description:
          "Focused on technologies that help teams move quickly without trading away maintainability or user experience.",
        title:
          "A stack built for ambitious web products and reliable delivery.",
      },
    };
  },
);
