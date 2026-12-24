"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { useContentList } from "@/components/content/content-provider";

const services__d = [
  "Logo Design",
  "Website Development",
  "App Design & Development",
  "Search Engine Optimization",
  "Social Media Management",
  "E-Commerce Solutions",
  "Motion Graphics",
  "UI/UX Design",
  "Brand Identity",
  "Digital Marketing",
];

export function ServicesRibbon() {
  const services = useContentList("sections/services-ribbon:1", services__d);
  const containerRef = useRef(null);

  // Track the scroll position relative to this container entering & leaving the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Map scroll progress to horizontal translation.
  // We've slowed down the translate rate from -33.333% to -12% to make scroll movement gentler.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  const tripledServices = [...services, ...services, ...services];

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        background: "rgba(0, 0, 0, 0.4)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(58, 130, 247, 0.15)",
        borderBottom: "1px solid rgba(58, 130, 247, 0.15)",
        padding: "clamp(16px, 2.5vw, 28px) 0",
        overflow: "hidden",
        position: "relative",
        zIndex: 20,
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Left Fade Overlay */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "clamp(40px, 10vw, 150px)",
          background: "linear-gradient(to right, #000000 0%, transparent 100%)",
          zIndex: 5,
          pointerEvents: "none",
        }}
      />

      {/* Right Fade Overlay */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "clamp(40px, 10vw, 150px)",
          background: "linear-gradient(to left, #000000 0%, transparent 100%)",
          zIndex: 5,
          pointerEvents: "none",
        }}
      />

      {/* Scroll-Driven Scrolling Track */}
      <motion.div
        style={{
          display: "flex",
          alignItems: "center",
          width: "max-content",
          x: x, // bind dynamic horizontal translation to vertical scroll progress
          willChange: "transform",
        }}
      >
        {tripledServices.map((service, index) => {
          // Alternate text colors between primary brand blue (#3A82F7) and white (#FFFFFF)
          const isBlue = index % 2 === 0;
          const textColor = isBlue ? "#3A82F7" : "#FFFFFF";
          const textShadow = isBlue 
            ? "0 0 15px rgba(58, 130, 247, 0.25)" 
            : "0 0 15px rgba(255, 255, 255, 0.15)";

          return (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "0 clamp(20px, 4vw, 50px)",
              }}
            >
              <span
                style={{
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  fontSize: "clamp(22px, 3.8vw, 48px)",
                  fontWeight: 500,
                  color: textColor,
                  textShadow: textShadow,
                  whiteSpace: "nowrap",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                }}
              >
                {service}
              </span>
              
              {/* Glow Bullet Separator */}
              <div
                style={{
                  width: "clamp(8px, 1.2vw, 12px)",
                  height: "clamp(8px, 1.2vw, 12px)",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #3A82F7 0%, #FFFFFF 100%)",
                  marginLeft: "clamp(20px, 4vw, 50px)",
                  boxShadow: "0 0 10px rgba(58, 130, 247, 0.6)",
                }}
              />
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
