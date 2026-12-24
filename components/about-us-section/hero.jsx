"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { BackgroundMedia, MediaImage } from "@/components/shared/media";

export function Hero() {
  const ct = useCt();
  const router = useRouter();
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

        {/* <h1
          className="about-us-hero-title"
          style={{
            textTransform: "uppercase",
            fontWeight: 900,
            letterSpacing: ".4px",
            lineHeight: 1.5,
            fontFamily:
              "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            margin: 0,
            fontSize: "clamp(32px, 5vw, 64px)",
          }}
        >
          WEBNEX DESIGNS
        </h1> */}

        <HeadingTag
          ck="about-us-section/hero:1"
          tag="h2"
          className="about-us-hero-subtitle"
          style={{
            textTransform: "uppercase",
            fontWeight: 900,
            letterSpacing: ".4px",
            lineHeight: 1.8,
            color: blue,
            marginTop: "0.4rem",
            fontFamily:
              "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            marginBottom: "0.3rem",
            fontSize: "clamp(26px, 4vw, 52px)",
          }}>{ct("about-us-section/hero:2", "ABOUT US")}</HeadingTag>

        <p
          style={{
            color: "#fff",
            fontFamily: "Inter, sans-serif",
            fontSize: "clamp(15px, 1.15vw, 17px)",
            lineHeight: "1.75",
            maxWidth: "800px",
            margin: "1.5rem auto 1.5rem auto",
            padding: "0 1.5rem",
          }}
        >{ct(
          "about-us-section/hero:3",
          "Webnex Designs was founded in 2018. Since then, the company has focused on creative design and digital marketing, bringing together branding, websites, marketing, and digital solutions under one name."
        )}</p>

        {/* Gradient Button */}
        <div style={{ marginTop: "1.2rem" }}>
          <button
            onClick={() => router.push("/contact-us/")}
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
            >{ct("about-us-section/hero:4", "Schedule a Consultation")}</span>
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
        className="about-us-content-section"
        style={{
          maxWidth: 1240,
          marginInline: "auto",
          alignItems: "center",
          padding: "clamp(80px, 6vw, 112px) 2rem",
        }}
      >
        {/* LEFT TEXT BLOCK */}
        <div>
          <HeadingTag
            ck="about-us-section/hero:5"
            tag="h2"
            className="about-us-section-title"
            style={{
              fontWeight: 900,
              textTransform: "uppercase",
              // letterSpacing: ".4px",
              // lineHeight: 1.5,
              fontSize: "clamp(28px, 4vw, 48px)",
              margin: 0,
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}>
            <span
              style={{
                color: " #fff",
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >{ct("about-us-section/hero:6", "About")}{" "}
            </span>
            <span
              style={{
                color: blue,
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >{ct("about-us-section/hero:7", "Webnex Designs")}</span>
          </HeadingTag>
          {/* <p
            style={{
              color: "#fff",
              fontSize: "24px",
              lineHeight: 1.85,
              maxWidth: 760,
              marginTop: "1rem",
              fontWeight: 700,
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            Write Sales With Copywriting Specialists
          </p> */}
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
            "about-us-section/hero:8",
            "Webnex Designs is a creative and digital marketing company in the USA. The brand brings together creativity, design, and digital services under one name, with a simple and thoughtful approach to every project."
          )}</p>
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
            "about-us-section/hero:9",
            "Since the beginning, Webnex Designs has been built on clear ideas, consistency, and attention to detail. Every project reflects the same approach, with a focus on design, creativity, and quality that remains part of the brand today."
          )}</p>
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
            "about-us-section/hero:10",
            "Over the years, the company has continued to refine its creative process, making every stage of a project clear, organized, and easy to manage. This approach keeps every project consistent while allowing each brand to have its own unique identity."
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
              src={ct("about-us-section/hero:11", "/Website/WebnexDesignsAboutUs/24e1b5.mp4")}
              alt={ct("about-us-section/hero:12", "Neon animation")}
              fill
              priority
              style={{ objectFit: "contain" }}
              fetchPriority="high" />
          </div>
        </div>
      </section>
      <style jsx>{`
        @media (max-width: 768px) {
          main section:last-of-type {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            padding: 2rem 1rem 3rem !important;
          }
          main section:last-of-type > div:last-child {
            order: -1 !important;
          }
          main section:first-of-type {
            padding-top: 10rem !important;
            padding-bottom: 1.5rem !important;
          }
        }
      `}</style>
    </main>
  );
}
