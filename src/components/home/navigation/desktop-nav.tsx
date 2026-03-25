"use client";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import type { NavItem } from "@/types/portfolio";

type DesktopNavProps = {
  activeHref: string;
  items: NavItem[];
};

export function DesktopNav({ activeHref, items }: DesktopNavProps) {
  return (
    <div className="hidden items-center gap-1 md:flex">
      {items.map((item) => (
        <a
          className="text-muted-foreground hover:text-foreground relative rounded-full px-4 py-2 text-sm transition-colors"
          href={item.href}
          key={item.href}
        >
          {activeHref === item.href ? (
            <motion.span
              className="bg-primary/8 absolute inset-0 rounded-full"
              layoutId="active-nav"
              transition={{ bounce: 0.15, duration: 0.45, type: "spring" }}
            />
          ) : null}
          <span className="relative z-10">{item.label}</span>
        </a>
      ))}

      <div className="ml-3">
        <Button asChild size="sm">
          <a href="#contact">Let&apos;s Talk</a>
        </Button>
      </div>
    </div>
  );
}
