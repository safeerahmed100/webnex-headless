"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { InquiryModal } from "@/components/shared/inquiry-modal";

import { HeadingTag, useCt } from "@/components/content/content-provider";

const fadeInUp = {
  initial: { opacity: 1, y: 0 },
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

export function Hero() {
  const ct = useCt();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <section
      id="home"
      className="hero-section"
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: "#000",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/heroBackgroundVideo-poster.webp"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      >
        <source
          src={ct("sections/hero:1", "/heroBackgroundVideo-opt.mp4")}
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay for text readability */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0, 0, 0, 0.5)",
          zIndex: 1,
        }}
        aria-hidden
      />

      {/* Background Image - Commented Out */}
      {/* <Image
        src="/Images/shutterstock_3479050771 1.gif"
        alt=""
        aria-hidden
        className="object-cover object-left-top opacity-70"
        priority
        unoptimized
        width={1045}
        height={763}
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          left: 400,
          width: "100%",
          height: "auto",
          zIndex: -1,
        }}
      /> */}

      {/* Centered Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "clamp(120px, 15vh, 160px) 20px 40px 20px",
          maxWidth: "1200px",
          width: "100%",
        }}
      >
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          {/* Main Heading - Responsive Design */}
          <HeadingTag
            ck="sections/hero:2"
            tag="h1"
            animated
            variants={fadeInUp}
            className="hero-heading"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              margin: 0,
              gap: "clamp(8px, 1.5vw, 16px)",
            }}
          >
            <div
              className="hero-text-line"
              style={{
                color: "#FFFFFF",
                textTransform: "uppercase",
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                fontSize: "clamp(40px, 9vw, 90px)",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              {ct("sections/hero:3", "Welcome")}{" "}
            </div>
            <div
              className="hero-text-line"
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                textTransform: "uppercase",
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                fontSize: "clamp(40px, 9vw, 90px)",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                gap: "clamp(12px, 2.5vw, 28px)",
              }}
            >
              <span style={{ color: "#FFFFFF" }}>
                {ct("sections/hero:4", "to ")}
              </span>
              <span style={{ color: "#3A82F7" }}>
                {ct("sections/hero:5", "Webnex")}
              </span>
            </div>
            <div
              className="hero-text-line"
              style={{
                color: "#FFFFFF",
                textTransform: "uppercase",
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                fontSize: "clamp(40px, 9vw, 90px)",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              {" "}
              {ct("sections/hero:6", "Designs")}
            </div>
          </HeadingTag>

          {/* Subheading */}
          <HeadingTag
            ck="sections/hero:7"
            tag="h3"
            animated
            variants={fadeInUp}
            style={{
              color: "rgba(255, 255, 255, 0.8)",
              fontSize: "clamp(16px, 2vw, 22px)",
              maxWidth: "600px",
              lineHeight: 1.6,
              margin: "0 auto",
              fontFamily: "Inter, sans-serif",
              fontWeight: 300,
            }}
          >
            {ct(
              "sections/hero:8",
              "Where ideas meet thoughtful design and digital creativity.",
            )}
          </HeadingTag>

          {/* CTA Button - Centered */}
          <motion.div
            variants={fadeInUp}
            style={{
              paddingTop: "clamp(24px, 4vw, 48px)",
              display: "flex",
              justifyContent: "center",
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
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundPosition = "100% 100%";
                const arrowDiv =
                  e.currentTarget.querySelector(".arrow-container");
                if (arrowDiv) {
                  arrowDiv.style.backgroundPosition = "100% 100%";
                }
                const textSpan = e.currentTarget.querySelector(".cta-text");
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
                const textSpan = e.currentTarget.querySelector(".cta-text");
                if (textSpan) {
                  textSpan.style.color = "#000000";
                }
              }}
            >
              <span
                className="cta-text relative z-10 font-semibold transition-colors duration-700 group-hover:text-white"
                style={{
                  fontSize: "clamp(14px, 2.5vw, 18px)",
                  fontWeight: 600,
                  lineHeight: "clamp(18px, 3vw, 22px)",
                  color: "#000000",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                }}
              >
                {ct("sections/hero:9", "Get Started")}
              </span>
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

      {/* Mobile Responsive Styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .hero-section {
            min-height: 100svh;
          }
        }
      `}</style>
      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct("sections/hero:10", "General Inquiry")}
      />
    </section>
  );
}
