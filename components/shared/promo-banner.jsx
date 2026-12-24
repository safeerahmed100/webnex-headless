"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function PromoBanner() {
  const ct = useCt();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user has seen the promo banner in this session
    const hasSeenPromo = sessionStorage.getItem("skyhigh_promo_seen");
    if (!hasSeenPromo) {
      // Delay entrance slightly for smoother UX after preloader
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("skyhigh_promo_seen", "true");
  };

  const handleClaimOffer = () => {
    handleClose();
    router.push("/website-design-brief-form/");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999999999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={handleClose}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0, 0, 0, 0.75)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 30 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "540px",
              background: "rgba(10, 10, 20, 0.95)",
              borderRadius: "28px",
              border: "1px solid rgba(58, 130, 247, 0.3)",
              boxShadow:
                "0 25px 70px rgba(0, 0, 0, 0.8), 0 0 50px rgba(58, 130, 247, 0.2)",
              padding: "clamp(24px, 5vw, 40px)",
              color: "#FFFFFF",
              fontFamily: "'Inter', sans-serif",
              overflow: "hidden",
            }}
          >
            {/* Top Gradient Accent Border */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background:
                  "linear-gradient(90deg, #3A82F7 0%, #B60CF2 50%, #3A82F7 100%)",
              }}
            />

            {/* Ambient Background Glow */}
            <div
              style={{
                position: "absolute",
                top: "-60px",
                right: "-60px",
                width: "220px",
                height: "220px",
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg, rgba(58, 130, 247, 0.2) 0%, rgba(182, 12, 242, 0.2) 100%)",
                filter: "blur(50px)",
                pointerEvents: "none",
              }}
            />

            {/* Close Button */}
            <button
              onClick={handleClose}
              aria-label={ct("shared/promo-banner:1", "Close promo banner")}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: "rgba(255, 255, 255, 0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.3s ease",
                zIndex: 10,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.06)";
                e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)";
              }}
            >
              <X size={18} />
            </button>

            {/* Header Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "20px",
                background:
                  "linear-gradient(135deg, rgba(58, 130, 247, 0.15) 0%, rgba(182, 12, 242, 0.15) 100%)",
                border: "1px solid rgba(58, 130, 247, 0.3)",
                marginBottom: "20px",
              }}
            >
              <Sparkles size={14} style={{ color: "#3A82F7" }} />
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#3A82F7",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                }}
              >
                {ct("shared/promo-banner:2", "Exclusive Welcome Deal")}
              </span>
            </div>

            {/* Headline Title */}
            <HeadingTag
              ck="shared/promo-banner:3"
              tag="h2"
              style={{
                fontSize: "clamp(24px, 4vw, 34px)",
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                fontWeight: 800,
                lineHeight: "1.2",
                color: "#FFFFFF",
                marginBottom: "14px",
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
              }}
            >
              {ct("shared/promo-banner:4", "High-End Website ")}
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #3A82F7 0%, #B60CF2 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {ct("shared/promo-banner:5", "For Only $499")}
              </span>
            </HeadingTag>

            {/* Subtitle / Description */}
            <p
              style={{
                fontSize: "clamp(14px, 2vw, 16px)",
                color: "rgba(255, 255, 255, 0.75)",
                lineHeight: "1.6",
                marginBottom: "24px",
              }}
            >
              {ct(
                "shared/promo-banner:6",
                "Launch your business with a premium, high-converting digital presence complete with custom branding & modern responsive development.",
              )}
            </p>

            {/* Included Features List */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "16px",
                padding: "16px 20px",
                marginBottom: "28px",
              }}
            >
              {[
                ct(
                  "shared/promo-banner:7",
                  "High-End Custom Website Design & Development",
                ),
                "Complete Branding (Logo, Typography & Palette)",
                "Fully Responsive & Mobile Optimized",
                "SEO-Ready Structure & High Speed Loading",
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <CheckCircle2
                    size={16}
                    style={{ color: "#3A82F7", flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontSize: "13px",
                      color: "rgba(255, 255, 255, 0.9)",
                      fontWeight: 500,
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Action Buttons */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                alignItems: "center",
              }}
            >
              <button
                onClick={handleClaimOffer}
                className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
                style={{
                  height: "48px",
                  padding: "0 16px",
                  gap: "4px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "27px",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                  border: "none",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  background:
                    "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3444DA 50%, #3444DA 100%)",
                  backgroundSize: "300% 300%",
                  backgroundPosition: "0% 0%",
                  transition:
                    "all 0.7s cubic-bezier(0.4, 0, 0.2, 1), background-position 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundPosition = "100% 100%";
                  const arrowDiv =
                    e.currentTarget.querySelector(".arrow-container");
                  if (arrowDiv) {
                    arrowDiv.style.backgroundPosition = "100% 100%";
                  }
                  const textSpan = e.currentTarget.querySelector(".cta-text");
                  if (textSpan) {
                    textSpan.style.color = "#FFFFFF";
                  }
                  const arrowPath = e.currentTarget.querySelector(
                    ".arrow-container path",
                  );
                  if (arrowPath) {
                    arrowPath.style.stroke = "#3444DA";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundPosition = "0% 0%";
                  const arrowDiv =
                    e.currentTarget.querySelector(".arrow-container");
                  if (arrowDiv) {
                    arrowDiv.style.backgroundPosition = "0% 0%";
                  }
                  const textSpan = e.currentTarget.querySelector(".cta-text");
                  if (textSpan) {
                    textSpan.style.color = "#000000";
                  }
                  const arrowPath = e.currentTarget.querySelector(
                    ".arrow-container path",
                  );
                  if (arrowPath) {
                    arrowPath.style.stroke = "#FFFFFF";
                  }
                }}
              >
                <span
                  className="cta-text relative z-10 font-semibold transition-colors duration-700 group-hover:text-white"
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    lineHeight: "20px",
                    color: "#000000",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                  }}
                >
                  {ct("shared/promo-banner:8", "Claim $499 Offer")}
                </span>
                <div
                  className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180"
                  style={{
                    width: "40px",
                    height: "40px",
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
                    width="40"
                    height="40"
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
                      style={{
                        filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
                      }}
                    />
                  </svg>
                </div>
              </button>

              <button
                onClick={handleClose}
                style={{
                  height: "52px",
                  padding: "0 20px",
                  borderRadius: "27px",
                  background: "transparent",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor =
                    "rgba(255, 255, 255, 0.4)";
                  e.currentTarget.style.color = "#FFFFFF";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor =
                    "rgba(255, 255, 255, 0.15)";
                  e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)";
                }}
              >
                {ct("shared/promo-banner:9", "Maybe Later")}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
