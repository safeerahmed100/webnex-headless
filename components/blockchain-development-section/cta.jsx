"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import React from "react";
import { InquiryModal } from "@/components/shared/inquiry-modal";

import { HeadingTag, useCt } from "@/components/content/content-provider";

import { MediaImg } from "@/components/shared/media";

export function CTA() {
  const ct = useCt();
  const router = useRouter();
  // Modal state
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  // Open modal
  const openModal = () => {
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="relative w-full overflow-hidden bg-[#1d4ed8]">
      <section
        id="testimonials"
        className="blockchain-dev-cta-section relative w-full h-auto min-h-0 overflow-hidden flex flex-col items-center justify-center text-center py-4 sm:py-10 md:py-20"
        style={{
          background:
            "linear-gradient(135deg, rgba(52, 68, 218, 0.7) 0%, rgba(28, 36, 116, 0.7) 50%, #3B82F6 150%)",
        }}
      >
        {/* Animated Background GIF - Smooth Radial Mask Blend */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <MediaImg
            src={ct(
              "blockchain-development-section/cta:1",
              "/Images/Slider-Liquid-Blob-Ani.mp4"
            )}
            alt={ct("blockchain-development-section/cta:2", "Animated background")}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-40 mix-blend-screen"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 90%)",
              maskImage:
                "radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 90%)",
            }}
            loading="lazy"
            decoding="async" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center w-full h-auto min-h-0">
          {/* Text Content - Centered */}
          <motion.div
            className="flex flex-col items-center justify-center text-center w-full max-w-[1240px] mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Main Heading */}
            <HeadingTag
              ck="blockchain-development-section/cta:3"
              tag="h2"
              animated
              className="text-white mt-0 mb-2 sm:mb-4 md:mb-6 mx-auto max-w-[1200px] text-center uppercase block w-full"
              style={{
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Arial, sans-serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(20px, 4.5vw, 57.88px)",
                lineHeight: "1.15",
                letterSpacing: "0%",
                textTransform: "uppercase",
                textAlign: "center",
                marginTop: 0,
                paddingTop: 0,
                opacity: 1,
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}>{ct("blockchain-development-section/cta:4", "Start Your Blockchain")}{" "}
              <span className="text-[#2D7CFF]">{ct("blockchain-development-section/cta:5", "Project")}</span>
            </HeadingTag>

            {/* Subtitle */}
            <motion.p
              className="text-white text-xs sm:text-base md:text-lg lg:text-xl leading-normal sm:leading-relaxed mt-0 mb-2 sm:mb-4 md:mb-6 max-w-3xl mx-auto text-center font-normal w-full block"
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                opacity: 0.9,
                textAlign: "center",
                marginTop: 0,
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >{ct(
              "blockchain-development-section/cta:6",
              "Webnex Designs provides blockchain development services in the USA for smart contracts, decentralized applications (dApps), tokenomics, Web3 integrations, and custom blockchain solutions. Every project is built with security, transparency, and scalable architecture."
            )}</motion.p>

            <motion.p
              className="sec-desc-2 text-white text-xs sm:text-base md:text-lg lg:text-xl leading-normal sm:leading-relaxed mt-0 mb-3 sm:mb-5 md:mb-6 max-w-3xl mx-auto text-center font-normal w-full block"
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                opacity: 0.9,
                textAlign: "center",
                marginTop: 0,
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >{ct(
              "blockchain-development-section/cta:7",
              "Contact Webnex Designs to discuss your Web3 and blockchain development project."
            )}</motion.p>
            {/* CTA Button */}
            <motion.div
              className="flex justify-center items-center w-full mt-1 sm:mt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <button
                className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
                style={{
                  height: "clamp(40px, 5vw, 58px)",
                  padding: "0 clamp(12px, 3vw, 20px)",
                  gap: "4px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "27px",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                  border: "none",
                  textDecoration: "none",
                  textDecorationLine: "none",
                  whiteSpace: "nowrap",
                  background:
                    "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3444DA 50%, #3444DA 100%)",
                  backgroundSize: "300% 300%",
                  backgroundPosition: "0% 0%",
                  transition:
                    "all 0.7s cubic-bezier(0.4, 0, 0.2, 1), background-position 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
                onClick={openModal}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundPosition = "100% 100%";
                  const arrowDiv =
                    e.currentTarget.querySelector(".arrow-container");
                  if (arrowDiv) {
                    arrowDiv.style.backgroundPosition = "100% 100%";
                  }
                  const textSpan =
                    e.currentTarget.querySelector(".view-all-text");
                  if (textSpan) {
                    textSpan.style.color = "#FFFFFF";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundPosition = "0% 0%";
                  const arrowDiv =
                    e.currentTarget.querySelector(".arrow-container");
                  if (arrowDiv) {
                    arrowDiv.style.backgroundPosition = "0% 0%";
                  }
                  const textSpan =
                    e.currentTarget.querySelector(".view-all-text");
                  if (textSpan) {
                    textSpan.style.color = "#000000";
                  }
                }}
              >
                <span
                  className="view-all-text relative z-10 font-semibold transition-colors duration-700"
                  style={{
                    fontSize: "clamp(12px, 2.2vw, 18px)",
                    fontWeight: 600,
                    lineHeight: "clamp(16px, 2.8vw, 22px)",
                    color: "#000000",
                    transition: "color 0.7s ease",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, system-ui, sans-serif",
                  }}
                >{ct("blockchain-development-section/cta:8", "Schedule a Consultation")}</span>
                <div
                  className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180 "
                  style={{
                    width: "clamp(36px, 5vw, 54px)",
                    height: "clamp(36px, 5vw, 54px)",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    background:
                      "linear-gradient(135deg, #3444DA 0%, #3444DA 50%, #FFFFFF 50%, #FFFFFF 100%)",
                    backgroundSize: "300% 300%",
                    backgroundPosition: "0% 0%",
                    transition:
                      "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), background-position 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 54 54"
                    fill="none"
                    className="w-full h-full p-2 transition-all duration-800 relative z-10"
                    style={{
                      transform: "rotate(0deg)",
                      transition:
                        "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                    }}
                  >
                    <circle cx="27" cy="27" r="27" fill="transparent" />
                    <path
                      d="M20 27h14m-6-6l6 6-6 6"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-colors duration-800 group-hover:stroke-[#3444DA]"
                      style={{
                        filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
                      }}
                    />
                  </svg>
                </div>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct(
          "blockchain-development-section/cta:9",
          "Blockchain Development Consultation"
        )}
      />
    </div>
  );
}
