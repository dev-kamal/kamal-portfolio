"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";

import type { IntroGreeting } from "@/lib/intro-loader";

type IntroLoaderPanelProps = {
  greeting: IntroGreeting;
  index: number;
  total: number;
};

export function IntroLoaderPanel({
  greeting,
  index,
  total,
}: IntroLoaderPanelProps) {
  const reduceMotion = useReducedMotion();
  const progress = `${((index + 1) / total) * 100}%`;
  const style = {
    "--intro-accent": greeting.accent,
    "--intro-glow": greeting.glow,
  } as CSSProperties;

  return (
    <div className="intro-loader__panel" style={style}>
      <div className="intro-loader__halo intro-loader__halo--primary" />
      <div className="intro-loader__halo intro-loader__halo--secondary" />

      <div className="intro-loader__copy">
        <span className="intro-loader__language">{greeting.language}</span>
        <div className="intro-loader__word-shell">
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              animate={{ filter: "blur(0px)", opacity: 1, y: 0, scale: 1 }}
              className="intro-loader__word motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:slide-in-from-bottom-3 motion-safe:duration-500"
              exit={{ filter: "blur(4px)", opacity: 0, y: -10, scale: 0.985 }}
              initial={{ filter: "blur(6px)", opacity: 0, y: 12, scale: 1.015 }}
              key={greeting.label}
              transition={
                reduceMotion
                  ? { duration: 0.12 }
                  : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
              }
            >
              {greeting.label}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <div className="intro-loader__meta">
        <span className="intro-loader__counter">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="intro-loader__progress" role="presentation">
        <span className="intro-loader__progress-fill" style={{ width: progress }} />
      </div>
    </div>
  );
}
