import { PageShell } from "@/components/layout/page-shell";
import { HomeNavigation } from "@/components/home/navigation/home-navigation";
import { siteConfig } from "@/lib/site";
import type { NavItem } from "@/types/portfolio";

type HomeHeaderProps = {
  items: NavItem[];
};

export function HomeHeader({ items }: HomeHeaderProps) {
  const logoLabel = siteConfig.name.split(/\s+/)[0] || siteConfig.name;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <PageShell>
        <HomeNavigation items={items} logoLabel={logoLabel} />
      </PageShell>
    </header>
  );
}
