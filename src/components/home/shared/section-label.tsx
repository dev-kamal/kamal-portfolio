type SectionLabelProps = {
  label: string;
  number: string;
};

export function SectionLabel({ label, number }: SectionLabelProps) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="text-primary font-mono text-xs tracking-[0.26em]">
        {number}
      </span>
      <span className="bg-primary/35 h-px w-8" />
      <span className="text-muted-foreground font-mono text-xs tracking-[0.26em] uppercase">
        {label}
      </span>
    </div>
  );
}
