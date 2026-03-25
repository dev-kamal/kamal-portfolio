"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import {
  INTRO_EXIT_MS,
  INTRO_GREETINGS,
  INTRO_STATIC_MS,
  INTRO_STEP_MS,
} from "@/lib/intro-loader";

import { IntroLoaderPanel } from "./intro-loader-panel";
import { IntroLoaderParticles } from "./intro-loader-particles";

type IntroLoaderPhase = "active" | "exiting" | "hidden";

function subscribeToLoaderMode() {
  return () => undefined;
}

function getLoaderModeSnapshot() {
  return document.documentElement.dataset.introLoader === "show"
    ? "show"
    : "skip";
}

function getLoaderModeServerSnapshot() {
  return "show";
}

export function IntroLoader() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<IntroLoaderPhase>("active");
  const loaderMode = useSyncExternalStore(
    subscribeToLoaderMode,
    getLoaderModeSnapshot,
    getLoaderModeServerSnapshot,
  );

  useEffect(() => {
    if (loaderMode !== "show") {
      return;
    }

    const root = document.documentElement;
    const timers: number[] = [];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const startExit = () => {
      root.dataset.introLoader = "done";
      setPhase("exiting");
      timers.push(window.setTimeout(() => setPhase("hidden"), INTRO_EXIT_MS));
    };

    if (reduceMotion.matches) {
      timers.push(window.setTimeout(startExit, INTRO_STATIC_MS));
    } else {
      INTRO_GREETINGS.slice(1).forEach((_, greetingIndex) => {
        timers.push(
          window.setTimeout(
            () => setIndex(greetingIndex + 1),
            INTRO_STEP_MS * (greetingIndex + 1),
          ),
        );
      });
      timers.push(
        window.setTimeout(startExit, INTRO_STEP_MS * INTRO_GREETINGS.length),
      );
    }

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [loaderMode]);

  if (loaderMode !== "show" || phase === "hidden") {
    return null;
  }

  return (
    <div aria-hidden="true" className="intro-loader" data-state={phase}>
      <IntroLoaderParticles />
      <IntroLoaderPanel
        greeting={INTRO_GREETINGS[index]}
        index={index}
        total={INTRO_GREETINGS.length}
      />
    </div>
  );
}
