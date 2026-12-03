export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  year: string;
  client: string;
  duration: string;
  role: string;
  description: string;
  deliverables: string[];
  tools: string[];
  coverImage: string;
  aspect: string;
}

export interface Experience {
  role: string;
  company: string;
  location?: string;
  period: string;
  type: string;
  highlights: string[];
}

export interface Service {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
}

export const ANAGHA_DATA = {
  name: "Anagha K",
  role: "Senior Graphic Designer",
  specialization: "Branding, Packaging & Visual Identity Systems",
  location: "Malappuram, Kerala, India",
  experienceYears: "3+ Years",
  status: "Available for Projects & Roles",
  email: "anaghak2512@gmail.com",
  phone: "+91 89433 03012",
  phoneFormatted: "+918943303012",
  linkedin: "https://linkedin.com/in/anagha-k-a5b1481bb",
  behance: "https://behance.net/anaghak5",
  aboutHeading: "Merging fine graphic aesthetic with technical print engineering precision.",
  aboutParagraph1:
    "I am a Senior Graphic Designer with over 3 years of hands-on experience in branding, luxury packaging, editorial layouts, and multi-channel campaign visuals. Currently spearheading visual directions at Stibe Labs and Bougain Media.",
  aboutParagraph2:
    "Holding a specialized B.Tech in Printing Technology from Calicut University, I bring a unique dual strength: intuitive visual aesthetics paired with deep mastery of prepress calibration, substrate textures, CMYK/Pantone color accuracy, and structural packaging dielines.",
  coreSkills: [
    "Brand Identity & Logo Systems",
    "Luxury Print & Packaging Design",
    "Editorial & Layout Design",
    "Social Media & Advertising",
    "Prepress & Color Calibration",
    "Typography & Grid Architecture",
    "Photo Retouching & Compositing",
    "Brand Consistency Guidelines"
  ],
  tools: [
    { name: "Photoshop", category: "Raster & Imaging" },
    { name: "Illustrator", category: "Vector & Identity" },
    { name: "InDesign", category: "Editorial & Print" },
    { name: "CorelDRAW", category: "Packaging & Dielines" },
    { name: "Canva", category: "Rapid Social" },
    { name: "Figma", category: "Digital & UI Basics" }
  ],
  education: [
    {
      degree: "B.Tech in Printing Technology",
      institution: "Institute of Engineering & Technology, Calicut University",
      period: "2018 — 2022",
      badge: "Engineering Degree"
    },
    {
      degree: "Diploma in Graphic Design",
      institution: "Dreamzone School of Creative Studies",
      period: "2023",
      badge: "Specialized Diploma"
    }
  ],
  languages: [
    { name: "Malayalam", level: "Native" },
    { name: "English", level: "Professional Working" },
    { name: "Hindi", level: "Conversational" }
  ],
  stats: [
    { value: "03+", label: "Years Experience" },
    { value: "40+", label: "Identities & Campaigns" },
    { value: "100%", label: "Print Color Accuracy" },
    { value: "B.Tech", label: "Print Technology" }
  ]
};

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "Brand Identity & Systems",
    description: "Holistic visual systems including logomarks, typography scales, brand books, and collateral calibrated for digital and physical touchpoints.",
    deliverables: ["Logo Architecture", "Brand Guidelines", "Stationery & Collateral", "Typography Scales"]
  },
  {
    number: "02",
    title: "Print & Packaging Engineering",
    description: "Bespoke carton dielines, luxury labels, substrate curation, and prepress proofing leveraging my engineering degree in printing technology.",
    deliverables: ["Packaging Dielines", "Pantone / CMYK Calibration", "Luxury Foil & Emboss Specs", "Vendor Production Handoff"]
  },
  {
    number: "03",
    title: "Editorial & Publication Design",
    description: "Grid-disciplined multi-page brochures, corporate reports, lookbooks, and promotional marketing collateral with typographic restraint.",
    deliverables: ["Annual Reports", "Marketing Catalogs", "Corporate Lookbooks", "Flyers & Brochures"]
  },
  {
    number: "04",
    title: "Digital Art & Social Direction",
    description: "Strategic performance marketing creatives, social media storytelling, and photo composites designed to drive engagement across channels.",
    deliverables: ["Campaign Creatives", "Social Ad Kits", "Photo Retouching", "Promotional Graphics"]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Briefing",
    tagline: "Uncovering essence & requirements",
    description: "Immersion into brand values, market positioning, audience psychology, and physical/digital technical specifications."
  },
  {
    step: "02",
    title: "Concept & Art Direction",
    tagline: "Exploration with intent",
    description: "Developing typographic moodboards, layout structures, raw vector sketches, and tactile substrate options."
  },
  {
    step: "03",
    title: "Refinement & Crafting",
    tagline: "Pixel & vector perfection",
    description: "Iterating on grid systems, color calibration (Pantone/RGB), dieline geometry, and comprehensive design systems."
  },
  {
    step: "04",
    title: "Production & Delivery",
    tagline: "Flawless prepress & handoff",
    description: "Delivering production-ready press files, digital asset kits, packaging guidelines, and continuous print vendor support."
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Senior Graphic Designer",
    company: "Stibe Labs and Bougain Media",
    period: "July 2026 — Present",
    type: "Full-time • Senior Level",
    highlights: [
      "Lead cross-disciplinary design execution across multichannel digital campaigns and luxury print media.",
      "Direct visual standards, typography guidelines, and brand cohesion across all studio client engagements.",
      "Collaborate directly with creative directors, marketing strategists, and clients to translate complex briefs into finished creatives."
    ]
  },
  {
    role: "Graphic Designer",
    company: "Dieutek Developments",
    location: "Kakkanad, Kochi",
    period: "2025 — 2026",
    type: "Full-time",
    highlights: [
      "Designed performance marketing creatives, brochures, flyers, and high-impact promotional collateral.",
      "Strictly enforced brand guidelines across every corporate touchpoint to ensure cohesive identity.",
      "Collaborated closely with marketing teams to turn high-velocity briefs into production-ready assets on tight deadlines."
    ]
  },
  {
    role: "Graphic Designer",
    company: "Tree Femme",
    location: "Vytilla, Kochi",
    period: "2023 — 2025",
    type: "Full-time",
    highlights: [
      "Engineered comprehensive brand identity and promotional materials across offset print and digital displays.",
      "Crafted high-engagement social media campaigns and advertising sets from scratch.",
      "Ensured impeccable color fidelity and print production standards from prepress to final print runs."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "kura-identity",
    number: "01",
    title: "Aura Brand Identity & Visual Language",
    category: "Brand Identity",
    tagline: "Minimalist brand ecosystem with refined typography and monochrome marks.",
    year: "2024",
    client: "Studio Aura",
    duration: "4 Weeks",
    role: "Lead Brand Designer",
    description: "A comprehensive brand identity project for a contemporary architecture and lifestyle studio. The identity balances geometric restraint, editorial negative space, and custom letterforms designed for high-end applications.",
    deliverables: ["Visual Identity System", "Logomark & Typographic Suite", "Brand Guidelines", "Stationery Kit"],
    tools: ["Adobe Illustrator", "InDesign", "Photoshop"],
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    aspect: "aspect-[16/10]"
  },
  {
    id: "packaging-botanics",
    number: "02",
    title: "L'Essence Luxury Packaging & Dielines",
    category: "Packaging & Print",
    tagline: "Tactile foil-stamped carton dielines and bespoke glass vial labels.",
    year: "2024",
    client: "L'Essence Botanics",
    duration: "6 Weeks",
    role: "Packaging & Prepress Designer",
    description: "Leveraging specialized B.Tech Printing Technology expertise to design custom structural packaging dielines, blind debossing, and metallic foil finishes calibrated for premium cosmetic packaging.",
    deliverables: ["Structural Dielines", "Prepress Proofing", "Pantone Matching", "3D Mockups"],
    tools: ["CorelDRAW", "Adobe Illustrator", "Photoshop"],
    coverImage: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
    aspect: "aspect-[16/10]"
  },
  {
    id: "editorial-mono",
    number: "03",
    title: "Verve Editorial & Lookbook Publication",
    category: "Editorial Design",
    tagline: "Rigorous grid layout publication and promotional corporate catalogs.",
    year: "2023",
    client: "Verve Media",
    duration: "3 Weeks",
    role: "Senior Graphic Designer",
    description: "A multi-page print publication and editorial lookbook celebrating modern industrial design. Built on asymmetrical mathematical grids with strict typographic hierarchy and generous margins.",
    deliverables: ["64-page Print Lookbook", "Digital Editorial PDF", "Marketing One-Sheets", "Typographic System"],
    tools: ["Adobe InDesign", "Photoshop", "Illustrator"],
    coverImage: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80",
    aspect: "aspect-[16/10]"
  },
  {
    id: "bougain-social",
    number: "04",
    title: "Bougain & Stibe Digital Ad Campaigns",
    category: "Social & Digital",
    tagline: "High-conversion social media storytelling and digital performance assets.",
    year: "2026",
    client: "Bougain Media",
    duration: "Ongoing",
    role: "Senior Graphic Designer",
    description: "Cross-platform performance advertising creatives and social media campaigns designed to stand out in high-velocity feeds while preserving immaculate brand consistency and crisp typography.",
    deliverables: ["Social Ad Suites", "Meta & Display Creatives", "Motion Storyboards", "Campaign Toolkits"],
    tools: ["Photoshop", "Illustrator", "Canva", "Figma"],
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    aspect: "aspect-[16/10]"
  }
];

