"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { websitePortfolioData as websitePortfolioData__d } from "@/lib/websitePortfolioData";
import { HeadingTag, useContentList, useCt, useContentListGroup } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

import { withSlash } from "@/lib/links";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const services__d = [
  { id: "all", name: "All" },
  { id: "web", name: "Web" },
  { id: "app", name: "App" },
  { id: "logo", name: "Logo" },
  { id: "branding", name: "Branding" },
  { id: "animation", name: "Animation" },
  { id: "merchandise", name: "Merchandise" },
];

// The "Web" projects come from the site-wide "Portfolio: websites" list.
const toWebsiteProject = (website) => ({
  src: website.image,
  alt: website.name,
  url: website.url,
  name: website.name,
  isWebsite: true,
});

const portfolioData__d = {
  web: websitePortfolioData__d.map(toWebsiteProject),
  app: [
    { src: "/assets/portfolio/App/Maskgroup.webp", alt: "App Project 1" },
    { src: "/assets/portfolio/App/Maskgroup-1.webp", alt: "App Project 2" },
    { src: "/assets/portfolio/App/Maskgroup-2.webp", alt: "App Project 3" },
    { src: "/assets/portfolio/App/Maskgroup-3.webp", alt: "App Project 4" },
    { src: "/assets/portfolio/App/Maskgroup-4.webp", alt: "App Project 5" },
    { src: "/assets/portfolio/App/Maskgroup-5.webp", alt: "App Project 6" },
    { src: "/assets/portfolio/App/Maskgroup-6.webp", alt: "App Project 7" },
    { src: "/assets/portfolio/App/Maskgroup-7.webp", alt: "App Project 8" },
  ],
  logo: [
    { src: "/assets/portfolio/Logo/01.webp", alt: "Logo Project 1" },
    { src: "/assets/portfolio/Logo/02.webp", alt: "Logo Project 2" },
    { src: "/assets/portfolio/Logo/03.webp", alt: "Logo Project 3" },
    { src: "/assets/portfolio/Logo/04.webp", alt: "Logo Project 4" },
    { src: "/assets/portfolio/Logo/05.webp", alt: "Logo Project 5" },
    { src: "/assets/portfolio/Logo/06.mp4", alt: "Logo Project 6" },
    { src: "/assets/portfolio/Logo/07.webp", alt: "Logo Project 7" },
    { src: "/assets/portfolio/Logo/08.webp", alt: "Logo Project 8" },
  ],
  branding: [
    {
      src: "/assets/portfolio/Branding/Grid-01.webp",
      alt: "Branding Project 1",
    },
    {
      src: "/assets/portfolio/Branding/Grid-02.webp",
      alt: "Branding Project 2",
    },
    {
      src: "/assets/portfolio/Branding/Grid-03.webp",
      alt: "Branding Project 3",
    },
    {
      src: "/assets/portfolio/Branding/Grid-04.webp",
      alt: "Branding Project 4",
    },
    {
      src: "/assets/portfolio/Branding/Grid-05.webp",
      alt: "Branding Project 5",
    },
    {
      src: "/assets/portfolio/Branding/Grid-06.webp",
      alt: "Branding Project 6",
    },
   
  ],
  animation: [
    {
      src: "/assets/portfolio/animation/Maskgroup.mp4",
      alt: "Animation Project 1",
    },
    {
      src: "/assets/portfolio/animation/Maskgroup-2.mp4",
      alt: "Animation Project 2",
    },
    {
      src: "/assets/portfolio/animation/Maskgroup-3.mp4",
      alt: "Animation Project 3",
    },
    {
      src: "/assets/portfolio/animation/Maskgroup-4.mp4",
      alt: "Animation Project 4",
    },
    {
      src: "/assets/portfolio/animation/Maskgroup-5.mp4",
      alt: "Animation Project 5",
    },
    {
      src: "/assets/portfolio/animation/Maskgroup-6.mp4",
      alt: "Animation Project 6",
    },
    {
      src: "/assets/portfolio/animation/Maskgroup-7.mp4",
      alt: "Animation Project 7",
    },
    {
      src: "/assets/portfolio/animation/Maskgroup-8.mp4",
      alt: "Animation Project 8",
    },
  ],
  merchandise: [
    {
      src: "/assets/portfolio/marchandise/01.webp",
      alt: "Merchandise Project 1",
    },
    {
      src: "/assets/portfolio/marchandise/02.webp",
      alt: "Merchandise Project 2",
    },
    {
      src: "/assets/portfolio/marchandise/03.webp",
      alt: "Merchandise Project 3",
    },
    {
      src: "/assets/portfolio/marchandise/04.webp",
      alt: "Merchandise Project 4",
    },
    {
      src: "/assets/portfolio/marchandise/05.webp",
      alt: "Merchandise Project 5",
    },
    {
      src: "/assets/portfolio/marchandise/06.webp",
      alt: "Merchandise Project 6",
    },
    {
      src: "/assets/portfolio/marchandise/07.webp",
      alt: "Merchandise Project 7",
    },
    {
      src: "/assets/portfolio/marchandise/08.webp",
      alt: "Merchandise Project 8",
    },
  ],
};

