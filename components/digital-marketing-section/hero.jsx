"use client";
import React, { useState } from "react";
import { InquiryModal } from "@/components/shared/inquiry-modal";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { BackgroundMedia, MediaImage } from "@/components/shared/media";

export function Hero() {
  const ct = useCt();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const blue = "#3A82F7";

  return (
    <main
      style={{
        minHeight: "100svh",
        background:
          "radial-gradient(1000px 600px at 50% -10%, #16162f 0%, #0b0b1a 35%, #000 75%)",
        color: "#fff",
        overflow: "hidden",
        fontFamily:
          "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
      }}
    >
      {/* Load Boldonse */}

      {/* ==== Top Center Section ==== */}
      <section
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "18rem", // ensures text never cuts off
          paddingBottom: "2.5rem",
          textAlign: "center",
        }}
      >
        {/* Blurred animated background */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "min(1200px, 100vw)",
              height: "min(1200px, 150vw)",

              // reduced blur for visibility
              filter: "blur(55px) saturate(140%)",

              // slightly increased for clearer visibility
              opacity: 0.75,

              transform: "translateY(-5%)",
              mixBlendMode: "screen"
            }}><BackgroundMedia
              src="/Website/DigitalMarketingServices/d8e6eb6b345ada088e2448947c483ab41-glow.mp4"
              fit="contain"
              position="center" /></div>
        </div>

        <HeadingTag
          ck="digital-marketing-section/hero:1"
          tag="h2"
          style={{
            textTransform: "uppercase",
            fontWeight: 900,
            letterSpacing: ".4px",
            lineHeight: 1.8,
            fontSize: "50px",
            color: blue,
            marginTop: "0.4rem",
            marginBottom: "0.3rem",
          }}>{ct("digital-marketing-section/hero:2", "Digital Marketing Services")}</HeadingTag>
        {/* Upper section description */}
        <p
          style={{
            color: "#fff",
            fontSize: "clamp(15px, 1.25vw, 18px)",
            lineHeight: 1.8,
            maxWidth: 800,
            marginTop: "1.5rem",
            paddingInline: "1rem",
            textAlign: "center",
          }}
        >{ct(
          "digital-marketing-section/hero:3",
          "Digital marketing services in the USA including SEO, social media, content marketing, PPC, and digital campaigns planned to support different business requirements and marketing objectives."
        )}</p>
        {/* Gradient Button */}
        <div style={{ marginTop: "1.2rem" }}>
          <button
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
            onClick={openModal}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundPosition = "100% 100%";
              const arrowDiv =
                e.currentTarget.querySelector(".arrow-container");
              if (arrowDiv) arrowDiv.style.backgroundPosition = "100% 100%";
              const textSpan = e.currentTarget.querySelector(".view-all-text");
              if (textSpan) textSpan.style.color = "#FFFFFF";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundPosition = "0% 0%";
              const arrowDiv =
                e.currentTarget.querySelector(".arrow-container");
              if (arrowDiv) arrowDiv.style.backgroundPosition = "0% 0%";
              const textSpan = e.currentTarget.querySelector(".view-all-text");
              if (textSpan) textSpan.style.color = "#000000";
            }}
          >
            <span
              className="view-all-text relative z-10 transition-colors duration-700 group-hover:text-white"
              style={{
                fontSize: "18px",
                fontWeight: 700,
                lineHeight: "22px",
                color: "#000000",
              }}
            >{ct("digital-marketing-section/hero:4", "Start Your Project")}</span>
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
                  style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }}
                />
              </svg>
            </div>
          </button>
        </div>
      </section>

      {/* ==== Lower Content ==== */}
      <section
        style={{
          maxWidth: 1240,
          marginInline: "auto",
          padding: "4rem 0rem 5rem",
          display: "grid",
          gridTemplateColumns: "1.05fr .95fr",
          gap: "clamp(20px, 4vw, 64px)",
          alignItems: "center",
        }}
      >
        {/* LEFT TEXT BLOCK */}
        <div>
          <HeadingTag
            ck="digital-marketing-section/hero:5"
            tag="h2"
            style={{
              fontSize: "clamp(28px, 4.5vw, 44px)",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: ".4px",
              lineHeight: 1.2,
              margin: 0,
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}>{ct("digital-marketing-section/hero:6", "Digital Marketing Services")}</HeadingTag>

          <p
            style={{
              color: "#fff",
              fontSize: "clamp(15px, 1.25vw, 18px)",
              lineHeight: 1.85,
              maxWidth: 760,
              marginTop: "1rem",
            }}
          >{ct(
            "digital-marketing-section/hero:7",
            "Webnex Designs provides digital marketing services in the USA for businesses across different industries. Digital marketing includes SEO, social media marketing, content marketing, paid advertising, email marketing, and digital campaign management."
          )}</p>

          <p
            style={{
              color: "#fff",
              fontSize: "clamp(15px, 1.25vw, 18px)",
              lineHeight: 1.85,
              maxWidth: 760,
              marginTop: "1rem",
            }}
          >{ct(
            "digital-marketing-section/hero:8",
            "Every project follows a planned approach with attention to content, design, audience, and marketing objectives. The focus is on creating clear, consistent, and organized digital marketing solutions that match the requirements of each business."
          )}</p>
        </div>

        {/* RIGHT VISUAL */}
        <div
          style={{
            position: "relative",
            display: "grid",
            placeItems: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 780,
              height: 780,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(52,68,218,.5) 0%, rgba(52,68,218,0) 70%)",
              filter: "blur(90px)",
              opacity: 0.8,
            }}
          />
          <div
            style={{
              position: "relative",
              width: "min(100%, 780px)",
              aspectRatio: "1/1",
              transform: "scale(1.15)",
              transition: "transform 0.4s ease-out",
            }}
          >
            <MediaImage
              src={ct(
                "digital-marketing-section/hero:9",
                "/Images/df9cd2f0bd768bcf38b928de679dafb514ecd48a-sm.mp4"
              )}
              alt={ct("digital-marketing-section/hero:10", "Neon animation")}
              fill
              priority
              unoptimized
              style={{ objectFit: "contain" }}
              fetchPriority="high" />
          </div>
        </div>
      </section>
      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct("digital-marketing-section/hero:11", "Digital Marketing Strategy Call")}
      />
      <style jsx>{`
        /* ===========================================
           HERO - MOBILE RESPONSIVE STYLES
           Desktop/Laptop layout is FULLY PRESERVED
           Only mobile screens (max-width: 767px) affected
           =========================================== */
        @media (max-width: 767px) {
          main {
            min-height: auto !important;
          }

          /* Top center section */
          section:first-of-type {
            padding-top: 10rem !important;
            padding-bottom: 1.5rem !important;
            padding-left: 24px !important;
            padding-right: 24px !important;
          }

          /* Main title and subtitle */
          section:first-of-type h2 {
            font-size: 28px !important;
            line-height: 1.3 !important;
          }

          section:first-of-type h1 {
            font-size: 28px !important;
            line-height: 1.3 !important;
          }

          /* Button adjustments */
          section:first-of-type button {
            height: 48px !important;
            padding: 0 16px !important;
          }

          section:first-of-type button span {
            font-size: 14px !important;
          }

          section:first-of-type :global(.arrow-container) {
            width: 42px !important;
            height: 42px !important;
          }

          /* Lower content section */
          section:last-of-type {
            grid-template-columns: 1fr !important;
            padding: 2rem 24px !important;
            gap: 32px !important;
          }

          section:last-of-type h1,
          section:last-of-type h3 {
            font-size: 28px !important;
            line-height: 1.3 !important;
            text-align: center !important;
          }

          section:last-of-type p {
            font-size: 14px !important;
            line-height: 1.6 !important;
            text-align: center !important;
            max-width: 100% !important;
          }

          /* Image container */
          section:last-of-type > div:last-child {
            order: -1 !important;
          }

          section:last-of-type > div:last-child > div:last-child {
            width: 100% !important;
            max-width: 300px !important;
            margin: 0 auto !important;
          }
        }

        @media (max-width: 480px) {
          section:first-of-type h2,
          section:first-of-type h1 {
            font-size: 24px !important;
          }

          section:last-of-type h1,
          section:last-of-type h3 {
            font-size: 24px !important;
          }

          section:last-of-type > div:last-child > div:last-child {
            max-width: 250px !important;
          }
        }
      `}</style>
    </main>
  );
}
