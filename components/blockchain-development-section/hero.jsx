"use client";
import React, { useState } from "react";
import { InquiryModal } from "@/components/shared/inquiry-modal";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { BackgroundMedia, MediaImage } from "@/components/shared/media";

const heroMobileStyles = `
  @media (max-width: 768px) {
    .hero-lower-content { grid-template-columns: 1fr !important; gap: 32px !important; padding: 2rem 1rem 3rem !important; }
    .hero-text-block h1, .hero-text-block h2 { font-size: 28px !important; line-height: 1.8 !important; text-align: center !important; }
    .hero-top-section h1 { font-size: 28px !important; line-height: 1.8 !important; text-align: center !important; }
    .hero-text-block p { font-size: 14px !important; line-height: 1.6 !important; text-align: center !important; }
    .hero-visual-block { order: -1 !important; }
    .hero-top-section { padding-top: 10rem !important; padding-bottom: 1.5rem !important; }
  }
  @media (max-width: 480px) {
    .hero-text-block h1, .hero-text-block h2 { font-size: 24px !important; line-height: 1.8 !important; }
    .hero-top-section h1 { font-size: 24px !important; line-height: 1.8 !important; }
  }
`;

export function Hero() {
  const ct = useCt();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const blue = "#2D7CFF";

  return (
    <>
      <style>{heroMobileStyles}</style>
      <main style={{ backgroundColor: "#000", overflowX: "hidden" }}>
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
                filter: "blur(55px) saturate(140%)",
                opacity: 0.75,
                transform: "translateY(-5%)",
                mixBlendMode: "screen"
              }}><BackgroundMedia
                src="/Website/DigitalMarketingServices/d8e6eb6b345ada088e2448947c483ab41-glow.mp4"
                fit="contain"
                position="center" /></div>
          </div>

          <HeadingTag
            ck="blockchain-development-section/hero:1"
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
            }}>{ct("blockchain-development-section/hero:2", "Blockchain Development Services")}</HeadingTag>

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
            "blockchain-development-section/hero:3",
            "Blockchain development services in the USA focused on building secure, transparent, and scalable blockchain solutions that support different business and project requirements."
          )}</p>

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
                whiteSpace: "nowrap",
                background:
                  "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3444DA 50%, #3444DA 100%)",
                backgroundSize: "300% 300%",
                backgroundPosition: "0% 0%",
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
              }}
              onClick={() => setIsModalOpen(true)}
            >
              <span
                className="view-all-text relative z-10 transition-colors duration-700 group-hover:text-white"
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  lineHeight: "22px",
                  color: "#000000",
                }}
              >{ct("blockchain-development-section/hero:4", "Get Started")}</span>
              <div
                className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180"
                style={{
                  width: "54px",
                  height: "54px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background:
                    "linear-gradient(135deg, #3444DA 0%, #3444DA 50%, #FFFFFF 50%, #FFFFFF 100%)",
                  backgroundSize: "300% 300%",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="54"
                  height="54"
                  viewBox="0 0 54 54"
                  fill="none"
                >
                  <circle cx="27" cy="27" r="27" fill="transparent" />
                  <path
                    d="M20 27h14m-6-6l6 6-6 6"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
          </div>
        </section>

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
          <div className="hero-text-block">
            <HeadingTag
              ck="blockchain-development-section/hero:5"
              tag="h2"
              style={{
                fontSize: "44px",
                fontWeight: 900,
                textTransform: "uppercase",
                lineHeight: 1.4,
                margin: 0,
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
              }}>
              <span style={{ color: blue }}>{ct("blockchain-development-section/hero:6", "Blockchain Development Services")}{" "}
              </span>{ct("blockchain-development-section/hero:7", "in the USA")}</HeadingTag>
            <p
              style={{
                color: "#fff",
                fontSize: "clamp(18px, 1.25vw, 17px)",
                maxWidth: 760,
                marginTop: "1.5rem",
                fontFamily: "system-ui, sans-serif",
              }}
            >{ct(
              "blockchain-development-section/hero:8",
              "Webnex Designs provides blockchain development services in the USA with a focus on security, transparency, and reliable digital solutions. Every blockchain project is planned around the business's purpose while maintaining a structured development process from start to finish."
            )}{" "}
            </p>

            <p
              style={{
                color: "#fff",
                fontSize: "clamp(18px, 1.25vw, 17px)",
                maxWidth: 760,
                marginTop: "1.2rem",
                fontFamily: "system-ui, sans-serif",
              }}
            >{ct(
              "blockchain-development-section/hero:9",
              "Blockchain development at Webnex Designs brings together blockchain architecture, smart contracts, decentralized applications, digital assets, and secure transaction systems in one place. From private blockchain networks to public blockchain solutions, every project is developed with attention to functionality, performance, and long-term usability."
            )}</p>
            <p
              style={{
                color: "#fff",
                fontSize: "clamp(18px, 1.25vw, 17px)",
                maxWidth: 760,
                marginTop: "1.2rem",
                fontFamily: "system-ui, sans-serif",
              }}
            >{ct(
              "blockchain-development-section/hero:10",
              "Each project follows a clear workflow with careful planning, organized development, testing, and implementation to ensure every stage supports the overall project goals."
            )}</p>
          </div>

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
                  "blockchain-development-section/hero:11",
                  "/Website/Blockchain Development/blockchain-development-company.webp"
                )}
                alt={ct(
                  "blockchain-development-section/hero:12",
                  "Blockchain Development Services"
                )}
                fill
                priority
                style={{ objectFit: "contain" }}
                fetchPriority="high" />
            </div>
          </div>
        </section>

        <InquiryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          packageName={ct("blockchain-development-section/hero:13", "Blockchain Strategy Call")}
        />
      </main>
    </>
  );
}
