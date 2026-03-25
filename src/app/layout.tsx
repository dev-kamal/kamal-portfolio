import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import type { ReactNode } from "react";

import { IntroLoader } from "@/components/layout/intro-loader";
import {
  INTRO_FORCE_EVERY_REFRESH,
  INTRO_SESSION_KEY,
} from "@/lib/intro-loader";
import { siteConfig } from "@/lib/site";

import "@/styles/globals.css";

const inter = Inter({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-outfit",
});

const jetbrainsMono = JetBrains_Mono({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const bootstrapScript = `
(() => {
  const themeKey = "portfolio-theme";
  const introKey = ${JSON.stringify(INTRO_SESSION_KEY)};
  const forceIntro = ${JSON.stringify(INTRO_FORCE_EVERY_REFRESH)};

  try {
    const storedTheme = window.localStorage.getItem(themeKey);
    const theme =
      storedTheme === "light" || storedTheme === "midnight"
        ? storedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "midnight"
          : "light";

    document.documentElement.dataset.theme = theme;
  } catch {
    document.documentElement.dataset.theme = "light";
  }

  if (forceIntro) {
    document.documentElement.dataset.introLoader = "show";
  } else {
    try {
      const hasSeenIntro = window.sessionStorage.getItem(introKey);
      document.documentElement.dataset.introLoader = hasSeenIntro ? "skip" : "show";

      if (!hasSeenIntro) {
        window.sessionStorage.setItem(introKey, "1");
      }
    } catch {
      document.documentElement.dataset.introLoader = "skip";
    }
  }
})();
`;

export const metadata: Metadata = {
  applicationName: siteConfig.name,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { color: "#fafafa", media: "(prefers-color-scheme: light)" },
    { color: "#0b0d12", media: "(prefers-color-scheme: dark)" },
  ],
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrapScript }} />
      </head>
      <body
        className="noise-overlay bg-background text-foreground font-sans antialiased"
        suppressHydrationWarning
      >
        <IntroLoader />
        <div className="app-shell relative min-h-screen overflow-x-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
