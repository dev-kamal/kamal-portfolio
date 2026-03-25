"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import type { NavItem } from "@/types/portfolio";

type MobileNavProps = {
  items: NavItem[];
  onNavigate: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

export function MobileNav({
  items,
  onNavigate,
  open,
  setOpen,
}: MobileNavProps) {
  return (
    <div className="md:hidden">
      <button
        aria-expanded={open}
        aria-label="Toggle navigation"
        className="text-foreground"
        onClick={() => setOpen(!open)}
        type="button"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="glass-card-strong border-border/70 absolute top-full right-0 left-0 mt-3 rounded-2xl border p-5"
            exit={{ opacity: 0, y: -16 }}
            initial={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            {items.map((item, index) => (
              <a
                className="border-border/50 text-muted-foreground hover:text-primary motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-left-3 motion-safe:duration-500 flex items-center gap-3 border-b py-4 text-sm transition-colors last:border-b-0"
                href={item.href}
                key={item.href}
                onClick={onNavigate}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <span className="text-primary font-mono text-[11px]">
                  0{index + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
