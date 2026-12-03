export interface ProcessStepItem {
  id: string;
  number: string;
  layerLabel: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_COPY = {
  heading: "How we turn ideas into reliable digital growth",
} as const;

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    id: "discovery",
    number: "1",
    layerLabel: "About & Discovery",
    title: "Understand your goals and customers",
    description:
      "We start by understanding your business model, audience and daily workflows—creating a clear roadmap tailored for Indian or international markets.",
  },
  {
    id: "engineering",
    number: "2",
    layerLabel: "Design & Development",
    title: "Build your website, app, CRM or ERP",
    description:
      "Our team develops custom websites, WordPress and Shopify stores, scalable applications, custom CRM & ERP software, branding and animated videos.",
  },
  {
    id: "launch",
    number: "3",
    layerLabel: "SEO & Digital Growth",
    title: "Launch cleanly and attract more leads",
    description:
      "We take your solution live with SEO optimization built in and help grow online visibility through Google Ads, Meta Ads and social media campaigns.",
  },
];

export const LAYER_INDEX_NODES = [
  { left: "18%", top: "22%", tint: "#00D9FF" },
  { left: "46%", top: "58%", tint: "#00E6B8" },
  { left: "70%", top: "30%", tint: "#00D9FF" },
  { left: "84%", top: "66%", tint: "#00E6B8" },
  { left: "30%", top: "74%", tint: "#00D9FF" },
] as const;
