export interface Project {
  id: string;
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
  images: string[];
}

export interface Experience {
  role: string;
  company: string;
  location?: string;
  period: string;
  highlights: string[];
}

export const ANAGHA_DATA = {
  name: "Anagha K",
  roleHeadline: "a Graphic Designer.",
  shortBio:
    "Graphic Designer with 3+ years of experience in branding, print, packaging, and social media design, currently working as a Senior Graphic Designer.",
  location: "Malappuram, Kerala, India",
  phone: "+91 89433 03012",
  phoneClean: "+918943303012",
  email: "anaghak2512@gmail.com",
  linkedin: "https://linkedin.com/in/anagha-k-a5b1481bb",
  behance: "https://behance.net/anaghak5",

  // Exact Professional Summary
  professionalSummary:
    "Graphic Designer with 3+ years of experience in branding, print, packaging, and social media design, currently working as a Senior Graphic Designer. Creates brand identities and marketing collateral using Adobe Photoshop, Illustrator, InDesign, and CorelDRAW. B.Tech in Printing Technology provides a strong foundation in print production and color accuracy. Collaborates with marketing teams to deliver campaign visuals on time and consistent with brand guidelines.",

  // Exact Core Skills
  coreSkills: [
    "Branding & Logo Design",
    "Visual Identity",
    "Social Media Design",
    "Print & Packaging Design",
    "Typography & Layout Design",
    "Image Editing & Photo Retouching",
    "Marketing Collateral",
    "Brand Consistency"
  ],

  // Exact Tools
  tools: [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe InDesign",
    "CorelDRAW",
    "Canva",
    "Figma (basic)"
  ],

  // Exact Education
  education: [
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
  ],

  // Exact Languages
  languages: [
    { name: "Malayalam", level: "Native" },
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Basic" }
  ],

  // Client Brands from Experience
  clientLogos: [
    "Stibe Labs",
    "Bougain Media",
    "Dieutek Developments",
    "Tree Femme"
  ]
};

// Exact Professional Experience
export const EXPERIENCES: Experience[] = [
  {
    role: "Senior Graphic Designer",
    company: "Stibe Labs and Bougain Media",
    period: "July 2026 – Present",
    highlights: [
      "Lead design work across digital and print projects, setting visual direction and maintaining brand standards.",
      "Develop branding and marketing assets that stay consistent across channels.",
      "Collaborate with marketing and project teams to turn briefs into finished creatives on schedule."
    ]
  },
  {
    role: "Graphic Designer",
    company: "Dieutek Developments",
    location: "Kakkanad, Kochi",
    period: "2025 – 2026",
    highlights: [
      "Designed social media creatives, brochures, flyers, and promotional graphics for marketing campaigns.",
      "Applied brand guidelines to every deliverable to keep the company's identity consistent.",
      "Worked with the marketing team on campaign visuals and delivered projects on deadline."
    ]
  },
  {
    role: "Graphic Designer",
    company: "Tree Femme",
    location: "Vytilla, Kochi",
    period: "2023 – 2025",
    highlights: [
      "Designed branding and promotional materials for print and digital use.",
      "Created social media posts and advertisements.",
      "Supported print and digital design projects while managing multiple tasks at once.",
      "Maintained brand consistency across all materials."
    ]
  }
];

