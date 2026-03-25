"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const storageKey = "portfolio-theme";
const themeChangeEvent = "portfolio-theme-change";

type Theme = "light" | "midnight";

function getThemeSnapshot(): Theme {
  const storedTheme = window.localStorage.getItem(storageKey);

  if (storedTheme === "light" || storedTheme === "midnight") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "midnight"
    : "light";
}

function subscribeToTheme(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  window.addEventListener("storage", callback);
  window.addEventListener(themeChangeEvent, callback);
  mediaQuery.addEventListener("change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(themeChangeEvent, callback);
    mediaQuery.removeEventListener("change", callback);
  };
}

function subscribeToMount() {
  return () => undefined;
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function getMountSnapshot() {
  return true;
}

function getServerMountSnapshot() {
  return false;
}

export default function ThemeToggle() {
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getMountSnapshot,
    getServerMountSnapshot,
  );
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const isMidnight = mounted && theme === "midnight";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "midnight" ? "light" : "midnight";

    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(storageKey, nextTheme);
    window.dispatchEvent(new Event(themeChangeEvent));
  };

  return (
    <button
      aria-label="Toggle theme"
      aria-pressed={isMidnight}
      className="glass-card border-border/70 text-foreground hover:border-primary/20 hover:text-primary flex h-10 w-10 items-center justify-center rounded-xl border"
      onClick={toggleTheme}
      type="button"
    >
      <span aria-hidden="true" className={mounted ? "opacity-100" : "opacity-0"}>
        {isMidnight ? <Sun size={16} /> : <Moon size={16} />}
      </span>
    </button>
  );
}
