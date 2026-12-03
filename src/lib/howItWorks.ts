export interface ProcessStepItem {
  id: string;
  number: string;
  layerLabel: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_COPY = {
  heading: "Three layers from discovery to live scale",
} as const;

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    id: "discovery",
    number: "1",
    layerLabel: "Scope & brand system",
    title: "Map your goals and systems",
    description:
      "Share your product vision, customer workflows and tools once. Techno Dorbit audits the full scope before a single screen is built.",
  },
  {
    id: "engineering",
    number: "2",
    layerLabel: "Engineered core",
    title: "Architect web, apps & ERP",
    description:
      "We build responsive Next.js & Shopify storefronts, cross-platform mobile apps and custom CRM pipelines under one clean architecture.",
  },
  {
    id: "launch",
    number: "3",
    layerLabel: "Live digital scale",
    title: "Launch, rank & scale visually",
    description:
      "Ship cleanly to production with technical SEO built in, then amplify demand with sharp UI collateral and 60fps animated reels.",
  },
];

export const LAYER_INDEX_NODES = [
  { left: "18%", top: "22%", tint: "#00D9FF" },
  { left: "46%", top: "58%", tint: "#00E6B8" },
  { left: "70%", top: "30%", tint: "#00D9FF" },
  { left: "84%", top: "66%", tint: "#00E6B8" },
  { left: "30%", top: "74%", tint: "#00D9FF" },
] as const;
