"use client";
import React, { useState } from "react";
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
    .hero-visual-block { order: -1 !important; }
    .hero-top-section { padding-top: 10rem !important; padding-bottom: 1.5rem !important; }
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
        {/* Hero Top Section */}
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
            ck="cloud-computing-section/hero:1"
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
            }}>{ct("cloud-computing-section/hero:2", "Cloud Computing Services")}</HeadingTag>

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
            "cloud-computing-section/hero:3",
            "Cloud computing services in the USA focus on building secure, reliable, and scalable cloud environments using AWS and Google Cloud to support diverse business and project requirements."
          )}{" "}
          </p>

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
              >{ct("cloud-computing-section/hero:4", "Get Started")}</span>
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

        {/* Lower Content */}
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
              ck="cloud-computing-section/hero:5"
              tag="h2"
              style={{
                fontSize: "44px",
                fontWeight: 900,
                textTransform: "uppercase",
                lineHeight: 1.4,
                margin: 0,
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              <span style={{ color: blue }}>{ct("cloud-computing-section/hero:6", "Cloud Computing Services ")}</span>{ct("cloud-computing-section/hero:7", "in the USA")}</HeadingTag>
            <p
              style={{
                color: "#fff",
                fontSize: "clamp(18px, 1.25vw, 17px)",
                maxWidth: 760,
                marginTop: "1.5rem",
                fontFamily: "system-ui, -apple-system, sans-serif",
              }}
            >{ct(
              "cloud-computing-section/hero:8",
              "Webnex Designs provides cloud computing services in the USA with a focus on secure infrastructure, reliable performance, and organized cloud environments. Every cloud solution is planned to match the needs, workflows, and long-term direction of each project."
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
              "cloud-computing-section/hero:9",
              "Cloud computing at Webnex Designs brings together cloud architecture, deployment, migration, storage, security, and management into a unified platform. From AWS and Google Cloud solutions to custom cloud environments, every project is built with stability, flexibility, and performance in mind."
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
              "cloud-computing-section/hero:10",
              "Each project follows a clear process with careful planning, structured implementation, and attention to every stage, from cloud planning to deployment and ongoing management."
            )}{" "}
            </p>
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
                  "cloud-computing-section/hero:11",
                  "/Website/Cloud Computing/banner-6822e28a07c98.webp"
                )}
                alt={ct("cloud-computing-section/hero:12", "Cloud Computing Services")}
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
          packageName={ct("cloud-computing-section/hero:13", "Cloud Computing Strategy Call")}
        />
      </main>
    </>
  );
}
