import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
      {children}
    </div>
  );
}
