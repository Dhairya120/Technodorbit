export type AssuranceIconId = "ownership" | "security" | "access" | "docs";

export interface AssurancePillar {
  id: string;
  icon: AssuranceIconId;
  title: string;
  description: string;
}

export const ASSURANCE_COPY = {
  heading: "Your code stays yours",
  description:
    "Techno Dorbit builds software, codebases and brand assets you completely own — clean architecture and private systems by default.",
} as const;

export const ASSURANCE_PILLARS: AssurancePillar[] = [
  {
    id: "source-ownership",
    icon: "ownership",
    title: "100% source ownership",
    description:
      "Every website, app, CRM repo and brand asset deploys directly to your own GitHub, server or cloud account.",
  },
  {
    id: "security-built-in",
    icon: "security",
    title: "Security built in",
    description:
      "HTTPS encryption, input validation, strict API controls and clean dependencies are baked into every launch.",
  },
  {
    id: "role-based-access",
    icon: "access",
    title: "Role-based access",
    description:
      "Admins, sales staff and clients only view the dashboards, orders and records meant for their role.",
  },
  {
    id: "clean-docs-support",
    icon: "docs",
    title: "Clean docs & support",
    description:
      "Structured handoff docs, Core Web Vitals optimization and reliable ongoing engineering keep teams scaling.",
  },
];
