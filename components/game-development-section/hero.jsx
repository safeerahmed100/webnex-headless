"use client";
import React from "react";
import { useState } from "react";
import { InquiryModal } from "@/components/shared/inquiry-modal";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { BackgroundMedia, MediaImage } from "@/components/shared/media";

const heroMobileStyles = `
  @media (max-width: 768px) {
    .hero-lower-content {
      grid-template-columns: 1fr !important;
      gap: 32px !important;
      padding: 2rem 1rem 3rem !important;
    }
    
    .hero-text-block h1, .hero-text-block h2 {
      font-size: 28px !important;
      line-height: 1.3 !important;
      text-align: center !important;
    }
    
    .hero-text-block p {
      font-size: 14px !important;
      line-height: 1.6 !important;
      text-align: center !important;
      max-width: 100% !important;
    }
    
    .hero-visual-block {
      order: -1 !important;
    }
    
    .hero-visual-block > div:last-child {
      width: 100% !important;
      max-width: 320px !important;
    }
    
    .hero-top-section {
      padding-top: 10rem !important;
      padding-bottom: 1.5rem !important;
    }
    
    .hero-top-section h1 {
      font-size: 28px !important;
      line-height: 1.3 !important;
    }
    
    .hero-top-section h2 {
      font-size: 24px !important;
      line-height: 1.2 !important;
    }
    
    .hero-top-section button {
      height: 48px !important;
      padding: 0 16px !important;
    }
    
    .hero-top-section button span {
      font-size: 14px !important;
    }
    
    .hero-top-section .arrow-container {
      width: 42px !important;
      height: 42px !important;
    }
    
    .hero-top-section .arrow-container svg {
      width: 42px !important;
      height: 42px !important;
    }
    
    .hero-bg-container {
      height: 100vh !important;
      min-height: 500px !important;
    }
    
    .hero-bg-glow {
      width: 100vw !important;
      height: 100vh !important;
      opacity: 0.95 !important;
      transform: translateY(0%) scale(1.5) !important;
      filter: blur(35px) saturate(200%) !important;
    }
  }
  
  @media (max-width: 480px) {
    .hero-text-block h1, .hero-text-block h2 {
      font-size: 24px !important;
    }
    
    .hero-top-section h1 {
      font-size: 24px !important;
    }
  }
`;

export function Hero() {
  const ct = useCt();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const blue = "#2D7CFF";

  return (
    <>
      <style>{heroMobileStyles}</style>
      <main style={{ backgroundColor: "#000", overflowX: "hidden" }}>
        {/* ==== Hero Top Section ==== */}
        <section
          className="hero-top-section"
          style={{
            position: "relative",
            minHeight: "75vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: "12rem",
            paddingBottom: "2rem",
          }}
        >
          {/* Background Image Container */}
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
            ck="game-development-section/hero:1"
            tag="h1"
            style={{
              textTransform: "uppercase",
              fontWeight: 900,
              letterSpacing: ".4px",
              lineHeight: 1.8,
              fontSize: "clamp(32px, 5vw, 60px)",
              color: blue,
              marginTop: "0.4rem",
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              marginBottom: "0.3rem",
              position: "relative",
              zIndex: 2,
            }}>{ct("game-development-section/hero:2", "Game Development Services")}</HeadingTag>

          <p
            style={{
              color: "#fff",
              fontSize: "clamp(15px, 1.2vw, 17px)",
              lineHeight: 1.6,
              maxWidth: "760px",
              marginTop: "1rem",
              fontFamily: "system-ui, -apple-system, sans-serif",
              opacity: 0.9,
              textAlign: "center",
              paddingInline: "1.5rem",
              position: "relative",
              zIndex: 2,
            }}
          >{ct(
            "game-development-section/hero:3",
            "Game development services in the USA focus on creating engaging games that align with each project's goals through thoughtful gameplay, responsive performance, and creative visuals."
          )}</p>

          {/* Gradient Button */}
          <div style={{ marginTop: "1.2rem", position: "relative", zIndex: 2 }}>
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
              >{ct("game-development-section/hero:4", "Get Started")}</span>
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
                >
                  <circle cx="27" cy="27" r="27" fill="transparent" />
                  <path
                    d="M20 27h14m-6-6l6 6-6 6"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-colors duration-800 group-hover:stroke-[#3444DA]"
                  />
                </svg>
              </div>
            </button>
          </div>
        </section>

        {/* ==== Lower Content ==== */}
        <section
          className="hero-lower-content"
          style={{
            maxWidth: 1240,
            marginInline: "auto",
            padding: "4rem 2rem 5rem",
            display: "grid",
            gridTemplateColumns: "1.05fr .95fr",
            gap: "clamp(20px, 4vw, 64px)",
            alignItems: "center",
          }}
        >
          {/* LEFT TEXT BLOCK */}
          <div className="hero-text-block">
            <HeadingTag
              ck="game-development-section/hero:5"
              tag="h2"
              className="title-heading"
              style={{
                fontSize: "44px",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "0",
                lineHeight: 1.4,
                margin: 0,
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              <span style={{ color: blue }}>{ct("game-development-section/hero:6", "Game Development Services ")}</span>{ct("game-development-section/hero:7", "in the USA")}</HeadingTag>
            <p
              style={{
                color: "#fff",
                fontSize: "clamp(18px, 1.25vw, 17px)",
                maxWidth: 760,
                marginTop: "1.5rem",
                fontFamily: "system-ui, -apple-system, sans-serif",
              }}
            >{ct(
              "game-development-section/hero:8",
              "Webnex Designs provides game development services in the USA, focusing on engaging gameplay, creative design, and interactive digital experiences that support each project's vision, style, and purpose."
            )}</p>
            <p
              style={{
                color: "#fff",
                fontSize: "clamp(18px, 1.25vw, 17px)",
                maxWidth: 760,
                marginTop: "1.2rem",
                fontFamily: "system-ui, -apple-system, sans-serif",
              }}
            >{ct(
              "game-development-section/hero:9",
              "Game development at Webnex Designs brings together game design, development, visual assets, and user experience in one place. From mobile games and PC games to custom game projects, every experience is created with smooth gameplay, responsive performance, and an organized development process."
            )}{" "}
            </p>
            <p
              style={{
                color: "#fff",
                fontSize: "clamp(18px, 1.25vw, 17px)",
                maxWidth: 760,
                marginTop: "1.2rem",
                fontFamily: "system-ui, -apple-system, sans-serif",
              }}
            >{ct(
              "game-development-section/hero:10",
              "Each project follows a clear workflow with careful planning, consistent design, and attention to every stage of development, from the initial concept to the final game."
            )}{" "}
            </p>
          </div>

          {/* RIGHT VISUAL */}
          <div
            className="hero-visual-block"
            style={{
              position: "relative",
              display: "grid",
              placeItems: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "min(95%, 840px)",
                aspectRatio: "1/1",
              }}
            >
              <MediaImage
                src={ct(
                  "game-development-section/hero:11",
                  "/Website/Game Development/game-development-.webp"
                )}
                alt={ct("game-development-section/hero:12", "Game Development")}
                fill
                priority
                style={{ objectFit: "contain" }}
                fetchPriority="high" />
            </div>
          </div>
        </section>

        <InquiryModal
          isOpen={isModalOpen}
          onClose={closeModal}
          packageName={ct("game-development-section/hero:13", "Game Development Strategy Call")}
        />
      </main>
    </>
  );
}
