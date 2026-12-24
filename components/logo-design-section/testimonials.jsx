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
    <div
      className="logo-testimonials-wrap relative max-w-full"
      style={{ marginTop: "50px" }}
    >
      {/* FLOATING IMAGE - HALF ON BANNER, HALF ABOVE */}
      {/* <motion.div
        className="absolute right-[100] z-[99999]"
        style={{
          // top: "0px",
          bottom: "0",
          // right: "20%",
          // backgroundColor: "red",
          // width: "500px",
          height: "450px",
        }}
        initial={{ opacity: 0, x: 50, scale: 0.9 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Image
          src="/Images/123131313.webp"
          alt="Professional woman on phone"
          width={400}
          height={600}
          className="w-full h-full object-cover"
          style={{
            filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.3))",
          }}
          priority
        />
      </motion.div> */}

      <section
        id="testimonials"
        className="logo-testimonials-section relative py-16 md:py-24 overflow-hidden mx-[100]"
        style={{
          background:
            "linear-gradient(135deg, rgba(52, 68, 218, 0.7) 0%, rgba(28, 36, 116, 0.7) 50%, #3B82F6 150%)",
          maxHeight: "800px",
        }}
      >
        {/* Animated Background GIF Overlay */}
        <div
          className="logo-testimonials-bg absolute inset-0 bottom-[-400] right-[300]"
          style={{ opacity: 0.3, zIndex: -1 }}
        >
          <MediaImg
            src={ct("logo-design-section/testimonials:1", "/Images/Slider-Liquid-Blob-Ani.mp4")}
            alt={ct("logo-design-section/testimonials:2", "Animated background")}
            className="w-full h-full"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              top: "10%",
              objectPosition: "center",
              display: "block",
              transform: "rotate(90deg)",
              transform: "scaleX(1.5) scaleY(0.5)",
            }}
            loading="lazy"
            decoding="async" />
        </div>

        {/* Content Container */}
        <div className="logo-testimonials-container relative z-20 max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 flex items-center justify-center w-[1240px]">
          {/* Text Content - Centered */}
          <motion.div
            className="logo-testimonials-content flex flex-col items-center justify-center text-center w-[1240px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Main Heading */}
            <HeadingTag
              ck="logo-design-section/testimonials:3"
              tag="h2"
              animated
              className="text-white mb-6 mx-auto flex max-w-[1200px] flex-wrap"
              style={{
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Arial, sans-serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(36px, 5vw, 57.88px)",
                // lineHeight: "1.5",
                // letterSpacing: "0%",
                textTransform: "uppercase",
                opacity: 1,
                // maxWidth: "649px",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}>{ct("logo-design-section/testimonials:4", "Logo Design Solutions")}</HeadingTag>

            {/* Subtitle */}
            <motion.p
              className="text-white text-base md:text-lg lg:text-xl leading-relaxed mb-8 max-w-lg mx-auto text-center"
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                opacity: 0.9,
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >{ct(
              "logo-design-section/testimonials:5",
              "Webnex Designs creates logo designs that become part of a consistent and recognizable brand identity. Our work focuses on developing visual elements that align with your brand style and can be used across digital and printed materials."
            )}</motion.p>
            <motion.p
              className="text-white text-base md:text-lg lg:text-xl leading-relaxed mb-8 max-w-lg mx-auto text-center"
              style={{
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto,Inter, system-ui, sans-serif",
                opacity: 0.9,
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >{ct(
              "logo-design-section/testimonials:6",
              "Connect with Webnex Designs to discuss your logo design project."
            )}</motion.p>
            {/* CTA Button */}
            <motion.div
              className="flex justify-center items-center w-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
              style={{
                marginTop: "clamp(10px, 4vw, 10px)",
              }}
            >
              <button
                onClick={openModal}
                className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
                style={{
                  height: "clamp(48px, 6vw, 58px)",
                  padding: "0 clamp(16px, 3vw, 20px)",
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
                  marginBottom: "40px",
                }}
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
                    fontSize: "clamp(14px, 2.5vw, 18px)",
                    fontWeight: 600,
                    lineHeight: "clamp(18px, 3vw, 22px)",
                    color: "#000000",
                    transition: "color 0.7s ease",
                  }}
                >{ct("logo-design-section/testimonials:7", "Book A Call")}</span>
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
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mobile-only overrides (desktop/MacBook unchanged) */}
      <style jsx>{`
        @media (max-width: 1023px) {
          .logo-testimonials-section {
            margin-left: 0 !important;
            margin-right: 0 !important;
            padding: 3rem 24px !important;
          }

          .logo-testimonials-container {
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 !important;
          }

          .logo-testimonials-content {
            width: 100% !important;
            max-width: 100% !important;
            text-align: center !important;
          }
        }

        @media (max-width: 768px) {
          .logo-testimonials-bg {
            display: none !important;
          }

          .logo-testimonials-section {
            padding: 2rem 16px !important;
          }

          .logo-testimonials-content h5 {
            font-size: clamp(24px, 6vw, 36px) !important;
          }
        }
      `}</style>
      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct("logo-design-section/testimonials:8", "Logo Design Strategy Call")}
      />
    </div>
  );
}
