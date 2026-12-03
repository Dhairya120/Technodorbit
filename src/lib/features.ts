export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  windowTitle: string;
}

export interface ToneVariant {
  id: string;
  label: string;
  prompt: string;
  headline: string;
  body: string;
}

export interface OpsModule {
  name: string;
  meta: string;
}

export interface CreativeToggleItem {
  id: string;
  title: string;
  schedule: string;
  defaultEnabled: boolean;
}

export const FEATURE_SHOWCASE_COPY = {
  heading: "One studio for every digital system you scale",
} as const;

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: "web-commerce",
    number: "1",
    title: "Websites, WordPress & Shopify",
    description:
      "Share your goals once. Techno Dorbit engineers fast React web apps, WordPress builds and conversion-focused Shopify stores tailored to your brand.",
    windowTitle: "Storefront",
  },
  {
    id: "crm-erp",
    number: "2",
    title: "Custom CRM & ERP Systems",
    description:
      "Disconnected spreadsheets, leads and billing become one structured platform linking every team action back to live business data.",
    windowTitle: "Operations",
  },
  {
    id: "apps-seo",
    number: "3",
    title: "Mobile Apps & Technical SEO",
    description:
      "Launch smooth iOS and Android applications paired with clean schema, fast Core Web Vitals and compounding organic search growth.",
    windowTitle: "Growth",
  },
  {
    id: "design-motion",
    number: "4",
    title: "Graphic Design & Animated Videos",
    description:
      "Maintain one sharp brand language across UI systems, marketing collateral and 60fps animated product reels that explain what you do.",
    windowTitle: "Creative",
  },
];

export const WEB_VARIANTS: ToneVariant[] = [
  {
    id: "saas",
    label: "SaaS",
    prompt: "Build a fast Next.js product site",
    headline: "Release: Architecture Built for Conversion",
    body: "Responsive components, fluid typography reveals and sub-second page transitions crafted around your product narrative.",
  },
  {
    id: "shopify",
    label: "Shopify",
    prompt: "Shopify store built for fast checkout",
    headline: "Catalog: Tuned for Higher Average Order Value",
    body: "Custom Liquid & headless product sections, crisp variant selectors and fast mobile cart drawers ready for peak traffic.",
  },
  {
    id: "wordpress",
    label: "WordPress",
    prompt: "WordPress CMS updated in seconds",
    headline: "Publishing: Modular Blocks Without Code Friction",
    body: "Clean custom themes with structured SEO metadata, role permissions and instant page speed across desktop and mobile.",
  },
];

export const OPS_MODULES: OpsModule[] = [
  { name: "Sales CRM & Lead Routing", meta: "Real-time" },
  { name: "ERP Inventory & Billing", meta: "Automated" },
  { name: "WhatsApp & Email Sync", meta: "Connected" },
];

export const OPS_OUTCOMES = [
  "Lead capture routes straight into deals without manual copy-paste.",
  "Invoices, stock thresholds and approvals update in one view.",
  "Role-based dashboards keep leadership focused on live metrics.",
];

export const GROWTH_PREVIEW = {
  question: "How do apps and SEO compound after launch?",
  answer:
    "Smooth cross-platform mobile UX keeps users returning, while clean structured markup, fast loads and search architecture capture high-intent demand daily.",
  sources: ["Mobile App UX", "Technical SEO"],
} as const;

export const CREATIVE_ROUTINES: CreativeToggleItem[] = [
  {
    id: "identity",
    title: "Brand identity & UI design system",
    schedule: "Figma tokens & web kit",
    defaultEnabled: true,
  },
  {
    id: "motion",
    title: "60fps animated explainer reel",
    schedule: "Hero & launch campaigns",
    defaultEnabled: true,
  },
  {
    id: "collateral",
    title: "Social & campaign graphic suite",
    schedule: "Weekly campaign drops",
    defaultEnabled: false,
  },
];
