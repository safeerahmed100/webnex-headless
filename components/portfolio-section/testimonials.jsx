"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { InquiryModal } from "@/components/shared/inquiry-modal";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { MediaImg } from "@/components/shared/media";

export function Testimonials() {
  const ct = useCt();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="relative max-w-full" style={{ marginTop: "50px" }}>
      <section
        id="testimonials"
        className="relative py-16 md:py-24 overflow-hidden mx-[100]"
        style={{
          background:
            "linear-gradient(135deg, rgba(52, 68, 218, 0.7) 0%, rgba(28, 36, 116, 0.7) 50%, #3B82F6 150%)",
          maxHeight: "800px",
        }}
      >
        {/* Animated Background GIF Overlay */}
        <div
          className="absolute inset-0 bottom-[-400] right-[300]"
          style={{ opacity: 0.3, zIndex: -1 }}
        >
          <MediaImg
            src={ct("portfolio-section/testimonials:1", "/Images/Slider-Liquid-Blob-Ani.mp4")}
            alt={ct("portfolio-section/testimonials:2", "Animated background")}
            className="w-full h-full"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              top: "10%",
              objectPosition: "center",
              display: "block",
              transform: "scaleX(1.5) scaleY(0.5)",
            }}
            loading="lazy"
            decoding="async" />
        </div>

        {/* Content Container */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 flex items-center justify-center w-[1240px]">
          {/* Text Content - Centered */}
          <motion.div
            className="flex flex-col items-center justify-center text-center w-[1240px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Main Heading */}
            <HeadingTag
              ck="portfolio-section/testimonials:3"
              tag="h5"
              animated
              className="text-white mb-6 mx-auto flex max-w-[1200px] flex-wrap"
              style={{
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Arial, sans-serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(36px, 5vw, 57.88px)",
                lineHeight: "1.5",
                letterSpacing: "0%",
                textTransform: "uppercase",
                opacity: 1,
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}>{ct("portfolio-section/testimonials:4", "Let's Grow Together")}</HeadingTag>

            {/* Subheading */}
            <motion.p
              className="text-white/80 mb-8 mx-auto max-w-[800px]"
              style={{
                fontFamily: "Inter, Arial, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(14px, 2vw, 18px)",
                lineHeight: "1.6",
                letterSpacing: "0%",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >{ct(
              "portfolio-section/testimonials:5",
              "Ready to transform your vision into reality? Let's collaborate and create something extraordinary together."
            )}</motion.p>

            {/* CTA Button */}
            <motion.button
              className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
              style={{
                height: "58px",
                padding: "0 20px",
                gap: "4px",
                backgroundColor: "#FFFFFF",
                borderRadius: "27px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                border: "none",
                textDecoration: "none",
                whiteSpace: "nowrap",
                background:
                  "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3444DA 50%, #3444DA 100%)",
                backgroundSize: "300% 300%",
                backgroundPosition: "0% 0%",
                transition:
                  "all 0.7s cubic-bezier(0.4, 0, 0.2, 1), background-position 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundPosition = "100% 100%";
                const arrowDiv =
                  e.currentTarget.querySelector(".arrow-container");
                if (arrowDiv) arrowDiv.style.backgroundPosition = "100% 100%";
                const textSpan =
                  e.currentTarget.querySelector(".view-all-text");
                if (textSpan) textSpan.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundPosition = "0% 0%";
                const arrowDiv =
                  e.currentTarget.querySelector(".arrow-container");
                if (arrowDiv) arrowDiv.style.backgroundPosition = "0% 0%";
                const textSpan =
                  e.currentTarget.querySelector(".view-all-text");
                if (textSpan) textSpan.style.color = "#000000";
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
              onClick={openModal}
            >
              <span
                className="view-all-text relative z-10 transition-colors duration-700 group-hover:text-white"
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  lineHeight: "22px",
                  color: "#000000",
                }}
              >{ct("portfolio-section/testimonials:6", "Start Your Project")}</span>
              <div
                className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180 "
                style={{
                  width: "54px",
                  height: "54px",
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
                  width="54"
                  height="54"
                  viewBox="0 0 54 54"
                  fill="none"
                  className="transition-all duration-800 relative z-10"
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
            </motion.button>
          </motion.div>
        </div>
      </section>
      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct("portfolio-section/testimonials:7", "Portfolio Strategy Call")}
      />
    </div>
  );
}
