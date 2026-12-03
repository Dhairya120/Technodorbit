export const CLOSING_CTA_COPY = {
  heading: "Start a project with a partner you can rely on",
  subtitle:
    "Whether you need a custom website, WordPress or Shopify store, CRM, ERP, mobile app, SEO, branding, digital marketing or animated video — let’s plan it clearly together.",
  primaryLabel: "Email technodorbit@gmail.com",
  primaryHref:
    "mailto:technodorbit@gmail.com?subject=Start%20a%20Project%20-%20Techno%20Dorbit",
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
  logoAlt: "Techno Dorbit IT and digital solutions logo",
  description:
    "IT and digital solutions company helping Indian and international businesses grow through custom websites, apps, CRM, ERP, SEO, branding and digital marketing.",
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
    title: "Web & Apps",
    links: [
      { label: "Custom Website Development", href: "/services/custom-website-development" },
      { label: "WordPress Development", href: "/services/wordpress-development" },
      { label: "Shopify Development", href: "/services/shopify-development" },
      { label: "Application Development", href: "/services/application-development" },
    ],
  },
  {
    title: "Software & Growth",
    links: [
      { label: "CRM Development", href: "/services/crm-development" },
      { label: "ERP Development", href: "/services/erp-development" },
      { label: "SEO Services", href: "/services/seo-services" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
    ],
  },
  {
    title: "Brand & Company",
    links: [
      { label: "Graphic Design & Branding", href: "/services/graphic-design-branding" },
      { label: "Animated Videos", href: "/services/animated-videos-motion-graphics" },
      { label: "All 10 Services", href: "/services" },
      { label: "About Techno Dorbit", href: "/about" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Start a Project", href: "/contact" },
      { label: "+91 96875 67294", href: "tel:+919687567294" },
      { label: "technodorbit@gmail.com", href: "mailto:technodorbit@gmail.com" },
      {
        label: "Instagram (@technodorbit)",
        href: "https://www.instagram.com/technodorbit/",
        external: true,
      },
    ],
  },
] as const;
