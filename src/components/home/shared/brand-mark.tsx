import { cn } from "@/utils/cn";

type BrandMarkProps = {
  className?: string;
  label: string;
  textClassName?: string;
};

export function BrandMark({
  className,
  label,
  textClassName,
}: BrandMarkProps) {
  const initial = label.trim().charAt(0).toUpperCase() || "K";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "glass-card bg-primary/10 flex items-center justify-center rounded-xl",
        className,
      )}
    >
      <span
        className={cn(
          "gradient-text font-display text-lg font-bold leading-none",
          textClassName,
        )}
      >
        {initial}
      </span>
    </span>
  );
}
