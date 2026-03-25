import { ArrowUpRight } from "lucide-react";

import { AppIcon } from "@/components/home/shared/app-icon";
import { Card } from "@/components/ui/card";
import type { PortfolioSnapshot } from "@/types/portfolio";

type ContactSidebarProps = {
  contact: PortfolioSnapshot["contact"];
};

export function ContactSidebar({ contact }: ContactSidebarProps) {
  return (
    <div className="space-y-6">
      <Card className="space-y-4 rounded-[1.4rem] p-5">
        {contact.details.map((detail) => (
          <div className="flex items-center gap-3" key={detail.label}>
            <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-xl">
              <AppIcon className="text-primary" name={detail.icon} />
            </div>
            <div>
              <p className="font-display text-sm font-semibold">
                {detail.label}
              </p>
              <p className="text-muted-foreground text-xs">{detail.value}</p>
            </div>
          </div>
        ))}
      </Card>

      <div className="space-y-3">
        {contact.methods.map((method) => {
          const isExternal = method.href.startsWith("http");

          return (
            <a
              className="glass-card group border-border/70 hover:border-primary/20 flex items-center gap-4 rounded-xl border p-4"
              href={method.href}
              key={method.href}
              rel={isExternal ? "noreferrer" : undefined}
              target={isExternal ? "_blank" : undefined}
            >
              <div className="bg-muted group-hover:bg-primary/10 flex h-10 w-10 items-center justify-center rounded-xl transition-colors">
                <AppIcon
                  className="text-muted-foreground group-hover:text-primary"
                  name={method.icon}
                />
              </div>
              <div className="flex-1">
                <p className="font-display text-sm font-semibold">
                  {method.sublabel}
                </p>
                <p className="text-muted-foreground font-mono text-[11px]">
                  {method.label}
                </p>
              </div>
              <ArrowUpRight
                className="text-muted-foreground/40 group-hover:text-primary"
                size={14}
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
