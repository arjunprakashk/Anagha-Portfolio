"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { 
  ANAGHA_DATA, 
  PROJECTS, 
  EXPERIENCES, 
  Project 
} from "@/data/foliraExactData";
import { 
  ArrowUpRight, 
  X, 
  Check, 
  Mail, 
  Phone, 
  Linkedin, 
  Send,
  Eye,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  MapPin,
  GraduationCap,
  Globe,
  Sparkles
} from "lucide-react";

const TOOL_MONOGRAMS: Record<string, { code: string; accent: string }> = {
  "Adobe Photoshop": { code: "Ps", accent: "bg-[#001E36] text-[#31A8FF]" },
  "Adobe Illustrator": { code: "Ai", accent: "bg-[#330000] text-[#FF9A00]" },
  "Adobe InDesign": { code: "Id", accent: "bg-[#49021F] text-[#FF3366]" },
  "CorelDRAW": { code: "Cd", accent: "bg-[#113D17] text-[#66E374]" },
  "Canva": { code: "Cn", accent: "bg-[#0F2D40] text-[#38BDF8]" },
  "Figma (basic)": { code: "Fg", accent: "bg-[#1E1E24] text-[#F24E1E]" },
};

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [prevImageIndex, setPrevImageIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);
  const [isGalleryHovered, setIsGalleryHovered] = useState<boolean>(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [inquiryName, setInquiryName] = useState<string>("");
  const [inquiryEmail, setInquiryEmail] = useState<string>("");
  const [inquiryCategory, setInquiryCategory] = useState<string>("Client Works & Corporate Campaigns");
  const [inquiryMessage, setInquiryMessage] = useState<string>("");
  const [activeSocial, setActiveSocial] = useState<"behance" | "linkedin" | null>(null);
  const touchStartX = useRef<number | null>(null);
  const activeIndexRef = useRef<number>(0);
  const modalThumbContainerRef = useRef<HTMLDivElement | null>(null);
  const lightboxThumbContainerRef = useRef<HTMLDivElement | null>(null);
  const modalThumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lightboxThumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const categories = ["All", "Client Works", "Brochures", "Food Branding", "Special Days", "Catholic", "Travel"];
  const totalAssets = PROJECTS.reduce((sum, p) => sum + p.images.length, 0);

  const filteredProjects = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  const buildMailtoHref = () => {
    const name = inquiryName.trim();
    const email = inquiryEmail.trim();
    const message = inquiryMessage.trim();
    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${inquiryCategory}${name ? ` — ${name}` : ""}`
    );
    const body = encodeURIComponent(
      `Hi Anagha,\n\nName: ${name}\nEmail: ${email}\nCategory of Interest: ${inquiryCategory}\n\nMessage:\n${message}`
    );
    return `mailto:${ANAGHA_DATA.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoHref = buildMailtoHref();
    setFormSubmitted(true);
    window.location.href = mailtoHref;
  };

  useEffect(() => {
    activeIndexRef.current = activeImageIndex;
  }, [activeImageIndex]);

  const openProjectModal = (project: Project) => {
    activeIndexRef.current = 0;
    setSelectedProject(project);
    setActiveImageIndex(0);
    setPrevImageIndex(null);
    setSlideDirection(1);
    setIsAutoPlay(true);
    setIsGalleryHovered(false);
    setIsLightboxOpen(false);
  };

  const closeProjectModal = useCallback(() => {
    setIsLightboxOpen(false);
    setIsGalleryHovered(false);
    setPrevImageIndex(null);
    setSelectedProject(null);
  }, []);

  const goToImage = useCallback((nextIndex: number, direction: 1 | -1) => {
    const current = activeIndexRef.current;
    if (current === nextIndex) return;
    setPrevImageIndex(current);
    setSlideDirection(direction);
    activeIndexRef.current = nextIndex;
    setActiveImageIndex(nextIndex);
  }, []);

  const selectImage = useCallback((index: number) => {
    const direction: 1 | -1 = index >= activeIndexRef.current ? 1 : -1;
    goToImage(index, direction);
  }, [goToImage]);

  const showPrevImage = useCallback(() => {
    if (!selectedProject || selectedProject.images.length <= 1) return;
    const len = selectedProject.images.length;
    const next = (activeIndexRef.current - 1 + len) % len;
    goToImage(next, -1);
  }, [selectedProject, goToImage]);

  const showNextImage = useCallback(() => {
    if (!selectedProject || selectedProject.images.length <= 1) return;
    const len = selectedProject.images.length;
    const next = (activeIndexRef.current + 1) % len;
    goToImage(next, 1);
  }, [selectedProject, goToImage]);

  useEffect(() => {
    if (prevImageIndex === null) return;
    const timer = window.setTimeout(() => {
      setPrevImageIndex(null);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [prevImageIndex, activeImageIndex]);

  useEffect(() => {
    if (!selectedProject || selectedProject.images.length <= 1 || !isAutoPlay || isGalleryHovered) {
      return;
    }

    const timer = window.setTimeout(() => {
      showNextImage();
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [selectedProject, activeImageIndex, isAutoPlay, isGalleryHovered, showNextImage]);

  useEffect(() => {
    if (!selectedProject) return;
    const container = isLightboxOpen
      ? lightboxThumbContainerRef.current
      : modalThumbContainerRef.current;
    const thumb = isLightboxOpen
      ? lightboxThumbRefs.current[activeImageIndex]
      : modalThumbRefs.current[activeImageIndex];

    if (container && thumb) {
      const targetLeft = thumb.offsetLeft - container.clientWidth / 2 + thumb.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [selectedProject, activeImageIndex, isLightboxOpen]);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
        } else {
          closeProjectModal();
        }
      } else if (e.key === "ArrowLeft") {
        showPrevImage();
      } else if (e.key === "ArrowRight") {
        showNextImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, isLightboxOpen, closeProjectModal, showPrevImage, showNextImage]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) showNextImage();
      else showPrevImage();
    }
    touchStartX.current = null;
  };

  return (
    <div className="min-h-screen bg-[#F6F6F6] text-[#111111] antialiased selection:bg-[#111111] selection:text-white pb-28 sm:pb-32">

      {/* ==================== 1. RESPONSIVE FLOATING BOTTOM NAV BAR ==================== */}
      <header className="fixed bottom-4 sm:bottom-6 left-0 right-0 z-40 px-3 sm:px-6 flex justify-center max-w-7xl mx-auto pointer-events-none pb-[env(safe-area-inset-bottom)]">
        <nav className="no-scrollbar pointer-events-auto flex items-center space-x-1 sm:space-x-2 bg-white/95 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#EAEAEA] shadow-[0_8px_32px_rgba(0,0,0,0.10)] max-w-full overflow-x-auto">
          <a
            href="#hero"
            className="px-2.5 sm:px-3.5 py-1 text-xs sm:text-sm font-medium text-[#444444] hover:text-[#111111] transition-colors whitespace-nowrap"
          >
            Home
          </a>
          <a
            href="#about"
            className="px-2.5 sm:px-3.5 py-1 text-xs sm:text-sm font-medium text-[#444444] hover:text-[#111111] transition-colors whitespace-nowrap"
          >
            About
          </a>
          <a
            href="#works"
            className="px-2.5 sm:px-3.5 py-1 text-xs sm:text-sm font-medium text-[#444444] hover:text-[#111111] transition-colors whitespace-nowrap"
          >
            Works
          </a>
          <a
            href="#experience"
            className="hidden sm:inline-block px-2.5 sm:px-3.5 py-1 text-xs sm:text-sm font-medium text-[#444444] hover:text-[#111111] transition-colors whitespace-nowrap"
          >
            Experience
          </a>
          <a
            href="#contact"
            className="ml-1 sm:ml-2 px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-full bg-[#111111] text-white hover:bg-black transition-all shadow-sm whitespace-nowrap"
          >
            Get in touch
          </a>
        </nav>
      </header>

      {/* ==================== 2. FOLIRA HERO SECTION ==================== */}
      <section id="hero" className="pt-12 sm:pt-20 md:pt-24 pb-12 sm:pb-16 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Heading, Bio, CTA */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold tracking-tight text-[#111111] leading-[1.1] sm:leading-[1.08]">
              Hello, I am<br />
              {ANAGHA_DATA.name},<br />
              <span className="text-[#666666] font-semibold">{ANAGHA_DATA.roleHeadline}</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#666666] leading-relaxed max-w-lg font-normal">
              {ANAGHA_DATA.shortBio}
            </p>

            <div className="pt-2">
              <a
                href="#works"
                className="inline-flex items-center space-x-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-semibold hover:bg-black transition-all shadow-md"
              >
                <span>View my works</span>
              </a>
            </div>
          </div>

          {/* Center Column: Big Rounded Portrait with 3D tactile tilt & lighting */}
          <div className="lg:col-span-4 flex justify-center perspective-1000 w-full">
            <div className="hero-3d-card-main relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] aspect-[4/5] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-[#EAEAEA] bg-white cursor-pointer group">
              <Image
                src="/anagha.jpeg"
                alt={ANAGHA_DATA.name}
                fill
                priority
                sizes="(max-width: 640px) 280px, (max-width: 768px) 340px, 400px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>

          {/* Right Column: Clean Secondary Visual Card */}
          <div className="lg:col-span-2 flex justify-center perspective-1000 w-full">
            <div className="hero-3d-card-secondary relative w-full max-w-[200px] lg:max-w-none aspect-[4/5] rounded-[20px] sm:rounded-[24px] overflow-hidden border border-[#EAEAEA] bg-white cursor-pointer group shadow-md">
              <Image
                src="/wildflowers-portrait.png"
                alt="Joyful Graphite Portrait with Wildflowers"
                fill
                sizes="(max-width: 640px) 200px, 200px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
        </div>

        {/* ==================== CLIENT LOGOS MARQUEE ==================== */}
        <div className="pt-12 sm:pt-16 border-t border-[#EAEAEA] mt-12 sm:mt-16 overflow-hidden select-none">
          <div className="relative w-full overflow-hidden mask-gradient">
            <div className="animate-marquee-loop flex items-center space-x-8 sm:space-x-12 md:space-x-16">
              {[...ANAGHA_DATA.clientLogos, ...ANAGHA_DATA.clientLogos, ...ANAGHA_DATA.clientLogos, ...ANAGHA_DATA.clientLogos].map((logo, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center space-x-2.5 sm:space-x-3 font-semibold text-base sm:text-lg md:text-xl tracking-tight text-[#444444] hover:text-[#111111] transition-colors whitespace-nowrap"
                >
                  <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#111111]/40" />
                  <span>{logo}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOLIRA MANIFESTO / TILTED CARD SECTION ==================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto border-t border-[#EAEAEA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Signature 3D Tilted Profile Card */}
          <div className="lg:col-span-5 flex justify-center perspective-1000 w-full">
            <div className="folira-tilted-profile-card relative w-full max-w-[320px] sm:max-w-[360px] md:max-w-[400px] bg-white rounded-[24px] sm:rounded-[28px] p-3.5 sm:p-4 pb-5 sm:pb-6 border border-[#ECECEC] cursor-pointer group">
              
              <div className="relative w-full aspect-[4/5] rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#ECECEC]">
                <Image
                  src="/anagha.jpeg"
                  alt={ANAGHA_DATA.name}
                  fill
                  sizes="(max-width: 640px) 300px, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="pt-4 sm:pt-5 px-1 sm:px-2 flex justify-between items-end">
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#111111] tracking-tight">
                    {ANAGHA_DATA.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#777777] font-medium mt-0.5">
                    Senior Graphic Designer
                  </p>
                </div>

                <div className="flex items-center space-x-1.5 sm:space-x-2">
                  <a
                    href={ANAGHA_DATA.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#EAEAEA] flex items-center justify-center text-[#555555] hover:text-[#111111] hover:border-[#111111] transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                  </a>
                  <a
                    href={ANAGHA_DATA.behance}
                    target="_blank"
                    rel="noreferrer"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#EAEAEA] flex items-center justify-center text-[#555555] hover:text-[#111111] hover:border-[#111111] transition-colors font-bold text-[9px] sm:text-[10px]"
                    aria-label="Behance"
                  >
                    Bē
                  </a>
                  <a
                    href={`mailto:${ANAGHA_DATA.email}`}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#EAEAEA] flex items-center justify-center text-[#555555] hover:text-[#111111] hover:border-[#111111] transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Statement Heading & Moving Logo Marquee Loop */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111111] leading-[1.25]">
              From first concept to final print production, I craft visual identities that look considered, feel tactile, and drive <span className="text-[#888888]">real, lasting results.</span>
            </h2>

            <div className="pt-4 border-t border-[#EAEAEA] overflow-hidden select-none">
              <div className="relative w-full overflow-hidden mask-gradient">
                <div className="animate-marquee-loop flex items-center space-x-8 sm:space-x-12 md:space-x-16">
                  {[...ANAGHA_DATA.clientLogos, ...ANAGHA_DATA.clientLogos, ...ANAGHA_DATA.clientLogos, ...ANAGHA_DATA.clientLogos].map((brand, i) => (
                    <div 
                      key={i} 
                      className="flex items-center space-x-2 sm:space-x-3 font-semibold text-sm sm:text-base md:text-lg tracking-tight text-[#444444] hover:text-[#111111] transition-colors whitespace-nowrap"
                    >
                      <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#111111]/40" />
                      <span>{brand}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==================== 3. SELECTED WORKS (WITH ACTUAL WORKS FOLDER ASSETS) ==================== */}
      <section id="works" className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="space-y-10 sm:space-y-12">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#EAEAEA]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#888888]">Selected Works</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111111] mt-1">
                Featured Projects &amp; Case Studies
              </h2>
            </div>
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs px-3 sm:px-3.5 py-1.5 rounded-full transition-all cursor-pointer font-medium ${
                    activeCategory === cat
                      ? "bg-[#111111] text-white shadow-sm"
                      : "bg-white border border-[#EAEAEA] text-[#666666] hover:text-[#111111] hover:border-[#CCCCCC]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => openProjectModal(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProjectModal(project);
                  }
                }}
                className="group cursor-pointer folira-white-card rounded-[22px] sm:rounded-[28px] overflow-hidden p-3.5 sm:p-4 flex flex-col justify-between select-none"
              >
                {/* Media Image Container with Real Photo from folder */}
                <div className="relative w-full aspect-[16/10] rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#ECECEC]">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span className="text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#111111] shadow-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Asset Count Badge */}
                  <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
                    <span className="text-[10px] sm:text-xs font-medium px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white flex items-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>{project.images.length} {project.images.length === 1 ? "Asset" : "Assets"}</span>
                    </span>
                  </div>
                </div>

                {/* Content Below */}
                <div className="p-2 sm:p-4 pt-4 sm:pt-5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#888888]">
                    <span>{project.client}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#111111] group-hover:text-[#444444] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#666666] line-clamp-2">
                    {project.tagline}
                  </p>

                  <div className="pt-3 border-t border-[#F0F0F0] flex flex-wrap gap-1.5">
                    {project.deliverables.map((item) => (
                      <span
                        key={item}
                        className="text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-[#F4F4F4] text-[#555555] font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. ABOUT SECTION (PROFESSIONAL SUMMARY, SKILLS, TOOLS, EDUCATION, LANGUAGES) ==================== */}
      <section id="about" className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto border-t border-[#EAEAEA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          
          {/* Left Column: White Editorial Identity Card + Education */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            
            {/* White Editorial Identity & Contact Card */}
            <div className="folira-white-card relative overflow-hidden rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="relative space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#555555] bg-[#F4F4F6] border border-[#E6E6EA] px-3 py-1 rounded-full">
                    <Sparkles className="w-3 h-3 text-[#111111]" />
                    <span>About Me</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1B7F38] bg-[#EBF7EE] px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1B7F38] animate-pulse" />
                    Senior Designer
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-[#111111]">
                    Professional Summary
                  </h2>
                  <p className="text-xs sm:text-sm text-[#666666] mt-1.5 leading-relaxed">
                    Print-accurate craft meets contemporary brand storytelling.
                  </p>
                </div>

                {/* Quick Metrics Strip */}
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  <div className="rounded-2xl bg-[#F8F8FA] border border-[#ECECEE] p-3">
                    <div className="text-base sm:text-lg font-bold text-[#111111]">3+ Yrs</div>
                    <div className="text-[10px] text-[#777777] uppercase tracking-wider mt-0.5 font-medium">Experience</div>
                  </div>
                  <div className="rounded-2xl bg-[#F8F8FA] border border-[#ECECEE] p-3">
                    <div className="text-base sm:text-lg font-bold text-[#111111]">B.Tech</div>
                    <div className="text-[10px] text-[#777777] uppercase tracking-wider mt-0.5 font-medium">Printing Tech</div>
                  </div>
                  <div className="rounded-2xl bg-[#F8F8FA] border border-[#ECECEE] p-3">
                    <div className="text-base sm:text-lg font-bold text-[#111111]">{totalAssets}+</div>
                    <div className="text-[10px] text-[#777777] uppercase tracking-wider mt-0.5 font-medium">Case Assets</div>
                  </div>
                </div>
              </div>

              {/* Direct Contact & Location Rows */}
              <div className="relative space-y-2 pt-4 border-t border-[#F0F0F2]">
                <div className="flex items-center gap-3 rounded-xl bg-[#F8F8FA] border border-[#ECECEE] px-3.5 py-2.5 text-xs">
                  <MapPin className="w-4 h-4 text-[#666666] shrink-0" />
                  <span className="text-[#111111] font-medium truncate">{ANAGHA_DATA.location}</span>
                </div>
                <a
                  href={`tel:${ANAGHA_DATA.phoneClean}`}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#F8F8FA] hover:bg-[#F0F0F4] border border-[#ECECEE] px-3.5 py-2.5 text-xs transition-colors group"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Phone className="w-4 h-4 text-[#666666] shrink-0" />
                    <span className="text-[#111111] font-medium truncate">{ANAGHA_DATA.phone}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#999999] group-hover:text-[#111111] transition-colors shrink-0" />
                </a>
                <a
                  href={`mailto:${ANAGHA_DATA.email}`}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#F8F8FA] hover:bg-[#F0F0F4] border border-[#ECECEE] px-3.5 py-2.5 text-xs transition-colors group"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#666666] shrink-0" />
                    <span className="text-[#111111] font-medium truncate">{ANAGHA_DATA.email}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#999999] group-hover:text-[#111111] transition-colors shrink-0" />
                </a>
              </div>
            </div>

            {/* Education Card */}
            <div className="folira-white-card rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 flex-1 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#888888] flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#111111]" />
                  <span>Education</span>
                </h3>
                <span className="text-[11px] font-mono text-[#888888]">2018 – 2023</span>
              </div>

              <div className="grid grid-cols-1 gap-3 flex-1">
                {ANAGHA_DATA.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-2xl bg-[#F8F8FA] border border-[#ECECEE] flex flex-col justify-center gap-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs sm:text-sm font-bold text-[#111111] leading-snug">
                        {edu.degree}
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-[#555555] bg-white border border-[#E5E5E8] px-2.5 py-0.5 rounded-full font-mono shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#666666] leading-relaxed">
                      {edu.institution}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Summary + Core Skills + Tools & Languages */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            
            {/* Editorial Overview Card */}
            <div className="folira-white-card rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 space-y-3">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#888888]">
                Profile &amp; Craft
              </span>
              <p className="text-sm sm:text-base md:text-[17px] text-[#222222] leading-[1.7] font-normal">
                {ANAGHA_DATA.professionalSummary}
              </p>
            </div>

            {/* Core Skills Bento Card */}
            <div className="folira-white-card rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#888888]">
                  Core Skills
                </h3>
                <span className="text-[11px] font-mono text-[#888888]">
                  {ANAGHA_DATA.coreSkills.length} Disciplines
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ANAGHA_DATA.coreSkills.map((skill) => (
                  <div
                    key={skill}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F8F8FA] border border-[#ECECEE] text-xs font-semibold text-[#111111] flex items-center gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="truncate">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Languages Split Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 flex-1">
              
              {/* Creative Suite Tools */}
              <div className="md:col-span-7 folira-white-card rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#888888]">
                    Design Suite
                  </h3>
                  <span className="text-[11px] font-mono text-[#888888]">
                    {ANAGHA_DATA.tools.length} Tools
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {ANAGHA_DATA.tools.map((tool) => {
                    const badge = TOOL_MONOGRAMS[tool] ?? {
                      code: tool.slice(0, 2),
                      accent: "bg-[#111111] text-white",
                    };
                    return (
                      <div
                        key={tool}
                        className="p-2.5 rounded-xl bg-[#F8F8FA] border border-[#ECECEE] flex items-center gap-2.5"
                      >
                        <span
                          className={`w-7 h-7 rounded-lg text-[11px] font-bold flex items-center justify-center shrink-0 ${badge.accent}`}
                        >
                          {badge.code}
                        </span>
                        <span className="text-xs font-semibold text-[#111111] truncate">
                          {tool}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Languages */}
              <div className="md:col-span-5 folira-white-card rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#888888] flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#111111]" />
                    <span>Languages</span>
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {ANAGHA_DATA.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="px-3.5 py-2.5 rounded-xl bg-[#F8F8FA] border border-[#ECECEE] flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-bold text-[#111111]">{lang.name}</span>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white border border-[#E5E5E8] text-[#555555]">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ==================== 5. PROFESSIONAL EXPERIENCE ==================== */}
      <section id="experience" className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto border-t border-[#EAEAEA]">
        <div className="space-y-10 sm:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#888888]">Career</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111111] mt-1">
                Professional Experience
              </h2>
            </div>
            <span className="text-xs text-[#888888] font-medium">3+ Years Senior Graphic Designer</span>
          </div>

          <div className="space-y-5 sm:space-y-6">
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="folira-white-card p-5 sm:p-7 md:p-8 rounded-[20px] sm:rounded-[24px] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#F0F0F0] pb-3.5 sm:pb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#111111] flex items-center space-x-2">
                      <span>{exp.role}</span>
                      {idx === 0 && (
                        <span className="text-[9px] sm:text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EBF7EE] text-[#1B7F38]">
                          Present
                        </span>
                      )}
                    </h3>
                    <div className="text-xs sm:text-sm font-medium text-[#666666] mt-0.5">
                      {exp.company} {exp.location && `• ${exp.location}`}
                    </div>
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-[#888888] bg-[#F4F4F4] px-3 py-1 rounded-full self-start sm:self-auto font-mono">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-[#555555]">
                  {exp.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-start space-x-2.5">
                      <span className="text-[#111111] mt-1.5 w-1.5 h-1.5 rounded-full bg-[#111111] shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. CONTACT SECTION ==================== */}
      <section id="contact" className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto border-t border-[#EAEAEA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#888888]">Get in Touch</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111111] mt-1 leading-tight">
                Let&apos;s discuss your next project.
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
              Available for branding, packaging design, marketing collateral, social media design, and full-time senior creative roles.
            </p>

            <div className="space-y-2.5 sm:space-y-3 pt-2 text-xs sm:text-sm">
              <a
                href={`mailto:${ANAGHA_DATA.email}`}
                className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-[#EAEAEA] flex items-center space-x-3 text-[#111111] hover:border-[#999999] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#666666] shrink-0" />
                <span className="font-semibold break-all">{ANAGHA_DATA.email}</span>
              </a>

              <a
                href={`tel:${ANAGHA_DATA.phoneClean}`}
                className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-[#EAEAEA] flex items-center space-x-3 text-[#111111] hover:border-[#999999] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#666666] shrink-0" />
                <span className="font-semibold">{ANAGHA_DATA.phone}</span>
              </a>
            </div>

            <div className="flex gap-2.5 sm:gap-3 pt-2">
              <a
                href={ANAGHA_DATA.behance}
                target="_blank"
                rel="noreferrer"
                onClick={() => setActiveSocial("behance")}
                className={`group flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl bg-white border text-center text-xs font-semibold text-[#111111] transition-all duration-300 flex items-center justify-center overflow-hidden hover:border-[#1769FF]/40 hover:bg-[#1769FF]/[0.04] hover:shadow-sm ${
                  activeSocial === "behance"
                    ? "border-[#1769FF]/50 bg-[#1769FF]/[0.05] shadow-sm"
                    : "border-[#EAEAEA]"
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center rounded-md bg-[#1769FF] text-white font-bold text-[10px] tracking-tight h-5 transition-all duration-300 shrink-0 ${
                    activeSocial === "behance"
                      ? "w-6 mr-2 opacity-100 scale-100"
                      : "w-0 mr-0 opacity-0 scale-75 group-hover:w-6 group-hover:mr-2 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:w-6 group-focus-visible:mr-2 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-active:w-6 group-active:mr-2 group-active:opacity-100 group-active:scale-100"
                  }`}
                >
                  Bē
                </span>
                <span>Behance</span>
                <ArrowUpRight
                  className={`h-3.5 text-[#1769FF] transition-all duration-300 shrink-0 ${
                    activeSocial === "behance"
                      ? "w-3.5 ml-1.5 opacity-100"
                      : "w-0 ml-0 opacity-0 group-hover:w-3.5 group-hover:ml-1.5 group-hover:opacity-100 group-focus-visible:w-3.5 group-focus-visible:ml-1.5 group-focus-visible:opacity-100"
                  }`}
                />
              </a>

              <a
                href={ANAGHA_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => setActiveSocial("linkedin")}
                className={`group flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl bg-white border text-center text-xs font-semibold text-[#111111] transition-all duration-300 flex items-center justify-center overflow-hidden hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/[0.04] hover:shadow-sm ${
                  activeSocial === "linkedin"
                    ? "border-[#0A66C2]/50 bg-[#0A66C2]/[0.05] shadow-sm"
                    : "border-[#EAEAEA]"
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center rounded-md bg-[#0A66C2] text-white h-5 transition-all duration-300 shrink-0 ${
                    activeSocial === "linkedin"
                      ? "w-5 mr-2 opacity-100 scale-100"
                      : "w-0 mr-0 opacity-0 scale-75 group-hover:w-5 group-hover:mr-2 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:w-5 group-focus-visible:mr-2 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-active:w-5 group-active:mr-2 group-active:opacity-100 group-active:scale-100"
                  }`}
                >
                  <Linkedin className="w-3 h-3 fill-current" />
                </span>
                <span>LinkedIn</span>
                <ArrowUpRight
                  className={`h-3.5 text-[#0A66C2] transition-all duration-300 shrink-0 ${
                    activeSocial === "linkedin"
                      ? "w-3.5 ml-1.5 opacity-100"
                      : "w-0 ml-0 opacity-0 group-hover:w-3.5 group-hover:ml-1.5 group-hover:opacity-100 group-focus-visible:w-3.5 group-focus-visible:ml-1.5 group-focus-visible:opacity-100"
                  }`}
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="folira-white-card p-6 sm:p-8 rounded-[24px] sm:rounded-[32px] space-y-5 sm:space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-[#111111]">Send an Inquiry</h3>
                <p className="text-xs text-[#888888]">I will get back to you within 24 hours.</p>
              </div>

              {formSubmitted ? (
                <div className="p-5 sm:p-6 rounded-2xl bg-[#EBF7EE] border border-[#CBEAD2] text-[#1B7F38] text-center space-y-3">
                  <div className="font-semibold text-xs sm:text-sm">
                    Opening your email app with your inquiry pre-filled!
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#1B7F38]/85">
                    Recipient: <span className="font-semibold">{ANAGHA_DATA.email}</span>
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    <a
                      href={buildMailtoHref()}
                      className="px-4 py-2 rounded-full bg-[#1B7F38] text-white text-xs font-semibold hover:bg-[#15662d] transition-colors inline-flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setInquiryName("");
                        setInquiryEmail("");
                        setInquiryMessage("");
                      }}
                      className="px-4 py-2 rounded-full bg-white border border-[#CBEAD2] text-[#1B7F38] text-xs font-semibold hover:bg-[#F5FBF6] transition-colors cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#555555] mb-1">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] text-xs sm:text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#555555] mb-1">Your Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] text-xs sm:text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#555555] mb-1">Category of Interest</label>
                    <select
                      name="category"
                      value={inquiryCategory}
                      onChange={(e) => setInquiryCategory(e.target.value)}
                      className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] text-xs sm:text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                    >
                      <option>Client Works &amp; Corporate Campaigns</option>
                      <option>Print &amp; Corporate Brochures</option>
                      <option>Food &amp; Culinary Branding</option>
                      <option>Special Days &amp; Festival Creatives</option>
                      <option>Catholic Liturgical Artworks</option>
                      <option>Travel &amp; Destination Tour Posters</option>
                      <option>Senior Graphic Designer Role</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#555555] mb-1">Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      placeholder="Tell me about your project, timeline, and goals..."
                      className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] text-xs sm:text-sm text-[#111111] focus:outline-none focus:border-[#111111] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 sm:py-4 rounded-xl bg-[#111111] text-white font-semibold text-xs sm:text-sm hover:bg-black transition-all shadow-md cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 7. COMPREHENSIVE CASE STUDY & GALLERY MODAL ==================== */}
      {selectedProject && (
        <div
          onClick={closeProjectModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 lg:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-[100dvh] sm:h-auto sm:max-h-[92dvh] lg:h-[90dvh] max-w-7xl bg-white sm:border sm:border-white/15 rounded-none sm:rounded-[24px] lg:rounded-[28px] overflow-hidden flex flex-col shadow-[0_32px_80px_-16px_rgba(0,0,0,0.55)]"
          >
            
            {/* Mobile & Tablet Top Bar (Desktop integrates close into editorial sidebar for max image height) */}
            <div className="px-4 py-3 border-b border-[#EAEAEA] flex lg:hidden items-center justify-between gap-3 bg-white shrink-0 z-10">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs sm:text-sm font-bold text-[#111111] truncate">
                  {selectedProject.title}
                </span>
                <span className="text-[11px] font-medium text-[#777777] hidden sm:inline shrink-0">
                  • {selectedProject.category}
                </span>
              </div>
              <button
                onClick={closeProjectModal}
                aria-label="Close modal"
                className="p-2 rounded-full text-[#666666] hover:text-[#111111] hover:bg-[#F4F4F4] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Stack on Mobile/Tablet, Full-Height Split View on Desktop */}
            <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row">
              
              {/* Left / Top Column: Full-Bleed Dark Studio Gallery Canvas */}
              <div className="flex flex-col bg-[#0E0E11] text-white lg:flex-1 lg:min-w-0 lg:h-full shrink-0 lg:shrink">
                
                {/* Active Image Showcase Display */}
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  onMouseEnter={() => setIsGalleryHovered(true)}
                  onMouseLeave={() => setIsGalleryHovered(false)}
                  className="relative w-full h-[50dvh] min-h-[300px] max-h-[520px] sm:h-[54dvh] lg:h-auto lg:max-h-none lg:flex-1 lg:min-h-0 overflow-hidden bg-[#0E0E11] group"
                >
                  {/* Ambient Color-Matched Blurred Backdrop (Eliminates blank sidebars) */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
                    <Image
                      key={`ambient-${selectedProject.images[activeImageIndex]}`}
                      src={selectedProject.images[activeImageIndex]}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="(max-width: 1024px) 100vw, 70vw"
                      className="object-cover scale-125 blur-3xl opacity-45 saturate-150 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,14,17,0.18)_0%,rgba(14,14,17,0.78)_100%)]" />
                  </div>

                  {prevImageIndex !== null && selectedProject.images[prevImageIndex] && (
                    <div
                      key={`modal-exit-${prevImageIndex}-${activeImageIndex}`}
                      className={`absolute inset-0 pointer-events-none ${
                        slideDirection >= 0 ? "animate-gallery-exit-next" : "animate-gallery-exit-prev"
                      }`}
                    >
                      <Image
                        src={selectedProject.images[prevImageIndex]}
                        alt={`${selectedProject.title} previous image ${prevImageIndex + 1}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 70vw"
                        className="object-contain p-2.5 sm:p-4 lg:p-6 drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)]"
                      />
                    </div>
                  )}

                  <div
                    key={`modal-active-${activeImageIndex}`}
                    className={`absolute inset-0 ${
                      prevImageIndex !== null
                        ? slideDirection >= 0
                          ? "animate-gallery-enter-next"
                          : "animate-gallery-enter-prev"
                        : ""
                    }`}
                  >
                    <Image
                      src={selectedProject.images[activeImageIndex]}
                      alt={`${selectedProject.title} image ${activeImageIndex + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 70vw"
                      onClick={() => setIsLightboxOpen(true)}
                      className="object-contain p-2.5 sm:p-4 lg:p-6 cursor-zoom-in drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)]"
                    />
                  </div>

                  {/* Frosted Glass Top Controls */}
                  {selectedProject.images.length > 1 && (
                    <button
                      onClick={() => setIsAutoPlay((prev) => !prev)}
                      aria-label={isAutoPlay ? "Pause 5 second auto slide" : "Play 5 second auto slide"}
                      title={isAutoPlay ? "Pause auto-change (5s)" : "Resume auto-change (5s)"}
                      className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 px-3 py-1.5 rounded-full bg-black/45 hover:bg-black/65 text-white/95 border border-white/15 backdrop-blur-md flex items-center gap-1.5 shadow-lg text-[11px] font-medium transition-all hover:scale-105 cursor-pointer"
                    >
                      {isAutoPlay ? (
                        <Pause className="w-3 h-3" />
                      ) : (
                        <Play className="w-3 h-3" />
                      )}
                      <span>{isAutoPlay ? "Auto 5s" : "Paused"}</span>
                    </button>
                  )}

                  <button
                    onClick={() => setIsLightboxOpen(true)}
                    aria-label="Open fullscreen image view"
                    title="View fullscreen"
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 px-3 py-1.5 rounded-full bg-black/45 hover:bg-black/65 text-white/95 border border-white/15 backdrop-blur-md flex items-center gap-1.5 shadow-lg text-[11px] font-medium transition-all hover:scale-105 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Expand</span>
                  </button>
                  
                  {/* Frosted Glass Navigation Arrows */}
                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        onClick={showPrevImage}
                        aria-label="Previous image"
                        className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/15 backdrop-blur-md flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={showNextImage}
                        aria-label="Next image"
                        className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/15 backdrop-blur-md flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-black/55 border border-white/10 text-white/90 backdrop-blur-md">
                      {activeImageIndex + 1} / {selectedProject.images.length}
                    </span>
                  </div>

                  {/* 5s Auto-Change Progress Indicator */}
                  {selectedProject.images.length > 1 && isAutoPlay && !isGalleryHovered && !isLightboxOpen && (
                    <div
                      key={`progress-${selectedProject.id}-${activeImageIndex}`}
                      className="animate-gallery-progress absolute bottom-0 left-0 right-0 h-[2.5px] bg-white/80 origin-left z-10 pointer-events-none"
                    />
                  )}
                </div>

                {/* Sleek Scrollbar-Free Thumbnail Dock */}
                {selectedProject.images.length > 1 && (
                  <div className="bg-[#141418] border-t border-white/10 px-3 py-2.5 sm:px-4 shrink-0">
                    <div
                      ref={modalThumbContainerRef}
                      className="no-scrollbar flex gap-2 overflow-x-auto select-none items-center"
                    >
                      {selectedProject.images.map((img, i) => (
                        <button
                          key={i}
                          ref={(el) => {
                            modalThumbRefs.current[i] = el;
                          }}
                          onClick={() => selectImage(i)}
                          aria-label={`View image ${i + 1}`}
                          className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden shrink-0 transition-all cursor-pointer ${
                            activeImageIndex === i
                              ? "ring-2 ring-white ring-offset-2 ring-offset-[#141418] opacity-100 scale-[1.03]"
                              : "opacity-45 hover:opacity-90"
                          }`}
                        >
                          <Image
                            src={img}
                            alt={`Thumbnail ${i + 1}`}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right / Bottom Column: Editorial Specification Panel */}
              <div className="lg:w-[370px] xl:w-[400px] shrink-0 lg:h-full flex flex-col bg-white lg:border-l lg:border-[#EAEAEA]">
                <div className="flex-1 lg:overflow-y-auto p-4 sm:p-6 lg:p-7 space-y-5">
                  
                  {/* Category, Year & Desktop Close Button */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#F4F4F5] text-[10px] font-semibold uppercase tracking-wider text-[#444444]">
                        {selectedProject.category}
                      </span>
                      <span className="text-[11px] font-mono text-[#777777]">
                        {selectedProject.year}
                      </span>
                    </div>
                    <button
                      onClick={closeProjectModal}
                      aria-label="Close modal"
                      className="hidden lg:flex p-2 -mr-2 rounded-full text-[#666666] hover:text-[#111111] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl lg:text-[22px] font-bold text-[#111111] tracking-tight leading-snug">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                      {selectedProject.tagline}
                    </p>
                  </div>

                  {/* Compact Case-Study Metadata Grid */}
                  <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#F8F8FA] border border-[#ECECEE] text-xs">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#888888] block">Client</span>
                      <span className="font-semibold text-[#111111] mt-0.5 block leading-snug">{selectedProject.client}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#888888] block">Role</span>
                      <span className="font-semibold text-[#111111] mt-0.5 block leading-snug">{selectedProject.role}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#888888] block">Timeline</span>
                      <span className="font-semibold text-[#111111] mt-0.5 block leading-snug">{selectedProject.duration}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#888888] block">Showcase</span>
                      <span className="font-semibold text-[#111111] mt-0.5 block leading-snug">
                        {selectedProject.images.length} {selectedProject.images.length === 1 ? "Asset" : "Assets"}
                      </span>
                    </div>
                  </div>

                  {/* Project Overview */}
                  <div className="text-xs sm:text-[13px] text-[#4A4A4A] leading-relaxed">
                    <p>{selectedProject.description}</p>
                  </div>

                  {/* Deliverables */}
                  <div className="pt-4 border-t border-[#F0F0F2] space-y-2.5 text-xs">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#888888] block">
                      Key Deliverables
                    </span>
                    <ul className="space-y-2 text-[#333333]">
                      {selectedProject.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                          <span className="font-medium">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tools & Software Pills */}
                  <div className="pt-4 border-t border-[#F0F0F2] space-y-2.5 text-xs">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#888888] block">
                      Tools &amp; Software
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tools.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg bg-[#F4F4F5] border border-[#E6E6E9] text-[11px] font-medium text-[#222222]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Desktop Pinned Bottom CTA */}
                <div className="hidden lg:block p-5 border-t border-[#EAEAEA] bg-[#FAFAFB] shrink-0">
                  <a
                    href={ANAGHA_DATA.behance}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 px-5 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all flex items-center justify-center gap-2 shadow-sm group"
                  >
                    <span>View Full Case Study on Behance</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Mobile & Tablet Sticky Bottom Bar */}
            <div className="px-4 py-3 border-t border-[#EAEAEA] flex lg:hidden items-center justify-between gap-2.5 bg-[#FAFAFB] shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <span className="text-[11px] sm:text-xs text-[#666666] font-medium truncate">
                {selectedProject.client}
              </span>
              <a
                href={ANAGHA_DATA.behance}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <span>View on Behance</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 8. FULLSCREEN IMAGE LIGHTBOX ==================== */}
      {selectedProject && isLightboxOpen && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6 animate-in fade-in duration-150"
        >
          {/* Lightbox Header */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-3 text-white shrink-0"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/15 shrink-0">
                {activeImageIndex + 1} / {selectedProject.images.length}
              </span>
              <span className="text-xs sm:text-sm font-medium text-white/80 truncate">
                {selectedProject.title}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {selectedProject.images.length > 1 && (
                <button
                  onClick={() => setIsAutoPlay((prev) => !prev)}
                  aria-label={isAutoPlay ? "Pause 5 second auto slide" : "Play 5 second auto slide"}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isAutoPlay ? "Auto 5s" : "Paused"}</span>
                </button>
              )}
              <button
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close fullscreen view"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Fullscreen Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseEnter={() => setIsGalleryHovered(true)}
            onMouseLeave={() => setIsGalleryHovered(false)}
            className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto my-3 overflow-hidden"
          >
            {prevImageIndex !== null && selectedProject.images[prevImageIndex] && (
              <div
                key={`lightbox-exit-${prevImageIndex}-${activeImageIndex}`}
                className={`absolute inset-0 pointer-events-none ${
                  slideDirection >= 0 ? "animate-gallery-exit-next" : "animate-gallery-exit-prev"
                }`}
              >
                <Image
                  src={selectedProject.images[prevImageIndex]}
                  alt={`${selectedProject.title} previous fullscreen image ${prevImageIndex + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            )}

            <div
              key={`lightbox-active-${activeImageIndex}`}
              className={`absolute inset-0 ${
                prevImageIndex !== null
                  ? slideDirection >= 0
                    ? "animate-gallery-enter-next"
                    : "animate-gallery-enter-prev"
                  : ""
              }`}
            >
              <Image
                src={selectedProject.images[activeImageIndex]}
                alt={`${selectedProject.title} fullscreen image ${activeImageIndex + 1}`}
                fill
                sizes="100vw"
                priority
                className="object-contain"
              />
            </div>

            {selectedProject.images.length > 1 && (
              <>
                <button
                  onClick={showPrevImage}
                  aria-label="Previous image"
                  className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={showNextImage}
                  aria-label="Next image"
                  className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Lightbox Bottom Thumbnails */}
          {selectedProject.images.length > 1 && (
            <div
              ref={lightboxThumbContainerRef}
              onClick={(e) => e.stopPropagation()}
              className="no-scrollbar flex gap-2 overflow-x-auto justify-start sm:justify-center py-1 shrink-0 select-none pb-[max(0.25rem,env(safe-area-inset-bottom))]"
            >
              {selectedProject.images.map((img, i) => (
                <button
                  key={i}
                  ref={(el) => {
                    lightboxThumbRefs.current[i] = el;
                  }}
                  onClick={() => selectImage(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeImageIndex === i ? "border-white scale-105" : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${i + 1}`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
