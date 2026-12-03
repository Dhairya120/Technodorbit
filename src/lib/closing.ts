export const CLOSING_CTA_COPY = {
  heading: "Ready when your business is",
  subtitle:
    "Tell us about your website, mobile app or custom software idea. Our team replies with a simple, clear plan.",
  primaryLabel: "Email technodorbit@gmail.com",
  primaryHref:
    "mailto:technodorbit@gmail.com?subject=Project%20Enquiry%20-%20Techno%20Dorbit",
  secondaryLabel: "Call +91 96875 67294",
  secondaryHref: "tel:+919687567294",
} as const;

export interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumnGroup {
  title: string;
  links: readonly FooterLinkItem[];
}

export const FOOTER_BRAND = {
  name: "Techno Dorbit",
  logoSrc: "/logo.png",
  logoAlt: "Techno Dorbit official logo",
  description:
    "Custom websites, mobile apps, business software and brand visuals engineered to help companies grow.",
  email: "technodorbit@gmail.com",
  emailHref: "mailto:technodorbit@gmail.com",
  phone: "+91 96875 67294",
  phoneHref: "tel:+919687567294",
  instagramHandle: "@technodorbit",
  instagramHref: "https://www.instagram.com/technodorbit/",
  copyright: "© 2026 Techno Dorbit. All rights reserved.",
} as const;

export const FOOTER_COLUMNS: readonly FooterColumnGroup[] = [
  {
    title: "Capabilities",
    links: [
      { label: "Overview", href: "#top" },
      { label: "Services", href: "#services" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Capabilities hub", href: "#integrations" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Custom websites", href: "#services" },
      { label: "Shopify & stores", href: "#integrations" },
      { label: "Mobile apps", href: "#integrations" },
      { label: "CRM & ERP", href: "#integrations" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Code ownership", href: "#privacy" },
      { label: "Client stories", href: "#customers" },
      { label: "Simple FAQ", href: "#faq" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "+91 96875 67294", href: "tel:+919687567294" },
      { label: "technodorbit@gmail.com", href: "mailto:technodorbit@gmail.com" },
      {
        label: "Instagram (@technodorbit)",
        href: "https://www.instagram.com/technodorbit/",
        external: true,
      },
      { label: "Back to top", href: "#top" },
    ],
  },
] as const;
