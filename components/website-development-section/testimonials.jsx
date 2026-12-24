"use client";
import { useState, useRef, useEffect } from "react";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

const testimonialData__d = [
  {
    id: 1,
    text: "Working with Webnex Designs was a great experience. Their team understood our goals, improved our online presence, and kept us informed throughout the project. We have seen more website traffic and better customer engagement.",
    author: "Emily R.",
    role: "Verified Client",
  },
  {
    id: 2,
    text: "We needed a new website and a stronger marketing strategy, and Webnex Designs delivered exactly what we were looking for. The team was professional, responsive, and easy to work with from start to finish.",
    author: "Michael T.",
    role: "Verified Client",
  },
  {
    id: 3,
    text: "Our social media and SEO results have improved since partnering with Webnex Designs. They took the time to understand our business and created a strategy that helped us reach more potential customers.",
    author: "Jessica L.",
    role: "Verified Client",
  },
  {
    id: 4,
    text: "Webnex Designs helped us refresh our brand and build a modern website that reflects our business perfectly. Their attention to detail and commitment to quality made the entire process smooth and stress free.",
    author: "David P.",
    role: "Verified Client",
  },
  {
    id: 5,
    text: "We were looking for a reliable digital marketing company, and Webnex Designs exceeded our expectations. Their creative ideas and consistent support have helped our business continue to grow online.",
    author: "Sarah M.",
    role: "Verified Client",
  },
];

export function Testimonials() {
  const ct = useCt();
  const testimonialData = useContentList("website-development-section/testimonials:1", testimonialData__d);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setOffset((prev) => {
        if (containerRef.current) {
          const halfWidth = containerRef.current.scrollWidth / 2;
          if (halfWidth > 0) {
            return (prev + 1) % halfWidth;
          }
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section
      id="home-testimonials"
      style={{
        background:
          "linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #16213e 100%)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "60px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated Background Blob */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.12,
          zIndex: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(58, 130, 247, 0.4) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />

      {/* Content Header */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          width: "100%",
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p
            style={{
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
              fontSize: "clamp(14px, 1.5vw, 20px)",
              fontWeight: 400,
              color: "#FFFFFF",
              marginBottom: "10px",
              letterSpacing: "-0.5px",
              lineHeight: 1.3,
            }}
          >{ct("website-development-section/testimonials:2", "What Our Clients Say")}</p>
          <HeadingTag
            ck="website-development-section/testimonials:3"
            tag="h2"
            style={{
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
              fontSize: "clamp(26px, 4vw, 52px)",
              fontWeight: 400,
              color: "#3A82F7",
              margin: 0,
              letterSpacing: "-0.5px",
              lineHeight: 1.2,
            }}>{ct(
            "website-development-section/testimonials:4",
            "Trusted by Businesses Across the USA"
          )}</HeadingTag>
        </div>
      </div>

      {/* Testimonials Carousel (Full Width) */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          zIndex: 10,
        }}
      >
        {/* Left Fade */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "120px",
            background:
              "linear-gradient(to right, rgba(0,0,0,0.9), transparent)",
            zIndex: 20,
            pointerEvents: "none",
          }}
        />
        {/* Right Fade */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "120px",
            background:
              "linear-gradient(to left, rgba(0,0,0,0.9), transparent)",
            zIndex: 20,
            pointerEvents: "none",
          }}
        />

        {/* Scrolling Track */}
        <div
          ref={containerRef}
          style={{
            display: "flex",
            gap: "24px",
            transform: "translateX(-" + offset + "px)",
            paddingBottom: "8px",
            paddingLeft: "24px",
            paddingRight: "24px",
          }}
        >
          {[...testimonialData, ...testimonialData].map(
            (testimonial, index) => (
              <div
                key={testimonial.id + "-" + index}
                style={{
                  flexShrink: 0,
                  width: "clamp(280px, 28vw, 420px)",
                  minWidth: "clamp(280px, 28vw, 420px)",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1.5px solid rgba(58, 130, 247, 0.25)",
                  borderRadius: "16px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  transition: "all 0.35s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(58, 130, 247, 0.08)";
                  e.currentTarget.style.border =
                    "1.5px solid rgba(58, 130, 247, 0.5)";
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 40px rgba(58, 130, 247, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    "rgba(255, 255, 255, 0.03)";
                  e.currentTarget.style.border =
                    "1.5px solid rgba(58, 130, 247, 0.25)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Stars */}
                <div style={{ marginBottom: "14px" }}>
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      style={{
                        color: "#FFD700",
                        fontSize: "16px",
                        marginRight: "3px",
                      }}
                    >
                      &#9733;
                    </span>
                  ))}
                </div>

                {/* Text */}
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "clamp(13px, 1.1vw, 15px)",
                    color: "rgba(255,255,255,0.72)",
                    lineHeight: "1.6",
                    marginBottom: "20px",
                    flex: 1,
                  }}
                >
                  &quot;{testimonial.text}&quot;
                </p>

                {/* Author */}
                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    paddingTop: "16px",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      fontSize: "14px",
                      color: "#FFFFFF",
                      marginBottom: "4px",
                    }}
                  >
                    {testimonial.author}
                  </p>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      color: "rgba(58,130,247,0.8)",
                    }}
                  >
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ),
          )}
        </div>
      </div>

      {/* Content Footer */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          width: "100%",
        }}
      >
        {/* Hint */}
        <p
          style={{
            textAlign: "center",
            marginTop: "24px",
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            color: "rgba(255,255,255,0.4)",
          }}
        >{ct(
          "website-development-section/testimonials:5",
          "Hover to pause · Auto-scrolling carousel"
        )}</p>
      </div>
    </section>
  );
}
