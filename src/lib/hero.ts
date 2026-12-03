export interface WorkspaceFeedItem {
  id: string;
  category: string;
  title: string;
  status: string;
  summary: string;
}

export interface WorkspaceMetricCard {
  id: string;
  figure: string;
  title: string;
  subtitle: string;
}

export const HERO_COPY = {
  headline: "What if your digital systems worked as fast as your vision?",
  subheadline:
    "Techno Dorbit engineers custom websites, mobile apps, CRM & ERP suites, SEO and brand visuals built for lasting scale.",
  ctaLabel: "Start a Project",
  scrollCuePrefix: "Scroll",
  scrollCueSuffix: "to open",
  backdropBrand: "Techno Dorbit",
} as const;

export const HERO_SERVICES_PREVIEW = [
  "Website Development",
  "App Development",
  "CRM Systems",
  "ERP Systems",
  "SEO",
  "Graphic Design",
  "Animated Videos",
  "WordPress & Shopify",
] as const;

export const HERO_WORKSPACE_FEED: WorkspaceFeedItem[] = [
  {
    id: "web",
    category: "Web & Commerce",
    title: "Custom React & Shopify Storefront",
    status: "Live",
    summary: "Conversion-focused architecture built for sub-second speed and clean SEO.",
  },
  {
    id: "crm-erp",
    category: "Enterprise Systems",
    title: "Unified CRM & ERP Pipeline",
    status: "Synced",
    summary: "Real-time leads, billing, inventory and approvals in one dashboard.",
  },
  {
    id: "apps",
    category: "Mobile & Product",
    title: "Cross-Platform Client App",
    status: "Ready",
    summary: "Native-feel iOS and Android workflows engineered around end users.",
  },
  {
    id: "brand",
    category: "Design & Motion",
    title: "Brand Identity & Animated Reel",
    status: "Active",
    summary: "Sharp graphic systems and animated product explainers crafted consistently.",
  },
];

export const HERO_WORKSPACE_METRICS: WorkspaceMetricCard[] = [
  {
    id: "builds",
    figure: "8",
    title: "core services",
    subtitle: "integrated end-to-end",
  },
  {
    id: "uptime",
    figure: "99.9%",
    title: "reliability",
    subtitle: "across deployed platforms",
  },
  {
    id: "speed",
    figure: "3.4x",
    title: "faster delivery",
    subtitle: "with modular workflows",
  },
];
