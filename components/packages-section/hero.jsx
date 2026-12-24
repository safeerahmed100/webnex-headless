"use client";
import React from "react";
import { HeadingTag, useCt } from "@/components/content/content-provider";



import { BackgroundMedia } from "@/components/shared/media";



export function Hero() {
  const ct = useCt();
  const blue = "#3A82F7";

  return (
    <main
      className="packages-hero"
      style={{
        minHeight: "70svh",
        background:
          "radial-gradient(1000px 600px at 50% -10%, #16162f 0%, #0b0b1a 35%, #000 75%)",
        color: "#fff",
        overflow: "hidden",
        fontFamily: `Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
      }}
    >
      {/* ==== Top Center Section ==== */}
      <section
        className="packages-hero-section"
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
          ck="packages-section/hero:1"
          tag="h1"
          className="packages-hero-title"
          style={{
            textTransform: "uppercase",
            fontWeight: 900,
            letterSpacing: ".4px",
            lineHeight: 1.5,
            fontSize: "50px",
            fontFamily:
              "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            margin: 0,
          }}>{ct("packages-section/hero:2", "Our Packages")}</HeadingTag>

        <p
          className="packages-hero-description"
          style={{
            fontSize: "18px",
            fontWeight: 400,
            lineHeight: 1.6,
            color: "rgba(255, 255, 255, 0.7)",
            marginTop: "1rem",
            maxWidth: "600px",
            fontFamily: "Inter, sans-serif",
          }}
        >{ct(
          "packages-section/hero:3",
          "Choose the package that best fits your business goals and budget. We offer flexible motion graphics solutions for startups, small businesses, and growing brands, with options designed to match your project requirements."
        )}</p>
      </section>
    </main>
  );
}

