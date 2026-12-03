export interface Experience {
  role: string;
  company: string;
  location?: string;
  period: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface ProjectWork {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  overview: string;
  disciplines: string[];
  toolsUsed: string[];
  year: string;
  clientOrContext: string;
}

export const PROFILE = {
  name: "Anagha K",
  title: "Senior Graphic Designer",
  specialization: "Branding, Packaging, Editorial & Visual Identity",
  location: "Malappuram, Kerala, India",
  phone: "+91 89433 03012",
  email: "anaghak2512@gmail.com",
  linkedin: "https://linkedin.com/in/anagha-k-a5b1481bb",
  behance: "https://behance.net/anaghak5",
  summary:
    "Graphic Designer with 3+ years of specialized experience in branding, print architecture, packaging, and digital communication. Currently working as a Senior Graphic Designer. B.Tech in Printing Technology pairs technical rigor in print production and color precision with contemporary visual design.",
  coreSkills: [
    "Branding & Logo Systems",
    "Visual Identity Architecture",
    "Print & Packaging Production",
    "Typography & Layout Editorial",
    "Social Media & Campaign Visuals",
    "Image Manipulation & Color Grading",
    "Marketing Collateral Systems",
    "Brand Consistency Governance"
  ],
  tools: [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe InDesign",
    "CorelDRAW",
    "Canva",
    "Figma"
  ],
  languages: [
    { language: "Malayalam", proficiency: "Native" },
    { language: "English", proficiency: "Professional" },
    { language: "Hindi", proficiency: "Basic" }
  ]
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Senior Graphic Designer",
    company: "Stibe Labs and Bougain Media",
    period: "July 2026 – Present",
    highlights: [
      "Lead design execution across multichannel digital and luxury print projects, directing visual tone and establishing strict brand standards.",
      "Architect cohesive branding ecosystems and marketing assets maintaining high-fidelity consistency across touchpoints.",
      "Partner directly with creative directors and marketing strategists to convert conceptual briefs into production-ready assets on schedule."
    ]
  },
  {
    role: "Graphic Designer",
    company: "Dieutek Developments",
    location: "Kakkanad, Kochi",
    period: "2025 – 2026",
    highlights: [
      "Crafted performance marketing creatives, high-impact editorial brochures, flyers, and campaign assets for diverse client portfolios.",
      "Enforced rigorous design system and typography guidelines across every corporate touchpoint.",
      "Collaborated closely with cross-functional marketing teams to ship high-conversion visual deliverables on tight deadlines."
    ]
  },
  {
    role: "Graphic Designer",
    company: "Tree Femme",
    location: "Vytilla, Kochi",
    period: "2023 – 2025",
    highlights: [
      "Engineered comprehensive brand identity and promotional materials across offset print and digital displays.",
      "Spearheaded social media brand storytelling, designing ad campaigns that drove measurable community engagement.",
      "Ensured impeccable color fidelity and print production standards from prepress to final run."
    ]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: "B.Tech in Printing Technology",
    institution: "Institute of Engineering and Technology, Calicut University",
    period: "2018 – 2022"
  },
  {
    degree: "Diploma in Graphic Design",
    institution: "Dreamzone School of Creative Studies",
    period: "2023"
  }
];

export const FEATURED_COLLECTIONS: ProjectWork[] = [
  {
    id: "visual-identity-systems",
    number: "01",
    title: "Brand Systems & Identity Architecture",
    category: "Identity & Typography",
    tagline: "Comprehensive visual languages crafted for modern brands",
    overview:
      "A curated collection of minimalist logos, typographic scales, and brand identity manuals created for enterprises and consumer brands. Engineered for cross-media fidelity from digital screens to spot-color print.",
    disciplines: ["Identity Design", "Logo Marks", "Style Guides", "Vector Geometry"],
    toolsUsed: ["Illustrator", "Photoshop", "InDesign"],
    year: "2024 — Present",
    clientOrContext: "Corporate & Studio Clients"
  },
  {
    id: "packaging-print-engineering",
    number: "02",
    title: "Tactile Print & Packaging Systems",
    category: "Packaging & Prepress",
    tagline: "Bridging engineering precision with luxury physical tactile design",
    overview:
      "Harnessing a foundational B.Tech background in Printing Technology. Bespoke dielines, carton packaging, tactile substrates, foil finishes, and CMYK/Pantone color accuracy calibrated for flawless physical manufacturing.",
    disciplines: ["Structural Packaging", "Prepress Calibration", "Substrate Selection", "Dieline Geometry"],
    toolsUsed: ["CorelDRAW", "Illustrator", "InDesign"],
    year: "2023 — 2026",
    clientOrContext: "Retail & Consumer Goods"
  },
  {
    id: "editorial-campaign-collateral",
    number: "03",
    title: "Editorial Collateral & Publications",
    category: "Editorial & Layout",
    tagline: "Grid-disciplined brochures, catalogs, and marketing publications",
    overview:
      "High-density layout design built on mathematical grids. Designed for Dieutek Developments, Tree Femme, and agency partners, balancing hierarchy, legibility, and whitespace elegance.",
    disciplines: ["Editorial Grid Systems", "Brochures & Catalogs", "Typography", "Publication Design"],
    toolsUsed: ["InDesign", "Photoshop", "Illustrator"],
    year: "2024 — 2026",
    clientOrContext: "Marketing & Corporate Publications"
  },
  {
    id: "digital-social-direction",
    number: "04",
    title: "Digital Art & Campaign Direction",
    category: "Digital & Social",
    tagline: "High-impact social media creatives and performance storytelling",
    overview:
      "Strategic visual storytelling engineered for social campaigns at Stibe Labs and Bougain Media. Image retouching, balanced contrasts, and typographic locks that command attention within feeds.",
    disciplines: ["Social Campaigns", "Photo Retouching", "Art Direction", "Digital Banners"],
    toolsUsed: ["Photoshop", "Illustrator", "Canva", "Figma"],
    year: "2023 — Present",
    clientOrContext: "Bougain Media & Stibe Labs"
  }
];

