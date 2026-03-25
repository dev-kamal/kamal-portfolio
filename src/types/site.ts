export type NavItem = {
  href: string;
  label: string;
};

export type SiteConfig = {
  contactEmail: string;
  description: string;
  footerNote: string;
  name: string;
  nav: NavItem[];
  url: string;
};
