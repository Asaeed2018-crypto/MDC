// Single source of truth for brand colour tokens.
// Tailwind classes reference these via the config; JS components can import here.
export const colors = {
  depth: "#0E1E2C",
  signalBlue: "#1666C2",
  sky: "#5BA3F5",
  slate: "#3D5E7C",
  electricTeal: "#00E5FF",
  ice: "#F0F7FF",
  alabaster: "#F8F9FA",
} as const;

export const services = [
  {
    id: "cloud",
    title: "Cloud Architecture",
    description:
      "Design and migrate enterprise workloads to AWS, Azure, or GCP. We engineer for resilience, cost-efficiency, and developer velocity from day one.",
  },
  {
    id: "ai",
    title: "AI Implementation",
    description:
      "Embed practical AI — from LLM-powered workflows to custom ML pipelines — directly into your products and internal operations.",
  },
  {
    id: "platform",
    title: "Platform & ITSM Advisory",
    description:
      "Streamline service delivery with modern ITSM tooling, platform engineering practices, and internal developer portals that actually get used.",
  },
  {
    id: "data",
    title: "Data & Integration",
    description:
      "Unify fragmented data estates with event-driven architecture, API strategy, and a modern data stack built for real-time insight.",
  },
  {
    id: "security",
    title: "Security & Compliance",
    description:
      "Identify gaps, meet regulatory requirements, and bake security into the SDLC so compliance is a by-product of engineering, not a sprint blocker.",
  },
  {
    id: "strategy",
    title: "Technology Strategy",
    description:
      "Translate board-level ambition into actionable technology roadmaps, vendor selection, and build-vs-buy decisions backed by independent advice.",
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];
