"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { websitePortfolioData as websitePortfolioData__d } from "@/lib/websitePortfolioData";

import { HeadingTag, useCt, useContentList } from "@/components/content/content-provider";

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

export function WebsiteShowcase() {
  const websitePortfolioData = useContentList("lib/websitePortfolioData:1", websitePortfolioData__d);
  const ct = useCt();
  const [selectedImage, setSelectedImage] = useState(null);
  return (
    <>
      <section
        className="relative py-24 md:py-40 overflow-hidden"
        style={{
          background: "#000000",
        }}
      >
        {/* Professional Background Effects */}
        <div className="absolute inset-0">
          <div
            className="absolute rounded-full animate-pulse opacity-40"
            style={{
              top: "20%",
              left: "10%",
              width: "600px",
              height: "600px",
              background:
                "radial-gradient(circle, rgba(52, 68, 218, 0.2) 0%, rgba(139, 92, 246, 0.1) 100%)",
              filter: "blur(100px)",
            }}
          />
          <div
            className="absolute rounded-full opacity-30"
            style={{
              bottom: "10%",
              right: "5%",
              width: "500px",
              height: "500px",
              background:
                "radial-gradient(circle, rgba(182, 12, 242, 0.15) 0%, rgba(52, 68, 218, 0.1) 100%)",
              filter: "blur(100px)",
            }}
          />
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10 max-w-[1400px]">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20 md:mb-28"
          >
            <HeadingTag
              ck="portfolio-section/website-showcase:1"
              tag="h2"
              className="uppercase font-bold mb-6"
              style={{
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                fontSize: "clamp(36px, 8vw, 56px)",
                color: "#FFFFFF",
                lineHeight: "1.2",
                letterSpacing: "-1px",
              }}>{ct("portfolio-section/website-showcase:2", "Featured")}{" "}
              <span style={{ color: "#3A82F7" }}>{ct("portfolio-section/website-showcase:3", "Website Projects")}</span>
            </HeadingTag>
            <p
              style={{
                fontSize: "17px",
                color: "#A0A0A0",
                maxWidth: "700px",
                margin: "0 auto",
                lineHeight: "1.7",
                fontWeight: 400,
              }}
            >{ct(
              "portfolio-section/website-showcase:4",
              "Explore our latest web design projects with stunning visuals and exceptional user experiences"
            )}</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="w-full"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
              justifyItems: "center",
            }}
          >
            {websitePortfolioData.map((website, index) => (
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
                onHoverStart={() => {
                  // Force show overlay on hover
                  const overlay = document.getElementById(`overlay-${index}`);
                  if (overlay) overlay.style.opacity = "1";
                }}
                onHoverEnd={() => {
                  // Hide overlay when not hovering
                  const overlay = document.getElementById(`overlay-${index}`);
                  if (overlay) overlay.style.opacity = "0";
                }}
                whileHover={{ boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
              >
                <Image
                  src={website.image}
                  alt={website.name}
                  width={350}
                  height={350}
                  style={{
                    objectFit: "cover",
                    width: "100%",
                    height: "100%",
                    borderRadius: "14px",
                  }}
                  unoptimized
                />

                {/* Visit Button Overlay */}
                <div
                  id={`overlay-${index}`}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: "rgba(0, 0, 0, 0.7)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "14px",
                    opacity: 0,
                    transition: "opacity 0.3s ease",
                    zIndex: 2,
                  }}
                >
                  <motion.a
                    href={withSlash(website.url)}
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
                    <span>{ct("portfolio-section/website-showcase:5", "Visit Website")}</span>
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
                </div>

                {/* Click to view modal */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: 1,
                  }}
                  onClick={() => setSelectedImage(website)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Image Modal with Glassy Effect - Outside Section */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            style={{
              background: "rgba(0, 0, 0, 0.7)",
              backdropFilter: "blur(10px)",
            }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[28px]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.08) 100%)",
                backdropFilter: "blur(25px)",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                boxShadow:
                  "0 30px 60px rgba(0, 0, 0, 0.4), 0 0 1px rgba(255, 255, 255, 0.15) inset",
              }}
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 z-20 p-2 rounded-full"
                style={{
                  background: "rgba(0, 0, 0, 0.6)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                }}
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </motion.button>

              {/* Image Container */}
              <div className="relative w-full overflow-hidden rounded-t-[28px]">
                <Image
                  src={selectedImage.image}
                  alt={selectedImage.name}
                  width={1400}
                  height={900}
                  className="w-full h-auto object-cover"
                  unoptimized />
              </div>

              {/* Website Info */}
              <div className="p-8 md:p-10">
                <HeadingTag
                  ck="portfolio-section/website-showcase:6"
                  tag="h3"
                  className="text-3xl md:text-4xl font-bold mb-3"
                  style={{
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    color: "#FFFFFF",
                    letterSpacing: "-0.8px",
                  }}>
                  {selectedImage.name}
                </HeadingTag>
                <p
                  className="text-base md:text-lg mb-8"
                  style={{
                    color: "#B60CF2",
                    fontWeight: 500,
                  }}
                >
                  {selectedImage.url}
                </p>
                <motion.a
                  href={withSlash(selectedImage.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-[12px] font-semibold text-base"
                  style={{
                    background:
                      "linear-gradient(135deg, #B60CF2 0%, #3444DA 100%)",
                    color: "#FFFFFF",
                    boxShadow:
                      "0 12px 32px rgba(182, 12, 242, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                  }}
                  whileHover={{
                    scale: 1.08,
                    boxShadow:
                      "0 16px 40px rgba(182, 12, 242, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                  }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span>{ct("portfolio-section/website-showcase:7", "Visit Website")}</span>
                  <svg
                    className="w-5 h-5"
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
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
