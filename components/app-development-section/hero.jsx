"use client";
import React from "react";
import { useState } from "react";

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
          ck="app-development-section/hero:1"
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
          }}>{ct("app-development-section/hero:2", "App Development Services")}</HeadingTag>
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
          "app-development-section/hero:3",
          "Mobile app development services in the USA for iOS, Android, and custom applications with reliable functionality, responsive performance, and features designed for different business requirements."
        )}{" "}
        </p>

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
            >{ct("app-development-section/hero:4", "Book a Call")}</span>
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
            ck="app-development-section/hero:5"
            tag="h2"
            style={{
              fontSize: "20px",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: ".4px",
              color: "#fff",
              margin: "0 0 0.5rem 0",
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}>{ct("app-development-section/hero:6", "Mobile App Development ")}<span style={{ color: blue }}>{ct("app-development-section/hero:7", "Services")}</span>
          </HeadingTag>
          {/* <h3
            style={{
              fontSize: "50px",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: ".4px",
              lineHeight: 1.2,
              margin: 0,
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            <span style={{ color: blue }}>App Development</span> Services
          </h3> */}
          <p
            style={{
              color: "#fff",
              fontSize: "clamp(18px, 1.25vw, 17px)",
              lineHeight: 1.85,
              maxWidth: 760,
              marginTop: "1rem",
              fontFamily:
                "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >{ct(
            "app-development-section/hero:8",
            "Webnex Designs provides mobile app development services in the USA for businesses, startups, and custom digital products. Mobile app development is focused on creating applications with reliable functionality, organized architecture, and features that match the purpose of each project. Every application is developed with attention to performance, usability, scalability, and compatibility across iOS, Android, and cross-platform environments. The process combines clean development practices with a structured approach to deliver applications that are stable, easy to maintain, and built for long-term use."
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
              src={ct(
                "app-development-section/hero:9",
                "/Website/WebnexDesignsAppDevelopment/mobile-app.webp"
              )}
              alt={ct("app-development-section/hero:10", "Neon animation")}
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
        packageName={ct("app-development-section/hero:11", "App Development Strategy Call")}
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
          section:first-of-type h2,
          section:first-of-type h1 {
            font-size: 28px !important;
            line-height: 1.8 !important;
          }

          /* Button adjustments */
          section:first-of-type button {
            height: 48px !important;
            padding: 0 16px !important;
          }

          section:first-of-type button span {
            font-size: 14px !important;
          }

          section:first-of-type .arrow-container {
            width: 42px !important;
            height: 42px !important;
          }

          section:first-of-type .arrow-container svg {
            width: 42px !important;
            height: 42px !important;
          }

          /* Lower content section */
          section:last-of-type {
            grid-template-columns: 1fr !important;
            padding: 2rem 24px !important;
            gap: 32px !important;
          }

          section:last-of-type h3,
          section:last-of-type h2 {
            font-size: 28px !important;
            line-height: 1.8 !important;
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
          }
        }

        @media (max-width: 480px) {
          section:first-of-type h2,
          section:first-of-type h1 {
            font-size: 24px !important;
            line-height: 1.8 !important;
          }

          section:last-of-type h3,
          section:last-of-type h2 {
            font-size: 24px !important;
            line-height: 1.8 !important;
          }

          section:last-of-type > div:last-child > div:last-child {
            max-width: 250px !important;
          }
        }
      `}</style>
    </main>
  );
}
