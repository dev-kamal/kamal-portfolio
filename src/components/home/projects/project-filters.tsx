"use client";

import { motion } from "framer-motion";

type ProjectFiltersProps = {
  active: string;
  filters: string[];
  onSelect: (filter: string) => void;
};

export function ProjectFilters({
  active,
  filters,
  onSelect,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button
          className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
            active === filter
              ? "text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
          key={filter}
          onClick={() => onSelect(filter)}
          type="button"
        >
          {active === filter ? (
            <motion.span
              className="bg-primary absolute inset-0 rounded-full"
              layoutId="active-filter"
              transition={{ bounce: 0.15, duration: 0.45, type: "spring" }}
            />
          ) : null}
          <span className="relative z-10">{filter}</span>
        </button>
      ))}
    </div>
  );
}
