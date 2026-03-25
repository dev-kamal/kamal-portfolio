import { ArrowUp } from "lucide-react";

import { BrandMark } from "@/components/home/shared/brand-mark";
import { AppIcon } from "@/components/home/shared/app-icon";
import { PageShell } from "@/components/layout/page-shell";
import { siteConfig } from "@/lib/site";
import type { FooterContent } from "@/types/portfolio";

type HomeFooterProps = {
  footer: FooterContent;
};

export function HomeFooter({ footer }: HomeFooterProps) {
  const logoLabel = siteConfig.name.split(/\s+/)[0] || siteConfig.name;

  return (
    <footer className="border-border/50 border-t py-12">
      <PageShell>
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <BrandMark
              className="h-8 w-8 rounded-lg"
              label={logoLabel}
              textClassName="text-sm"
            />
            <span className="font-display text-sm font-semibold">{logoLabel}</span>
          </div>

          <p className="text-muted-foreground text-center text-xs">
            © {footer.year} {footer.note}
          </p>

          <div className="flex items-center gap-3">
            {footer.socialLinks.map((item) => {
              const isExternal = item.href.startsWith("http");

              return (
                <a
                  aria-label={item.label}
                  className="text-muted-foreground hover:text-primary flex h-8 w-8 items-center justify-center rounded-lg"
                  href={item.href}
                  key={item.href}
                  rel={isExternal ? "noreferrer" : undefined}
                  target={isExternal ? "_blank" : undefined}
                >
                  <AppIcon name={item.icon} size={14} />
                </a>
              );
            })}
            <span className="bg-border mx-1 h-4 w-px" />
            <a
              className="bg-muted text-muted-foreground hover:text-primary flex h-8 w-8 items-center justify-center rounded-lg"
              href="#"
            >
              <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </PageShell>
    </footer>
  );
}
