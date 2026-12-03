export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  initials: string;
  role: string;
  company: string;
  serviceTag: string;
  accent: "cyan" | "aqua" | "blue";
}

export interface TestimonialColumnSpec {
  id: string;
  direction: "up" | "down";
  durationSec: number;
  items: TestimonialItem[];
}

export const TESTIMONIALS_COPY = {
  heading: "Trusted for systems built to last",
  description:
    "Founders, operations directors and ecommerce teams rely on Techno Dorbit for websites, custom software and visual campaigns shipped without shortcuts.",
} as const;

export const TESTIMONIAL_COLUMNS: TestimonialColumnSpec[] = [
  {
    id: "col-1-up",
    direction: "up",
    durationSec: 34,
    items: [
      {
        id: "t-aurelia",
        quote:
          "Techno Dorbit rebuilt our sluggish storefront into a sub-second Next.js architecture. Organic traffic rose cleanly and mobile checkout conversion jumped within six weeks.",
        author: "Rohan Mehta",
        initials: "RM",
        role: "Co-Founder",
        company: "Aurelia Commerce",
        serviceTag: "Next.js Storefront",
        accent: "cyan",
      },
      {
        id: "t-quorum",
        quote:
          "Replacing four disconnected spreadsheets with a custom CRM & billing dashboard changed how our sales floor operates every morning. Zero manual handoffs now.",
        author: "Ananya Deshmukh",
        initials: "AD",
        role: "Head of Operations",
        company: "Quorum Health",
        serviceTag: "Custom CRM & ERP",
        accent: "aqua",
      },
      {
        id: "t-velora",
        quote:
          "Their cross-platform mobile team delivered iOS and Android builds from one clean architecture, hitting 60fps scroll fluidity and clean App Store approval on the first pass.",
        author: "Daniel Park",
        initials: "DP",
        role: "Product Lead",
        company: "Velora Mobility",
        serviceTag: "Mobile Apps",
        accent: "blue",
      },
      {
        id: "t-solstice",
        quote:
          "Our technical SEO audit and schema rollout fixed index bloat overnight. Core Web Vitals turned green across all 400 landing pages and inbound demos doubled.",
        author: "Priya Nair",
        initials: "PN",
        role: "Growth Director",
        company: "Solstice Cloud",
        serviceTag: "Technical SEO",
        accent: "cyan",
      },
    ],
  },
  {
    id: "col-2-down",
    direction: "down",
    durationSec: 38,
    items: [
      {
        id: "t-oakridge",
        quote:
          "They redesigned our entire Shopify Plus catalog with lightning variant switching and slide-over bundles. Average order value lifted without adding a single heavy script.",
        author: "Hannah Kapoor",
        initials: "HK",
        role: "VP of Ecommerce",
        company: "Oakridge Goods",
        serviceTag: "Shopify Stores",
        accent: "aqua",
      },
      {
        id: "t-meridian",
        quote:
          "From discovery wireframes to multi-warehouse ERP inventory alerts, Techno Dorbit engineered software our warehouse managers adopted on day one without training.",
        author: "Vikram Sethi",
        initials: "VS",
        role: "Managing Director",
        company: "Meridian Logistics",
        serviceTag: "ERP Automation",
        accent: "cyan",
      },
      {
        id: "t-crestwave",
        quote:
          "Their brand design and 60fps animated product explainer finally explained what our SaaS does in twelve seconds flat. Prospects actually reference the video on calls.",
        author: "Claire Bennett",
        initials: "CB",
        role: "Marketing Lead",
        company: "Crestwave Studio",
        serviceTag: "Animated Videos",
        accent: "blue",
      },
      {
        id: "t-nordik",
        quote:
          "We migrated our editorial site to modular custom WordPress blocks. Marketing ships campaign pages in ten minutes now instead of filing engineering tickets.",
        author: "Lukas Lindqvist",
        initials: "LL",
        role: "Editorial Director",
        company: "Nordik Systems",
        serviceTag: "WordPress CMS",
        accent: "aqua",
      },
    ],
  },
  {
    id: "col-3-up",
    direction: "up",
    durationSec: 36,
    items: [
      {
        id: "t-kestrel",
        quote:
          "Clean TypeScript, full GitHub ownership, and structured API docs meant our internal engineers picked up the codebase seamlessly the week after launch.",
        author: "Arjun Kulkarni",
        initials: "AK",
        role: "CTO",
        company: "Kestrel FinTech",
        serviceTag: "Full-Stack Web",
        accent: "blue",
      },
      {
        id: "t-vantage",
        quote:
          "Having UI/UX design, frontend engineering and WhatsApp CRM notifications handled by one cohesive studio saved months of agency coordination.",
        author: "Meera Joshi",
        initials: "MJ",
        role: "Founder",
        company: "Vantage Realty",
        serviceTag: "UI / UX & CRM",
        accent: "cyan",
      },
      {
        id: "t-helix",
        quote:
          "Every campaign visual, social kit and website hero animation shares the exact same sharp motion grammar. Our brand looks twice its headcount online.",
        author: "Devon Brooks",
        initials: "DB",
        role: "Brand Director",
        company: "Helix Robotics",
        serviceTag: "Graphic Design",
        accent: "aqua",
      },
      {
        id: "t-arbor",
        quote:
          "Webhook reliability, Stripe billing sync and role permissions worked reliably at peak traffic from launch hour one. Rare to find design and backend depth together.",
        author: "Neha Malhotra",
        initials: "NM",
        role: "Product Manager",
        company: "Arbor Retail",
        serviceTag: "Cloud & APIs",
        accent: "cyan",
      },
    ],
  },
];
