"use client";

import { useEffect, useState } from "react";

import { DesktopNav } from "@/components/home/navigation/desktop-nav";
import { BrandMark } from "@/components/home/shared/brand-mark";
import { MobileNav } from "@/components/home/navigation/mobile-nav";
import ThemeToggle from "@/components/ui/theme-toggle";
import type { NavItem } from "@/types/portfolio";

type HomeNavigationProps = {
  items: NavItem[];
  logoLabel: string;
};

export function HomeNavigation({ items, logoLabel }: HomeNavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(items[0]?.href ?? "#about");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" },
    );

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    document
      .querySelectorAll("section[id]")
      .forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={`relative mt-4 flex items-center justify-between rounded-[1.4rem] px-5 py-3 transition-all duration-500 ${
        scrolled ? "nav-glass" : "bg-transparent"
      }`}
    >
      <a className="group flex items-center gap-3" href="#">
        <BrandMark className="h-10 w-10" label={logoLabel} />
        <span className="font-display text-lg font-semibold tracking-tight">
          {logoLabel}
        </span>
      </a>

      <div className="flex items-center gap-3">
        <DesktopNav activeHref={activeHref} items={items} />
        <ThemeToggle />
        <MobileNav
          items={items}
          onNavigate={() => setOpen(false)}
          open={open}
          setOpen={setOpen}
        />
      </div>
    </div>
  );
}