// Actual Projects mapped directly from Anagha's works folder
export const PROJECTS: Project[] = [
  {
    id: "client-works",
    title: "Client Works & Brand Campaign Collateral",
    category: "Client Works",
    tagline: "Social media grids, corporate advertisements, carousel creatives, and architectural posters.",
    year: "2025 – 2026",
    client: "Stibe Labs & Dieutek Developments",
    duration: "Continuous",
    role: "Senior Graphic Designer",
    description:
      "A comprehensive collection of 23 real client assets spanning 12-post cohesive Instagram grids, carousel ad graphics, corporate product posters (TMT-Rebars, Moss wall architecture, JF-Oxalis), and high-conversion promotional creatives adhering strictly to client brand manuals.",
    deliverables: [
      "12-Part Social Media Grids",
      "Corporate Advertisements",
      "Carousel Ad Campaigns",
      "Promotional Posters",
      "Brand Consistency Guidelines"
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Figma (basic)"],
    coverImage: "/works/Client works/Moss-wall-for-office-space.png",
    images: [
      "/works/Client works/Moss-wall-for-office-space.png",
      "/works/Client works/Moss-wall-for-home.jpg",
      "/works/Client works/TMT-Rebars.jpg",
      "/works/Client works/JF-Oxalis.png",
      "/works/Client works/carousel-02.jpg",
      "/works/Client works/poster%201-01%20(2).jpg",
      "/works/Client works/aug%2021-01.jpg",
      "/works/Client works/aug%2021-02.jpg",
      "/works/Client works/Aug%2027-01.jpg",
      "/works/Client works/Sep%201-01.jpg",
      "/works/Client works/Sep%201-02.jpg",
      "/works/Client works/grid-01.jpg",
      "/works/Client works/grid-02.jpg",
      "/works/Client works/grid-03.jpg",
      "/works/Client works/grid-04.jpg",
      "/works/Client works/grid-05.jpg",
      "/works/Client works/grid-06.jpg",
      "/works/Client works/grid-07.jpg",
      "/works/Client works/grid-08.jpg",
      "/works/Client works/grid-09.jpg",
      "/works/Client works/grid-10.jpg",
      "/works/Client works/grid-11.jpg",
      "/works/Client works/grid-12.jpg"
    ]
  },
  {
    id: "brochures",
    title: "Corporate & Agency Print Brochures",
    category: "Brochures",
    tagline: "High-density editorial grid layouts, multi-fold corporate brochures, and offset print collateral.",
    year: "2024 – 2026",
    client: "Stibe Labs & Studio Clients",
    duration: "4 Weeks",
    role: "Lead Graphic Designer",
    description:
      "Editorial print layouts and corporate multi-fold brochures designed for Stibe Labs and clients. Built with mathematical typography grids, precise margin distributions, and prepress CMYK color separations calibrated using specialized B.Tech Printing Technology expertise.",
    deliverables: [
      "Stibe Labs Corporate Brochure",
      "Multi-Page Print Publications",
      "Prepress Proofing & CMYK Setup",
      "Typography & Layout Grid Systems"
    ],
    tools: ["Adobe InDesign", "Adobe Illustrator", "Adobe Photoshop", "CorelDRAW"],
    coverImage: "/works/Brochures/stibe%20brochure-1.jpg",
    images: [
      "/works/Brochures/stibe%20brochure-1.jpg",
      "/works/Brochures/stibe%20brochure-2.jpg",
      "/works/Brochures/brochure-1.jpg",
      "/works/Brochures/brochure-2.jpg"
    ]
  },
  {
    id: "food-branding",
    title: "Food & Culinary Promotional Graphics",
    category: "Food Branding",
    tagline: "Appetizing product marketing graphics, culinary social banners, and promotional ad kits.",
    year: "2024",
    client: "Food & Beverage Brands",
    duration: "3 Weeks",
    role: "Graphic Designer",
    description:
      "A suite of 12 vibrant culinary creatives highlighting gourmet dishes, special menus, and product announcements. Incorporates color grading, image compositing, and bold promotional typography engineered to stop users mid-scroll.",
    deliverables: [
      "Menu & Promotional Banners",
      "Food Photography Color Grading",
      "Social Ad Creatives",
      "Photo Retouching & Compositing"
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    coverImage: "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.28%20PM.jpeg",
    images: [
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.28%20PM.jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.13%20PM.jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.22%20PM%20(1).jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.22%20PM%20(2).jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.22%20PM.jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.23%20PM%20(2).jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.23%20PM.jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.24%20PM.jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.28%20PM%20(1).jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.28%20PM%20(3).jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.28%20PM%20(4).jpeg",
      "/works/food/WhatsApp%20Image%202024-07-09%20at%203.32.28%20PM%20(5).jpeg"
    ]
  },
  {
    id: "special-days",
    title: "Special Days & Cultural Festival Campaigns",
    category: "Special Days",
    tagline: "Festive social media campaigns, commemorative posters, and national holiday creatives.",
    year: "2024 – 2026",
    client: "Stibe Labs, Bougain Media & Clients",
    duration: "Seasonal",
    role: "Senior Graphic Designer",
    description:
      "A rich, colorful collection of 12 festival and commemorative creatives celebrating Onam, Kerala Piravi, Independence Day, Gandhi Jayanti, Engineers Day, Fathers Day, and corporate milestone dates. Each creative features culturally attuned vector illustration and typographic harmony.",
    deliverables: [
      "Onam Festival Creative Campaigns",
      "Independence & Republic Day Posters",
      "Kerala Piravi Celebration Visuals",
      "Commemorative Social Assets"
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    coverImage: "/works/Special days/onam-01.jpg",
    images: [
      "/works/Special days/onam-01.jpg",
      "/works/Special days/onam.jpg",
      "/works/Special days/Kerala-piravi.jpg",
      "/works/Special days/independence-day.jpg",
      "/works/Special days/Aug%2015-01.jpg",
      "/works/Special days/Gandhi-jayanti.jpg",
      "/works/Special days/oct%202%20Stibe-01.jpg",
      "/works/Special days/Engineers%20day-01.jpg",
      "/works/Special days/fathers-day.jpg",
      "/works/Special days/Artboard%201.jpg",
      "/works/Special days/WhatsApp%20Image%202024-10-30%20at%204.51.46%20PM%20(1).jpeg",
      "/works/Special days/WhatsApp%20Image%202024-10-30%20at%207.29.32%20PM.jpeg"
    ]
  },
  {
    id: "catholic-posters",
    title: "Catholic Community & Liturgical Posters",
    category: "Catholic",
    tagline: "Fine devotional poster artworks, saint commemorations, and liturgical quote typography.",
    year: "2024 – 2025",
    client: "Catholic Community & Publications",
    duration: "Completed",
    role: "Graphic Designer",
    description:
      "A series of 7 refined devotional posters celebrating historic saints (Mother Teresa, St. Francis of Assisi, St. Rita, St. Dominic, St. Thérèse of Lisieux), Adoration announcements, and liturgical scripture typography. Designed with reverent, classical typography and clean composition.",
    deliverables: [
      "Saint Commemoration Posters",
      "Adoration Service Posters",
      "Scripture & Quote Layouts",
      "High-Resolution Print Files"
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign"],
    coverImage: "/works/Catholic/Mother%20Teresa%20%E2%80%93%20Saint%20of%20the%20Poor-01.jpg",
    images: [
      "/works/Catholic/Mother%20Teresa%20%E2%80%93%20Saint%20of%20the%20Poor-01.jpg",
      "/works/Catholic/Francis%20of%20Assisi.jpg",
      "/works/Catholic/st.%20Rita-01.jpg",
      "/works/Catholic/St.%20Dominic-01.jpg",
      "/works/Catholic/Feast%20of%20St.%20Th%C3%A9r%C3%A8se%20of%20Lisieux%20(2)-01.jpg",
      "/works/Catholic/Adoration-poster-july-11.jpg",
      "/works/Catholic/Catholic%20Quote-02.jpg"
    ]
  },
  {
    id: "travel-campaigns",
    title: "Travel & Destination Tour Posters",
    category: "Travel",
    tagline: "International travel itineraries, destination marketing posters, and tour promotions.",
    year: "2024",
    client: "Travel & Tourism Agencies",
    duration: "Completed",
    role: "Graphic Designer",
    description:
      "Eye-catching destination marketing posters for international tour packages, including historic Egypt expeditions and scenic Kyrgyzstan journeys, highlighting packages, itineraries, and landmark visuals with clean layout hierarchy.",
    deliverables: [
      "Egypt Tour Campaign Poster",
      "Kyrgyzstan Expedition Creative",
      "Travel Package Layouts",
      "Social Promotional Assets"
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    coverImage: "/works/Travel/Egypt-01.jpg",
    images: [
      "/works/Travel/Egypt-01.jpg",
      "/works/Travel/kyrgystan-01.jpg"
    ]
  }
];
