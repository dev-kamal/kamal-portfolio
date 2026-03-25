export const INTRO_SESSION_KEY = "portfolio-first-visit-loader-v1";
export const INTRO_FORCE_EVERY_REFRESH = true;
export const INTRO_STEP_MS = 400;
export const INTRO_EXIT_MS = 400;
export const INTRO_STATIC_MS = 1200;

export type IntroGreeting = {
  accent: string;
  glow: string;
  label: string;
  language: string;
};

export const INTRO_GREETINGS = [
  {
    accent: "hsla(165, 80%, 56%, 0.98)",
    glow: "hsla(165, 80%, 43%, 0.22)",
    label: "Hello",
    language: "English",
  },
  {
    accent: "hsla(197, 92%, 62%, 0.98)",
    glow: "hsla(200, 90%, 50%, 0.22)",
    label: "Hola",
    language: "Spanish",
  },
  {
    accent: "hsla(270, 82%, 70%, 0.98)",
    glow: "hsla(270, 75%, 60%, 0.2)",
    label: "Bonjour",
    language: "French",
  },
  {
    accent: "hsla(222, 94%, 72%, 0.98)",
    glow: "hsla(220, 88%, 64%, 0.2)",
    label: "こんにちは",
    language: "Japanese",
  },
  {
    accent: "hsla(184, 88%, 68%, 0.98)",
    glow: "hsla(182, 85%, 58%, 0.2)",
    label: "नमस्ते",
    language: "Hindi",
  },
  {
    accent: "hsla(198, 92%, 66%, 0.98)",
    glow: "hsla(194, 90%, 56%, 0.22)",
    label: "안녕하세요",
    language: "Korean",
  },
  {
    accent: "hsla(168, 82%, 62%, 0.98)",
    glow: "hsla(165, 80%, 43%, 0.2)",
    label: "Olá",
    language: "Portuguese",
  },
  {
    accent: "hsla(286, 84%, 72%, 0.98)",
    glow: "hsla(286, 72%, 62%, 0.2)",
    label: "Ciao",
    language: "Italian",
  },
  {
    accent: "hsla(226, 94%, 72%, 0.98)",
    glow: "hsla(226, 88%, 62%, 0.22)",
    label: "Привет",
    language: "Russian",
  },
] as const satisfies readonly IntroGreeting[];

export const INTRO_PARTICLES = [
  { color: "hsla(165, 80%, 43%, 0.28)", delay: "0ms", duration: "7.4s", left: "12%", size: "8px", top: "20%" },
  { color: "hsla(270, 75%, 60%, 0.24)", delay: "1.2s", duration: "9.2s", left: "24%", size: "10px", top: "74%" },
  { color: "hsla(200, 90%, 50%, 0.26)", delay: "0.8s", duration: "8.6s", left: "72%", size: "12px", top: "26%" },
  { color: "hsla(165, 80%, 43%, 0.22)", delay: "2.4s", duration: "10.4s", left: "84%", size: "7px", top: "68%" },
  { color: "hsla(0, 0%, 100%, 0.18)", delay: "1.6s", duration: "8s", left: "38%", size: "6px", top: "34%" },
  { color: "hsla(270, 75%, 60%, 0.18)", delay: "2.1s", duration: "9.8s", left: "60%", size: "9px", top: "82%" },
] as const;
