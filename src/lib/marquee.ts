export interface MarqueePartner {
  id: string;
  name: string;
  sector: string;
}

export const MARQUEE_COPY = {
  badge: "Trusted Ecosystem",
  caption: "Growing businesses and digital teams powered by Techno Dorbit",
} as const;

export const MARQUEE_PARTNERS: MarqueePartner[] = [
  { id: "aurelia", name: "Aurelia", sector: "SaaS Systems" },
  { id: "quorum", name: "quorum.", sector: "Fintech" },
  { id: "oakridge", name: "Oakridge", sector: "E-Commerce" },
  { id: "meridian", name: "meridian/co", sector: "Enterprise" },
  { id: "crestwave", name: "Crestwave", sector: "Motion & Media" },
  { id: "nordik", name: "Nordik", sector: "Cloud Ops" },
  { id: "velora", name: "Velora", sector: "Mobile Apps" },
  { id: "solstice", name: "Solstice", sector: "Retail Tech" },
];
