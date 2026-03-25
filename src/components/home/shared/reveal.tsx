"use client";

import type { ReactNode } from "react";
import { useRef, useSyncExternalStore } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

function getIntroReady() {
  return document.documentElement.dataset.introLoader !== "show";
}

function subscribeToIntroReady(onStoreChange: () => void) {
  const root = document.documentElement;
  const observer = new MutationObserver(() => onStoreChange());

  observer.observe(root, {
    attributeFilter: ["data-intro-loader"],
    attributes: true,
  });

  return () => observer.disconnect();
}

function useIntroReady() {
  return useSyncExternalStore(
    subscribeToIntroReady,
    getIntroReady,
    () => false,
  );
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { margin: "-80px", once: true });
  const reduceMotion = useReducedMotion();
  const introReady = useIntroReady();
  const isVisible = reduceMotion || (introReady && inView);

  return (
    <motion.div
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      ref={ref}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
