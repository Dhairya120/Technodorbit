export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_BRAND = {
  name: "Techno Dorbit",
  tagline: "Web, Apps, CRM, ERP & Marketing",
  logoSrc: "/logo.png",
  logoAlt: "Techno Dorbit logo — Website Development & Digital Solutions",
  href: "/",
} as const;

export const NAV_CTA = {
  label: "Start a Project",
  mobileLabel: "Start Project",
  href: "/contact",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "services", label: "All 10 Services", href: "/services" },
  { id: "about", label: "About Techno Dorbit", href: "/about" },
  { id: "how-it-works", label: "How We Work", href: "/#how-it-works" },
  { id: "faq", label: "FAQ", href: "/#faq" },
  { id: "contact", label: "Start a Project", href: "/contact" },
];
