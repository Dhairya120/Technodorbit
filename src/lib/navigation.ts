export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_BRAND = {
  name: "Techno Dorbit",
  tagline: "Web, Apps & Digital Systems",
  logoSrc: "/logo.png",
  logoAlt: "Techno Dorbit official logo",
  href: "#top",
} as const;

export const NAV_CTA = {
  label: "Get a Quote",
  mobileLabel: "Get Quote",
  href: "#contact",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: "services", label: "Services", href: "#services" },
  { id: "how-it-works", label: "How It Works", href: "#how-it-works" },
  { id: "solutions", label: "Solutions", href: "#integrations" },
  { id: "testimonials", label: "Testimonials", href: "#customers" },
  { id: "faq", label: "FAQ", href: "#faq" },
];
