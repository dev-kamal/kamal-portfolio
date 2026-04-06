import { AppIcon } from "@/components/home/shared/app-icon";
import type { SocialLink } from "@/types/portfolio";

type HeroSocialLinksProps = {
  items: SocialLink[];
};

export function HeroSocialLinks({ items }: HeroSocialLinksProps) {
  return (
    <div className="flex items-center justify-center gap-3 md:justify-start">
      {items.map((item) => {
        const isExternal = item.href.startsWith("http");
        const isMail = item.href.startsWith("mailto:");

        return (
          <a
            aria-label={item.label}
            className="glass-card group border-border/70 hover:border-primary/30 flex h-11 w-11 items-center justify-center rounded-xl border"
            href={item.href}
            key={item.href}
            rel={isExternal ? "noreferrer" : undefined}
            target={isExternal ? "_blank" : undefined}
          >
            <AppIcon
              className="text-muted-foreground group-hover:text-primary"
              name={item.icon}
              size={18}
            />
          </a>
        );
      })}
    </div>
  );
}
