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
        fontFamily: `Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
      }}
    >
      {/* Load Boldonse */}

      {/* ==== Top Center Section ==== */}
      <section
        className="logo-hero-top"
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
          ck="logo-design-section/hero:1"
          tag="h1"
          className="logo-hero-title"
          style={{
            textTransform: "uppercase",
            fontWeight: 900,
            letterSpacing: ".4px",
            lineHeight: 1.8,
            fontSize: "50px",
            color: blue,
            marginTop: "0.4rem",
            fontFamily:
              "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            marginBottom: "0.3rem",
          }}>{ct("logo-design-section/hero:2", "Logo Design Service")}</HeadingTag>
        <p
          style={{
            color: "#fff",
            fontSize: "clamp(15px, 1.25vw, 18px)",
            lineHeight: 1.85,
            maxWidth: 760,
            marginTop: "1rem",
          }}
        >{ct(
          "logo-design-section/hero:3",
          "Webnex Designs creates custom illustrations that add a unique visual style to brands, websites, packaging, and digital content. Our illustration work focuses on clear storytelling, creative expression, and designs that match your brand identity."
        )}{" "}
        </p>

        {/* Gradient Button */}
        <div style={{ marginTop: "1.2rem" }}>
          <button
            onClick={openModal}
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
            >{ct("logo-design-section/hero:4", "Book a Call")}</span>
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
        className="logo-hero-lower"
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
        <div>
          <HeadingTag
            ck="logo-design-section/hero:5"
            tag="h2"
            style={{
              fontSize: "clamp(28px, 4.5vw, 64px)",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: ".4px",
              lineHeight: 1.5,
              margin: 0,
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}>
            <span
              style={{
                color: blue,
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >{ct("logo-design-section/hero:6", "Logo Design")}<br />
            </span>{ct("logo-design-section/hero:7", "Services")}</HeadingTag>
          <p
            style={{
              color: "#fff",
              fontSize: "clamp(18px, 1.25vw, 20px)",
              lineHeight: 1.6,
              maxWidth: 760,
              marginTop: "1.5rem",
              fontFamily:
                "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >{ct(
            "logo-design-section/hero:8",
            "Webnex Designs develops logo designs that represent the foundation and personality of a brand. We focus on creating visual identities that reflect your business values, style, and message through thoughtful design choices."
          )}</p>
          <p
            style={{
              color: "#fff",
              fontSize: "clamp(18px, 1.25vw, 20px)",
              lineHeight: 1.6,
              maxWidth: 760,
              marginTop: "1rem",
              fontFamily:
                "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >{ct(
            "logo-design-section/hero:9",
            "Our logo design approach includes understanding your brand direction, exploring creative concepts, and developing a design that feels consistent across different platforms. From digital use to printed materials, each logo is created with attention to balance, clarity, typography, and visual connection."
          )}</p>
          <p
            style={{
              color: "#fff",
              fontSize: "clamp(18px, 1.25vw, 20px)",
              lineHeight: 1.6,
              maxWidth: 760,
              marginTop: "1rem",
              fontFamily:
                "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >{ct(
            "logo-design-section/hero:10",
            "We create logo designs for websites, social media, packaging, business materials, and other brand applications while maintaining a consistent visual language that supports your overall identity."
          )}</p>
        </div>

        {/* RIGHT VISUAL */}
        <div
          className="logo-hero-visual"
          style={{
            position: "relative",
            display: "grid",
            placeItems: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 620,
              height: 620,
              borderRadius: "50%",
              background: "#000",
              filter: "blur(90px)",
              opacity: 0.8,
            }}
          />
          <div
            className="group"
            style={{
              position: "relative",
              width: "min(95%, 640px)",
              aspectRatio: "1/1",
            }}
          >
            <MediaImage
              src={ct(
                "logo-design-section/hero:11",
                "/Website/WebnexDesignsLogoDesignService/Mask.mp4"
              )}
              alt={ct("logo-design-section/hero:12", "Neon animation")}
              fill
              priority
              unoptimized
              className="transition-transform duration-700 ease-out group-hover:scale-105 hover:scale-105"
              style={{ objectFit: "contain" }}
              fetchPriority="high" />
          </div>
        </div>
      </section>
      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct("logo-design-section/hero:13", "Logo Design Strategy Call")}
      />

      {/* Mobile-only overrides (desktop/MacBook unchanged) */}
      <style jsx>{`
        @media (max-width: 1023px) {
          .logo-hero-top {
            padding-left: 24px !important;
            padding-right: 24px !important;
            padding-top: 12rem !important;
            padding-bottom: 1.5rem !important;
          }

          .logo-hero-kicker {
            font-size: clamp(26px, 7.5vw, 40px) !important;
            line-height: 1.2 !important;
          }

          .logo-hero-title {
            font-size: clamp(28px, 8vw, 44px) !important;
            line-height: 1.15 !important;
          }

          .logo-hero-lower {
            grid-template-columns: 1fr !important;
            padding: 3rem 24px 3.5rem !important;
            gap: clamp(20px, 4vw, 40px) !important;
          }

          :global(.logo-hero-visual) {
            order: -1 !important;
          }
        }

        @media (max-width: 768px) {
          .logo-hero-top {
            padding-top: 10rem !important;
            padding-left: 16px !important;
            padding-right: 16px !important;
          }

          .logo-hero-lower {
            padding: 2rem 16px 2.5rem !important;
          }

          :global(.logo-hero-visual) {
            order: -1 !important;
          }
        }

        @media (max-width: 480px) {
          .logo-hero-top {
            padding-top: 9rem !important;
            padding-left: 16px !important;
            padding-right: 16px !important;
          }

          .logo-hero-lower {
            padding: 1.5rem 16px 2rem !important;
          }
        }
      `}</style>
    </main>
  );
}
