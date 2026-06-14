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
    title: "Cut Your IT Costs",
    description:
      "Move your business to the cloud and reduce infrastructure spend by up to 40%. No disruption to your operations — we handle the transition end to end.",
    outcome: "Up to 40% lower IT spend",
  },
  {
    id: "ai",
    title: "Put AI to Work",
    description:
      "Automate repetitive tasks, speed up decision-making, and free your team to focus on what matters. We implement AI that delivers results in weeks, not years.",
    outcome: "Hundreds of hours saved per quarter",
  },
  {
    id: "platform",
    title: "Fix Slow Internal Systems",
    description:
      "When your tools are slowing your people down, revenue suffers. We replace clunky processes with systems your team will actually use.",
    outcome: "Faster teams, fewer bottlenecks",
  },
  {
    id: "data",
    title: "Turn Data into Decisions",
    description:
      "Most businesses are sitting on valuable data they can't use. We connect your systems and surface the insights that drive better business decisions.",
    outcome: "One clear view of your business",
  },
  {
    id: "security",
    title: "Protect the Business",
    description:
      "A single breach can cost more than years of prevention. We identify your vulnerabilities and close them — before someone else finds them first.",
    outcome: "Risk reduced, reputation protected",
  },
  {
    id: "strategy",
    title: "Technology Strategy",
    description:
      "Not sure where to invest next? We give you an independent view of your options, help you avoid expensive mistakes, and build a plan the board can get behind.",
    outcome: "A plan the board can back",
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];
