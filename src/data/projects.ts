export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  client?: string;
  description: string;
  deliverables: string[];
  coverImage?: string;
  stats?: { label: string; value: string }[];
}

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "elysian",
    number: "01",
    title: "Elysian Studio",
    tagline: "Atmospheric Brand Identity & Spatial UI",
    category: "Brand & Digital Experience",
    year: "2024",
    client: "Elysian Architecture",
    description: "A minimal, monochrome digital editorial experience crafted for an architectural firm, highlighting structural rhythm and spatial materials.",
    deliverables: ["Visual Identity", "Digital Design System", "Interactive Prototype"],
    stats: [
      { label: "Role", value: "Lead Designer" },
      { label: "Platform", value: "Web / Spatial" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    id: "chronos",
    number: "02",
    title: "Chronos OS",
    tagline: "Distraction-Free Desktop Interface System",
    category: "Product & Systems Design",
    year: "2024",
    client: "Chronos Technologies",
    description: "System design focused on human attention spans, utilizing deep grays, subtle typographic weights, and tactile gestures.",
    deliverables: ["Design System", "Interaction Guidelines", "Micro-Motion"],
    stats: [
      { label: "Role", value: "Product Architect" },
      { label: "Platform", value: "macOS / iPadOS" },
      { label: "Year", value: "2024" }
    ]
  },
  {
    id: "kura",
    number: "03",
    title: "Kura Protocol",
    tagline: "Institutional Financial Analytics Interface",
    category: "Fintech & Data Visualization",
    year: "2023",
    client: "Kura Capital",
    description: "Simplifying dense liquidity movements into quiet, intuitive charts with dark slate surfaces and high-contrast numerical hierarchies.",
    deliverables: ["Data Visualization", "User Research", "Component Library"],
    stats: [
      { label: "Role", value: "Senior UX Designer" },
      { label: "Platform", value: "Web App" },
      { label: "Year", value: "2023" }
    ]
  }
];

