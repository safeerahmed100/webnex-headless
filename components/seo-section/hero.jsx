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
      className="seo-hero-main"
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
        className="seo-hero-top-section"
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "18rem",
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
          ck="seo-section/hero:1"
          tag="h1"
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
          }}>{ct("seo-section/hero:2", "SEO Services")}</HeadingTag>
        <p
          style={{
            color: "#fff",
            fontSize: "clamp(15px, 1.25vw, 18px)",
            lineHeight: 1.85,
            maxWidth: 760,
            marginTop: "1rem",
          }}
        >{ct(
          "seo-section/hero:3",
          "SEO services in the USA including keyword research, on-page SEO, technical SEO, local SEO, content optimization, and website analysis for different business requirements."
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
            >{ct("seo-section/hero:4", "Book a Call")}</span>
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
        className="seo-hero-lower-section"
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
            ck="seo-section/hero:5"
            tag="h2"
            style={{
              fontSize: "clamp(28px, 4.5vw, 64px)",
              fontWeight: 900,
              textTransform: "uppercase",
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
            >{ct("seo-section/hero:6", "SEO")}{" "}
            </span>{ct("seo-section/hero:7", "Services")}</HeadingTag>
          <p
            style={{
              color: "#fff",
              fontSize: "clamp(16px, 1.25vw, 18px)",
              lineHeight: 1.85,
              maxWidth: 760,
              marginTop: "1rem",
              fontFamily:
                "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >{ct(
            "seo-section/hero:8",
            "Webnex Designs provides SEO services in the USA for businesses across different industries. SEO includes keyword research, on-page SEO, technical SEO, local SEO, content optimization, and website analysis."
          )}</p>
          <p
            style={{
              color: "#fff",
              fontSize: "clamp(16px, 1.25vw, 18px)",
              lineHeight: 1.85,
              maxWidth: 760,
              marginTop: "1rem",
              fontFamily:
                "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >{ct(
            "seo-section/hero:9",
            "Every SEO project follows a structured process with attention to website performance, content, search visibility, and long-term maintenance. The focus is on building a clear website structure and improving how search engines understand and index your website."
          )}</p>
        </div>

        {/* RIGHT VISUAL */}
        <div
          className="seo-hero-visual"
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
            style={{
              position: "relative",
              width: "min(95%, 840px)",
              aspectRatio: "1/1",
            }}
          >
            <MediaImage
              src={ct("seo-section/hero:10", "/Website/WebnexDesignsSEOServices/10.webp")}
              alt={ct("seo-section/hero:11", "Neon animation")}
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
        packageName={ct("seo-section/hero:12", "SEO Strategy Call")}
      />
      <style jsx>{`
        @media (max-width: 768px) {
          :global(.seo-hero-lower-section) {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            padding: 2rem 1rem 3rem !important;
          }
          :global(.seo-hero-visual) {
            order: -1 !important;
          }
          :global(.seo-hero-top-section) {
            padding-top: 10rem !important;
            padding-bottom: 1.5rem !important;
          }
          :global(.seo-hero-top-section h1),
          :global(.seo-hero-lower-section h1),
          :global(.seo-hero-lower-section h2) {
            font-size: 28px !important;
            line-height: 1.8 !important;
            text-align: center !important;
          }
        }
        @media (max-width: 480px) {
          :global(.seo-hero-top-section h1),
          :global(.seo-hero-lower-section h1),
          :global(.seo-hero-lower-section h2) {
            font-size: 24px !important;
            line-height: 1.8 !important;
          }
        }
      `}</style>
    </main>
  );
}
