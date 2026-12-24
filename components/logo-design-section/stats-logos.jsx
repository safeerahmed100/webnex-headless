"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

const testimonialData__d = [
  {
    id: 1,
    text: "Webnex Designs completely transformed our online presence. Their branding and design services gave our business a professional identity.",
    author: "Olivia Carter",
    role: "Retail Business Owner",
  },
  {
    id: 2,
    text: "The team at Webnex Designs exceeded our expectations. Their attention to detail and creative approach made our brand stand out in the market.",
    author: "James Mitchell",
    role: "E-commerce Entrepreneur",
  },
  {
    id: 3,
    text: "Working with Webnex Designs was a game-changer for our startup. They delivered exceptional design solutions that perfectly captured our vision.",
    author: "Sarah Johnson",
    role: "Tech Startup Founder",
  },
  {
    id: 4,
    text: "Professional, creative, and results-driven. Webnex Designs helped us build a brand identity that resonates with our target audience.",
    author: "Michael Chen",
    role: "Marketing Director",
  },
  {
    id: 5,
    text: "Outstanding service and incredible designs. Webnex Designs transformed our vision into reality with stunning visual solutions.",
    author: "Emma Rodriguez",
    role: "Fashion Brand Owner",
  },
];

export function StatsLogos() {
  const ct = useCt();
  const testimonialData = useContentList("logo-design-section/stats-logos:1", testimonialData__d);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % (testimonialData.length * 400));
    }, 50);

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section
      id="testimonials"
      className="relative py-[20] md:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #16213e 100%)",
      }}
    >
      {/* Animated Background */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.1,
          zIndex: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(58, 130, 247, 0.3) 0%, transparent 50%)",
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <HeadingTag
            ck="logo-design-section/stats-logos:2"
            tag="h2"
            style={{
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
              fontSize: "52px",
              fontWeight: 400,
              color: "#FFFFFF",
              marginBottom: "16px",
              letterSpacing: "-0.5px",
            }}>{ct("logo-design-section/stats-logos:3", "What Our Clients Say")}</HeadingTag>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "18px",
              color: "rgba(255, 255, 255, 0.65)",
              letterSpacing: "0.2px",
            }}
          >{ct("logo-design-section/stats-logos:4", "Trusted by businesses worldwide")}</p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div
          ref={containerRef}
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            overflow: "hidden",
            borderRadius: "20px",
          }}
        >
          {/* Gradient Overlays */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: "100px",
              background:
                "linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent)",
              zIndex: 20,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "100px",
              background:
                "linear-gradient(to left, rgba(0, 0, 0, 0.8), transparent)",
              zIndex: 20,
              pointerEvents: "none",
            }}
          />

          {/* Scrolling Container */}
          <div
            style={{
              display: "flex",
              gap: "32px",
              transform: `translateX(-${offset}px)`,
              transition: isHovered ? "transform 0.1s linear" : "none",
              paddingBottom: "44px",
              paddingLeft: "16px",
              paddingRight: "16px",
            }}
          >
            {/* Render testimonials twice for seamless loop */}
            {[...testimonialData, ...testimonialData].map(
              (testimonial, index) => (
                <motion.div
                  key={`${testimonial.id}-${index}`}
                  className="flex-shrink-0"
                  style={{
                    width: "380px",
                    minWidth: "380px",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div
                    style={{
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1.5px solid rgba(58, 130, 247, 0.25)",
                      borderRadius: "20px",
                      padding: "40px 36px",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "rgba(58, 130, 247, 0.08)";
                      e.currentTarget.style.border =
                        "1.5px solid rgba(58, 130, 247, 0.5)";
                      e.currentTarget.style.transform = "translateY(-12px)";
                      e.currentTarget.style.boxShadow =
                        "0 24px 48px rgba(58, 130, 247, 0.25), 0 8px 16px rgba(58, 130, 247, 0.15)";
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
                    {/* Star Rating */}
                    <div style={{ marginBottom: "20px" }}>
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          style={{
                            color: "#FFD700",
                            fontSize: "18px",
                            marginRight: "4px",
                          }}
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "16px",
                        color: "rgba(255, 255, 255, 0.8)",
                        lineHeight: "1.7",
                        marginBottom: "28px",
                        flex: 1,
                        letterSpacing: "0.3px",
                      }}
                    >
                      "{testimonial.text}"
                    </p>

                    {/* Author Info */}
                    <div
                      style={{
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                        paddingTop: "20px",
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                          fontSize: "16px",
                          fontWeight: 600,
                          color: "#FFFFFF",
                          marginBottom: "6px",
                          letterSpacing: "0.2px",
                        }}
                      >
                        {testimonial.author}
                      </p>
                      <p
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "13px",
                          color: "rgba(58, 130, 247, 0.75)",
                          letterSpacing: "0.3px",
                        }}
                      >
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ),
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="text-center mt-[12]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              color: "rgba(255, 255, 255, 0.5)",
            }}
          >{ct(
            "logo-design-section/stats-logos:5",
            "Hover over testimonials to pause • Scroll to explore more"
          )}</p>
        </motion.div>
      </div>
    </section>
  );
}
