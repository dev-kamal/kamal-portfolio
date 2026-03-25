import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type SharedFieldProps = {
  error?: string;
  label: string;
};

type ContactFieldProps =
  | ({ as?: "input" } & SharedFieldProps &
      InputHTMLAttributes<HTMLInputElement>)
  | ({ as: "textarea" } & SharedFieldProps &
      TextareaHTMLAttributes<HTMLTextAreaElement>);

export function ContactField(props: ContactFieldProps) {
  const baseClass =
    "w-full rounded-xl border border-border bg-surface/80 px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-primary focus:shadow-[0_0_20px_color-mix(in_srgb,var(--primary)_10%,transparent)]";

  if (props.as === "textarea") {
    const { as: _as, error, label, className, ...fieldProps } = props;

    return (
      <div>
        <label className="text-muted-foreground mb-2 block text-xs font-medium tracking-[0.22em] uppercase">
          {label}
        </label>
        <textarea
          {...fieldProps}
          className={`${baseClass} resize-none ${className ?? ""}`}
        />
        {error ? <p className="mt-2 text-xs text-rose-500">{error}</p> : null}
      </div>
    );
  }

  const { error, label, className, ...fieldProps } = props;

  return (
    <div>
      <label className="text-muted-foreground mb-2 block text-xs font-medium tracking-[0.22em] uppercase">
        {label}
      </label>
      <input {...fieldProps} className={`${baseClass} ${className ?? ""}`} />
      {error ? <p className="mt-2 text-xs text-rose-500">{error}</p> : null}
    </div>
  );
}