function ServiceButton({ service, isActive, onClick }) {
  return (
    <button
      onClick={() => onClick(service.id)}
      className={`transition-all duration-300 ${
        isActive ? "text-white" : "text-white hover:text-gray-300 opacity-90 hover:opacity-100"
      }`}
      style={{
        color: "white",
        height: "auto",
        minWidth: isActive ? "90px" : "auto",
        borderRadius: "130px",
        background: isActive
          ? "linear-gradient(89.81deg, #B60CF2 0.91%, #3444DA 106.15%)"
          : "transparent",
        fontFamily: "Inter, sans-serif",
        fontWeight: 600,
        fontSize: "clamp(13px, 3.2vw, 19px)",
        lineHeight: "100%",
        letterSpacing: "0%",
        whiteSpace: "nowrap",
        border: "none",
        cursor: "pointer",
        position: "relative",
        zIndex: 10,
        padding: isActive ? "10px 24px" : "8px 14px",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {service.name}
    </button>
  );
}

export function Projects() {
  const websitePortfolioData = useContentList("lib/websitePortfolioData:1", websitePortfolioData__d);
  const portfolioDefaults = useMemo(
    () => ({ ...portfolioData__d, web: websitePortfolioData.map(toWebsiteProject) }),
    [websitePortfolioData]
  );
  const portfolioData = useContentListGroup("portfolio-section/projects:10", portfolioDefaults);
  const ct = useCt();
  const services = useContentList("portfolio-section/projects:1", services__d);
  const [activeService, setActiveService] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const getDisplayedProjects = () => {
    if (activeService === "all") {
      return Object.values(portfolioData).flat();
    }
    return portfolioData[activeService] || [];
  };

  const displayedProjects = getDisplayedProjects();

  return (
    <section
      className="portfolio-projects-section relative py-[24] md:py-[32] overflow-hidden"
      style={{
        background: "#000000",
      }}
    >
      {/* Professional Background Effects */}
      <div className="absolute inset-0">
        <div
          className="absolute rounded-full animate-pulse opacity-30"
          style={{
            top: "25%",
            right: "25%",
            width: "800px",
            height: "600px",
            background:
              "radial-gradient(circle, rgba(52, 68, 218, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)",
            filter: "blur(120px)",
          }}
        />
        <div
          className="absolute rounded-full opacity-40"
          style={{
            bottom: "33%",
            left: "33%",
            width: "600px",
            height: "400px",
            background:
              "radial-gradient(circle, rgba(52, 68, 218, 0.1) 0%, transparent 100%)",
            filter: "blur(100px)",
          }}
        />
      </div>

      <div className="portfolio-projects-container container mx-auto px-6 relative z-10 max-w-[1280px] ">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="text-center space-y-6 flex flex-col items-center ">
            <motion.div
              variants={fadeInUp}
              className="flex flex-col items-center"
            >
              {/* Portfolio Label */}
              <div
                className="rounded-full uppercase font-semibold mb-2 "
                style={{
                  color: "rgba(58, 130, 247, 1)",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  fontSize: "22.17px",
                  fontWeight: 400,
                  lineHeight: "31.04px",
                  letterSpacing: "0%",
                  width: "164px",
                  height: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textTransform: "uppercase",
                }}
              >{ct("portfolio-section/projects:2", "Portfolio")}</div>

              {/* Main Title */}
              <HeadingTag ck="portfolio-section/projects:3" tag="h2" className="space-y-2">
                <div
                  className="portfolio-projects-title uppercase text-center"
                  style={{
                    color: "#FFFFFF",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontSize: "75px",
                    fontWeight: 400,
                    lineHeight: "105px",
                    letterSpacing: "0%",
                  }}
                >{ct("portfolio-section/projects:4", "Our Recent")}</div>
                <div
                  className="portfolio-projects-title-blue uppercase text-center"
                  style={{
                    color: "#3A82F7",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontSize: "75px",
                    fontWeight: 400,
                    lineHeight: "105px",
                    letterSpacing: "0%",
                  }}
                >{ct("portfolio-section/projects:5", "Projects")}</div>
              </HeadingTag>
            </motion.div>
          </div>

          {/* Service Filter Buttons - 2 Centered Rows */}
          <motion.div
            variants={fadeInUp}
            className="portfolio-filter-buttons flex flex-col items-center gap-3 sm:gap-5 md:gap-6 my-6 md:my-10 w-full"
          >
            {/* Row 1: All, Web, App, Logo */}
            <div className="portfolio-filter-row flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-5 md:gap-14 lg:gap-20">
              {services.slice(0, 4).map((service) => (
                <ServiceButton
                  key={service.id}
                  service={service}
                  isActive={activeService === service.id}
                  onClick={setActiveService}
                />
              ))}
            </div>

            {/* Row 2: Branding, Animation, Merchandise */}
            <div className="portfolio-filter-row flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-5 md:gap-14 lg:gap-20">
              {services.slice(4).map((service) => (
                <ServiceButton
                  key={service.id}
                  service={service}
                  isActive={activeService === service.id}
                  onClick={setActiveService}
                />
              ))}
            </div>
          </motion.div>

          {/* Projects Grid - Responsive Layout */}
          <motion.div
            key={activeService}
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="portfolio-projects-grid w-full"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
              justifyItems: "center",
            }}
          >
            {displayedProjects.map((project, index) => {
              const isHovered = hoveredIndex === index;

              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  style={{
                    width: "100%",
                    maxWidth: "350px",
                    aspectRatio: "1",
                    position: "relative",
                    borderRadius: "14px",
                    overflow: "hidden",
                    backgroundColor: "#000",
                    cursor: "pointer",
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => {
                    if (!project.isWebsite) {
                      console.log("Card clicked, setting image:", project);
                      setSelectedImage(project);
                    }
                  }}
                  whileHover={{ boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                >
                  <MediaImage
                    src={project.src}
                    alt={project.alt}
                    width={350}
                    height={350}
                    style={{
                      objectFit: "cover",
                      width: "100%",
                      height: "100%",
                      borderRadius: "14px",
                      transform: isHovered ? "scale(1.05)" : "scale(1)",
                      transition: "transform 0.3s ease",
                    }}
                    unoptimized
                  />

                  {/* View Button Overlay */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      backgroundColor: "rgba(0, 0, 0, 0.4)",
                      backdropFilter: "blur(4px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "14px",
                      opacity: isHovered ? 1 : 0,
                      transition: "opacity 0.3s ease",
                      pointerEvents: isHovered ? "auto" : "none",
                    }}
                  >
                    {project.isWebsite ? (
                      <motion.a
                        href={withSlash(project.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "12px 24px",
                          borderRadius: "10px",
                          fontWeight: "600",
                          fontSize: "14px",
                          background:
                            "linear-gradient(135deg, #B60CF2 0%, #3444DA 100%)",
                          color: "#FFFFFF",
                          boxShadow: "0 8px 24px rgba(182, 12, 242, 0.35)",
                          border: "1px solid rgba(255, 255, 255, 0.15)",
                          textDecoration: "none",
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>{ct("portfolio-section/projects:6", "Visit Website")}</span>
                        <svg
                          width="16"
                          height="16"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </motion.a>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          console.log(
                            "View button clicked, setting image:",
                            project
                          );
                          setSelectedImage(project);
                        }}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "12px 24px",
                          borderRadius: "10px",
                          fontWeight: "600",
                          fontSize: "14px",
                          background:
                            "linear-gradient(135deg, #B60CF2 0%, #3444DA 100%)",
                          color: "#FFFFFF",
                          border: "1px solid rgba(255, 255, 255, 0.15)",
                          cursor: "pointer",
                          boxShadow: "0 8px 24px rgba(182, 12, 242, 0.35)",
                        }}
                      >
                        <span>{ct("portfolio-section/projects:7", "View")}</span>
                        <svg
                          width="16"
                          height="16"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Image Modal/Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0, 0, 0, 0.9)",
              backdropFilter: "blur(4px)",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px",
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "90vw",
                maxHeight: "90vh",
                margin: "auto",
              }}
            >
              {/* Close Button - Fixed Position */}
              <button
                onClick={() => setSelectedImage(null)}
                style={{
                  position: "absolute",
                  top: "-50px",
                  right: "0px",
                  width: "44px",
                  height: "44px",
                  backgroundColor: "#FFFFFF",
                  border: "2px solid #E5E7EB",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  zIndex: 10,
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#F3F4F6";
                  e.target.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#FFFFFF";
                  e.target.style.transform = "scale(1)";
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {/* Image Container */}
              <div
                style={{
                  width: "100%",
                  borderRadius: "14px",
                  overflow: "hidden",
                  boxShadow: "0 25px 50px rgba(0, 0, 0, 0.25)",
                }}
              >
                <MediaImage
                  src={selectedImage?.src || ct("portfolio-section/projects:8", "/assets/portfolio/Web/01.webp")}
                  alt={selectedImage?.alt || ct("portfolio-section/projects:9", "Test image")}
                  width={1200}
                  height={1200}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: "80vh",
                    objectFit: "contain",
                    display: "block",
                  }}
                  unoptimized
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
