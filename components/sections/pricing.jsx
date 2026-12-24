"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { packagesData as packagesData__d } from "@/lib/packagesData";
import { InquiryModal } from "@/components/shared/inquiry-modal";

import { HeadingTag, useContentList, useCt, useContentListGroup } from "@/components/content/content-provider";

const serviceCategories__d = [
  { id: "logo", name: "Logo Design" },
  { id: "website", name: "Website Design" },
  { id: "ecommerce", name: "E-Commerce" },
  { id: "seo", name: "SEO" },
  { id: "social", name: "Social Media" },
];

/* ── SVG Discount Badge ────────────────────────────── */
function DiscountBadge({ discount = "10%" }) {
  const isLong = discount.length > 3; // e.g. "33%" vs "10%"
  return (
    <div
      style={{
        position: "absolute",
        top: "-14px",
        right: "-14px",
        zIndex: 30,
        filter: "drop-shadow(0 4px 12px rgba(58,130,247,0.5))",
        animation: "badgePulse 2.5s ease-in-out infinite",
      }}
    >
      <svg width="76" height="76" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3A82F7" />
            <stop offset="100%" stopColor="#B60CF2" />
          </linearGradient>
          <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#FF8C00" />
          </linearGradient>
        </defs>
        {/* 12-point star badge */}
        <path
          d="M38 4 L41.2 16.5 L52.5 10.2 L48.8 22.5 L61.5 23.5 L53 32 L63 39.5 L51 42 L57 53.5 L45 49.5 L43 62 L38 52 L33 62 L31 49.5 L19 53.5 L25 42 L13 39.5 L23 32 L14.5 23.5 L27.2 22.5 L23.5 10.2 L34.8 16.5 Z"
          fill="url(#badgeGrad)"
        />
        {/* Dynamic discount text */}
        <text x="38" y="34" textAnchor="middle" fill="#FFFFFF" fontSize={isLong ? "12" : "13"} fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="-0.5">{discount}</text>
        <text x="38" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="Inter, sans-serif" letterSpacing="0.5">OFF</text>
      </svg>
    </div>
  );
}

/* ── Animated background grid lines ────────────────── */
function GridBg() {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pricingGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(58,130,247,0.06)" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pricingGrid)" />
      </svg>
      {/* glow blobs */}
      <div style={{ position:"absolute", top:"10%", left:"5%", width:"400px", height:"400px", background:"radial-gradient(circle, rgba(58,130,247,0.08) 0%, transparent 70%)", borderRadius:"50%" }} />
      <div style={{ position:"absolute", bottom:"5%", right:"5%", width:"350px", height:"350px", background:"radial-gradient(circle, rgba(182,12,242,0.07) 0%, transparent 70%)", borderRadius:"50%" }} />
    </div>
  );
}

/* ── Single Pricing Card ────────────────────────────── */
const INITIAL_FEATURE_COUNT = 5;

function PricingCard({ pkg, index, isMobile, onGetStarted, billingCycle, activeService }) {
  const ct = useCt();
  const [expanded, setExpanded] = useState(false);
  let displayPrice = pkg.price;
  let originalPrice = null;
  let savedAmount = null;

  // Badge discount label
  const seoDiscountMap = { Quarterly: "15%", "Bi-Annual": "25%", Annual: "33%" };
  const discountLabel =
    activeService === "seo" && billingCycle !== "monthly"
      ? seoDiscountMap[billingCycle] || "10%"
      : "10%";

  const m = pkg.price.match(/[\d,.]+/);
  const isCustomEnterpriseSEO = pkg.name === "Custom Enterprise SEO";

  if (m && !isCustomEnterpriseSEO) {
    const base = parseFloat(m[0].replace(/,/g, ""));
    if (!isNaN(base) && base > 0) {
      const isStartingAt = pkg.price.includes("Starting at");

      if (activeService === "seo" && billingCycle !== "monthly") {
        // ── SEO multi-cycle discounts (UNCHANGED) ──────────────────
        const cycleMap = {
          Quarterly: { months: 3, rate: 0.85 },
          "Bi-Annual": { months: 6, rate: 0.75 },
          Annual: { months: 12, rate: 0.67 },
        };
        const c = cycleMap[billingCycle];
        if (c) {
          originalPrice = pkg.price; // monthly rate crossed out
          const discounted = parseFloat((base * c.months * c.rate).toFixed(2));
          const full = parseFloat((base * c.months).toFixed(2));
          savedAmount = `Save $${(full - discounted).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
          displayPrice = isStartingAt
            ? `Starting at $${discounted.toLocaleString()}+`
            : `$${discounted.toLocaleString()}`;
        }
      } else {
        // ── Non-SEO packages AND SEO monthly: current price IS the discounted price.
        //    Show inflated "original" (÷ 0.9) crossed out above it.
        const fakeOriginal = Math.round(base / 0.9);
        const saved = fakeOriginal - base;
        originalPrice = isStartingAt
          ? `Starting at $${fakeOriginal.toLocaleString()}+`
          : `$${fakeOriginal.toLocaleString()}`;
        savedAmount = `Save $${saved.toLocaleString()}`;
        displayPrice = pkg.price; // actual price unchanged
      }
    }
  }

  return (
    <motion.div
      key={pkg.id}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={isMobile ? {} : { y: -10, transition: { duration: 0.3 } }}
      style={{
        position: "relative",
        background: pkg.highlighted
          ? "linear-gradient(145deg, rgba(58,130,247,0.14) 0%, rgba(255,255,255,0.06) 100%)"
          : "rgba(255,255,255,0.04)",
        border: pkg.highlighted
          ? "1.5px solid rgba(58,130,247,0.55)"
          : "1px solid rgba(255,255,255,0.09)",
        borderRadius: "20px",
        padding: isMobile ? "1.5rem" : "clamp(16px, 2vw, 28px) clamp(14px, 1.6vw, 22px)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        display: "flex",
        flexDirection: "column",
        overflow: "visible",
        width: "100%",
        maxWidth: isMobile ? "none" : "400px",
        flex: isMobile ? "0 0 100%" : "1 1 320px",
        boxSizing: "border-box",
        boxShadow: pkg.highlighted
          ? "0 0 0 1px rgba(58,130,247,0.25), 0 24px 60px rgba(58,130,247,0.18)"
          : "0 8px 32px rgba(0,0,0,0.25)",
        transition: "box-shadow 0.35s ease, border-color 0.35s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 0 0 1.5px rgba(58,130,247,0.5), 0 30px 70px rgba(58,130,247,0.25)";
        e.currentTarget.style.borderColor = "rgba(58,130,247,0.65)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = pkg.highlighted
          ? "0 0 0 1px rgba(58,130,247,0.25), 0 24px 60px rgba(58,130,247,0.18)"
          : "0 8px 32px rgba(0,0,0,0.25)";
        e.currentTarget.style.borderColor = pkg.highlighted
          ? "rgba(58,130,247,0.55)"
          : "rgba(255,255,255,0.09)";
      }}
    >
      {/* Discount SVG Badge — shows actual % off */}
      <DiscountBadge discount={discountLabel} />

      {/* POPULAR badge */}
      {pkg.highlighted && (
        <div style={{
          position: "absolute", top: "1.1rem", left: "1.5rem",
          background: "linear-gradient(135deg, #3A82F7, #FFFFFF)",
          color: "#000000", padding: "4px 14px", borderRadius: "20px",
          fontSize: "11px", fontWeight: 700, letterSpacing: "1px",
          fontFamily: "Inter, sans-serif", textTransform: "uppercase",
          boxShadow: "0 4px 12px rgba(58,130,247,0.35)",
        }}>{ct("sections/pricing:2", "★ POPULAR")}</div>
      )}

      {/* Package name */}
      <HeadingTag
        ck="sections/pricing:3"
        tag="h3"
        style={{
          color: "#FFFFFF",
          fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
          fontSize: "clamp(13px, 1.15vw, 17px)",
          fontWeight: 400,
          marginBottom: "6px",
          marginTop: pkg.highlighted ? "26px" : "0",
          lineHeight: 1.25,
        }}>
        {pkg.name}
      </HeadingTag>

      {/* Description */}
      <p style={{
        color: "rgba(255,255,255,0.48)",
        fontFamily: "Inter, sans-serif",
        fontSize: "clamp(10px, 0.85vw, 12px)",
        lineHeight: "1.5",
        marginBottom: "clamp(10px, 1.2vw, 16px)",
      }}>
        {pkg.description}
      </p>

      {/* Price block */}
      <div style={{
        marginBottom: "clamp(10px, 1.2vw, 16px)",
        paddingBottom: "clamp(10px, 1.2vw, 16px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}>
        {originalPrice && (
          <p style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "clamp(11px, 1vw, 13px)",
            color: "rgba(220,80,80,0.75)",
            textDecoration: "line-through",
            textDecorationThickness: "1.5px",
            marginBottom: "4px",
            fontWeight: 500,
          }}>
            {originalPrice}
          </p>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span style={{
            color: "#3A82F7",
            fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
            fontSize: "clamp(22px, 2.4vw, 34px)",
            fontWeight: 400,
            lineHeight: 1,
          }}>
            {displayPrice}
          </span>
          {savedAmount && (
            <span style={{
              background: "rgba(34,197,94,0.15)",
              border: "1px solid rgba(34,197,94,0.35)",
              color: "#22c55e",
              fontFamily: "Inter, sans-serif",
              fontSize: "clamp(9px, 0.75vw, 11px)",
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: "20px",
              whiteSpace: "nowrap",
            }}>
              {savedAmount}
            </span>
          )}
        </div>
        {pkg.period && billingCycle === "monthly" && (
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", fontFamily: "Inter, sans-serif", marginTop: "3px" }}>
            {pkg.period}
          </p>
        )}
      </div>

      {/* Features list */}
      {(() => {
        const allFeatures = pkg.features.filter(
          (f) => typeof f !== "string" || (!f.startsWith("sub:") && f !== "heading:Subscription Options")
        );
        const visibleFeatures = expanded ? allFeatures : allFeatures.slice(0, INITIAL_FEATURE_COUNT);
        const hiddenCount = allFeatures.length - INITIAL_FEATURE_COUNT;

        return (
          <>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, marginBottom: "8px", flex: 1 }}>
              {visibleFeatures.map((feature, i) => {
                if (typeof feature === "string" && feature.startsWith("heading:")) {
                  return (
                    <li key={i} style={{
                      color: "rgba(255,255,255,0.9)", fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      fontSize: "11px", padding: "0.7rem 0 0.2rem",
                      borderBottom: "1px solid rgba(255,255,255,0.08)",
                      marginBottom: "3px",
                    }}>
                      {feature.replace("heading:", "").trim()}
                    </li>
                  );
                }
                return (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: 0.04 + i * 0.03 }}
                    style={{
                      color: "rgba(255,255,255,0.7)",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "clamp(10px, 0.85vw, 12.5px)",
                      padding: "0.26rem 0",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "7px",
                      lineHeight: "1.4",
                    }}
                  >
                    <span style={{
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      width: "15px", height: "15px", borderRadius: "50%",
                      background: "rgba(58,130,247,0.15)", flexShrink: 0, marginTop: "1px",
                    }}>
                      <svg width="8" height="6" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="#3A82F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span>{feature}</span>
                  </motion.li>
                );
              })}
            </ul>

            {/* See More / See Less toggle */}
            {hiddenCount > 0 && (
              <button
                onClick={() => setExpanded(e => !e)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "6px 0",
                  marginBottom: "12px",
                  color: "#3A82F7",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "clamp(10px, 0.85vw, 12px)",
                  fontWeight: 600,
                  transition: "opacity 0.2s ease",
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.75"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >
                <svg
                  width="13" height="13" viewBox="0 0 16 16" fill="none"
                  style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}
                >
                  <path d="M3 6l5 5 5-5" stroke="#3A82F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {expanded ? ct("sections/pricing:4", "Show less") : `See ${hiddenCount} more feature${hiddenCount > 1 ? "s" : ""}`}
              </button>
            )}
          </>
        );
      })()}

      <button
        onClick={() => onGetStarted(pkg)}
        className="group inline-flex items-center transition-all duration-700 hover:scale-[1.03] focus:outline-none relative overflow-hidden"
        style={{
          width: "100%",
          height: "clamp(40px, 4.5vw, 48px)",
          padding: "0 12px",
          gap: "8px",
          backgroundColor: "#FFFFFF",
          borderRadius: "30px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          border: "none",
          cursor: "pointer",
          whiteSpace: "nowrap",
          background: "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3A82F7 50%, #3A82F7 100%)",
          backgroundSize: "300% 300%",
          backgroundPosition: "0% 0%",
          transition: "all 0.7s cubic-bezier(0.4, 0, 0.2, 1), background-position 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
          marginTop: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundPosition = "100% 100%";
          const arrowDiv = e.currentTarget.querySelector(".arrow-container");
          if (arrowDiv) arrowDiv.style.backgroundPosition = "100% 100%";
          const textSpan = e.currentTarget.querySelector(".view-all-text");
          if (textSpan) textSpan.style.color = "#FFFFFF";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundPosition = "0% 0%";
          const arrowDiv = e.currentTarget.querySelector(".arrow-container");
          if (arrowDiv) arrowDiv.style.backgroundPosition = "0% 0%";
          const textSpan = e.currentTarget.querySelector(".view-all-text");
          if (textSpan) textSpan.style.color = "#000000";
        }}
      >
        <span
          className="view-all-text relative z-10 font-semibold transition-colors duration-700 group-hover:text-white"
          style={{
            fontSize: "clamp(12px, 1.1vw, 14px)",
            fontWeight: 700,
            fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
            color: "#000000",
            paddingLeft: "8px",
          }}
        >{ct("sections/pricing:5", "Get Now")}</span>
        <div
          className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180"
          style={{
            width: "32px",
            height: "32px",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            background: "linear-gradient(135deg, #3A82F7 0%, #3A82F7 50%, #FFFFFF 50%, #FFFFFF 100%)",
            backgroundSize: "300% 300%",
            backgroundPosition: "0% 0%",
            transition: "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), background-position 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 54 54"
            fill="none"
            className="transition-all duration-800 relative z-10"
            style={{
              transform: "rotate(0deg)",
              transition: "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <circle cx="27" cy="27" r="27" fill="transparent" />
            <path
              d="M20 27h14m-6-6l6 6-6 6"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-colors duration-800 group-hover:stroke-[#3A82F7]"
              style={{
                filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
              }}
            />
          </svg>
        </div>
      </button>
    </motion.div>
  );
}

/* ── Main Pricing Section ───────────────────────────── */
export function Pricing() {
  const packagesData = useContentListGroup("lib/packagesData:1", packagesData__d);
  const ct = useCt();
  const serviceCategories = useContentList("sections/pricing:1", serviceCategories__d);
  const [activeService, setActiveService] = useState("logo");
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [billingCycle, setBillingCycle] = useState("monthly");

  const currentPlans = packagesData[activeService] || packagesData.logo;

  const openModal = (pkg) => { setSelectedPackage(pkg); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setSelectedPackage(null); };

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    setCurrentCardIndex(0);
    setBillingCycle("monthly");
  }, [activeService]);


  return (
    <>
      <style>{`
        @keyframes badgePulse {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.08) rotate(6deg); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .pricing-cards-scroll::-webkit-scrollbar { height: 4px; }
        .pricing-cards-scroll::-webkit-scrollbar-track { background: rgba(255,255,255,0.04); border-radius: 4px; }
        .pricing-cards-scroll::-webkit-scrollbar-thumb { background: rgba(58,130,247,0.4); border-radius: 4px; }
        @media (max-width: 768px) {
          .pricing-section-inner { padding: 80px 16px 40px !important; }
          .pricing-header-row { flex-direction: column !important; gap: 8px !important; align-items: flex-start !important; }
          .pricing-tabs-bar { flex-wrap: wrap !important; justify-content: center !important; }
        }
      `}</style>

      <section
        id="pricing"
        style={{
          background: "linear-gradient(160deg, #000000 0%, #080d1a 60%, #0a0414 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <GridBg />

        <div
          className="pricing-section-inner"
          style={{ position: "relative", zIndex: 10, padding: "clamp(80px,10vw,140px) clamp(20px,5vw,80px) clamp(60px,8vw,100px)" }}
        >
          {/* ── Section Header ───────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="pricing-header-row"
            style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "clamp(40px,6vw,72px)", gap: "20px" }}
          >
            <div>
              <p style={{
                fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600,
                color: "#3A82F7", letterSpacing: "2.5px", textTransform: "uppercase",
                marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px",
              }}>
                <span style={{
                  display: "inline-block", width: "28px", height: "2px",
                  background: "linear-gradient(90deg,#3A82F7,#FFFFFF)",
                  borderRadius: "2px", verticalAlign: "middle",
                }}/>{ct("sections/pricing:6", "OUR PRICING")}</p>
              <HeadingTag
                ck="sections/pricing:7"
                tag="h2"
                style={{
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  fontSize: "clamp(32px, 5vw, 64px)",
                  fontWeight: 400,
                  color: "#FFFFFF",
                  margin: 0,
                  lineHeight: 1.1,
                }}>{ct("sections/pricing:8", "Start With")}{" "}
                <span style={{
                  background: "linear-gradient(135deg, #3A82F7 0%, #FFFFFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>{ct("sections/pricing:9", "Affordable")}</span>
                {" "}{ct("sections/pricing:10", "Price")}</HeadingTag>
            </div>

            {/* Animated "Save 10%" pill */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              style={{
                flexShrink: 0,
                background: "linear-gradient(135deg, rgba(58,130,247,0.15), rgba(255,255,255,0.06))",
                border: "1px solid rgba(58,130,247,0.35)",
                borderRadius: "50px",
                padding: "10px 22px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 24px rgba(58,130,247,0.15)",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2l1.8 5.5H18l-4.9 3.6 1.8 5.5L10 13l-4.9 3.6 1.8-5.5L2 7.5h6.2z" fill="url(#starGrad2)"/>
                <defs>
                  <linearGradient id="starGrad2" x1="0" y1="0" x2="20" y2="20">
                    <stop offset="0%" stopColor="#FFD700"/>
                    <stop offset="100%" stopColor="#FF8C00"/>
                  </linearGradient>
                </defs>
              </svg>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700, color: "#FFFFFF" }}>{ct("sections/pricing:11", "Save 10% on all packages")}</span>
            </motion.div>
          </motion.div>

          {/* ── Service Category Tabs ─────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{ display: "flex", justifyContent: "center", marginBottom: "clamp(32px,4vw,52px)" }}
          >
            <div
              className="pricing-tabs-bar"
              style={{
                display: "flex",
                gap: "8px",
                padding: "6px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "60px",
                backdropFilter: "blur(12px)",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {serviceCategories.map((svc) => {
                const active = activeService === svc.id;
                return (
                  <motion.button
                    key={svc.id}
                    onClick={() => setActiveService(svc.id)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      padding: "10px 24px",
                      borderRadius: "50px",
                      border: active ? "1px solid rgba(58,130,247,0.6)" : "1px solid transparent",
                      background: active
                        ? "linear-gradient(135deg, rgba(58,130,247,0.25), rgba(255,255,255,0.1))"
                        : "transparent",
                      color: active ? "#FFFFFF" : "rgba(255,255,255,0.5)",
                      fontFamily: "Inter, sans-serif",
                      fontWeight: active ? 700 : 500,
                      fontSize: "14px",
                      cursor: "pointer",
                      transition: "all 0.35s ease",
                      boxShadow: active ? "0 4px 16px rgba(58,130,247,0.2)" : "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {svc.name}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* ── SEO Billing Cycle ─────────────────────── */}
          <AnimatePresence>
            {activeService === "seo" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "32px", flexWrap: "wrap" }}
              >
                {[
                  { id: "monthly", label: ct("sections/pricing:12", "Monthly") },
                  { id: "Quarterly", label: ct("sections/pricing:13", "Quarterly (15% off)") },
                  { id: "Bi-Annual", label: ct("sections/pricing:14", "Bi-Annual (25% off)") },
                  { id: "Annual", label: ct("sections/pricing:15", "Annual (33% off)") },
                ].map((cycle) => (
                  <button
                    key={cycle.id}
                    onClick={() => setBillingCycle(cycle.id)}
                    style={{
                      padding: "8px 20px", borderRadius: "30px",
                      border: billingCycle === cycle.id ? "1px solid rgba(58,130,247,0.8)" : "1px solid rgba(255,255,255,0.15)",
                      background: billingCycle === cycle.id ? "rgba(58,130,247,0.15)" : "transparent",
                      color: billingCycle === cycle.id ? "#3A82F7" : "rgba(255,255,255,0.6)",
                      fontSize: "13px", fontWeight: billingCycle === cycle.id ? 700 : 400,
                      cursor: "pointer", transition: "all 0.3s ease",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {cycle.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Mobile nav ───────────────────────────── */}
          {isMobile && (
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px", padding:"0 4px" }}>
              <motion.button aria-label="Previous package" whileTap={{ scale: 0.9 }} onClick={() => setCurrentCardIndex(p => p > 0 ? p - 1 : currentPlans.length - 1)}
                style={{ width:40, height:40, borderRadius:"50%", background:"rgba(58,130,247,0.15)", border:"1px solid rgba(58,130,247,0.4)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="#3A82F7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </motion.button>
              <span style={{ color:"rgba(255,255,255,0.6)", fontSize:"13px", fontFamily:"Inter, sans-serif" }}>
                {currentCardIndex + 1} / {currentPlans.length}
              </span>
              <motion.button aria-label="Next package" whileTap={{ scale: 0.9 }} onClick={() => setCurrentCardIndex(p => p < currentPlans.length - 1 ? p + 1 : 0)}
                style={{ width:40, height:40, borderRadius:"50%", background:"rgba(58,130,247,0.15)", border:"1px solid rgba(58,130,247,0.4)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="#3A82F7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </motion.button>
            </div>
          )}

          {/* ── Cards Grid (no scroll — all visible at once) ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
            >
              {isMobile ? (
                /* Mobile: single card carousel */
                <div style={{ display: "flex", justifyContent: "center", padding: "16px 0" }}>
                  <div style={{ width: "calc(100vw - 48px)" }}>
                    <PricingCard
                      key={currentPlans[currentCardIndex].id}
                      pkg={currentPlans[currentCardIndex]}
                      index={0}
                      isMobile={true}
                      onGetStarted={openModal}
                      billingCycle={billingCycle}
                      activeService={activeService}
                    />
                  </div>
                </div>
              ) : (
                /* Desktop: Centered Flex row — max 3 per row, wraps naturally */
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "clamp(12px, 1.5vw, 20px)",
                    paddingTop: "clamp(16px, 2vw, 28px)",
                    paddingBottom: "clamp(16px, 2vw, 28px)",
                    alignItems: "stretch",
                  }}
                >
                  {currentPlans.map((pkg, index) => (
                    <PricingCard
                      key={pkg.id}
                      pkg={pkg}
                      index={index}
                      isMobile={false}
                      onGetStarted={openModal}
                      billingCycle={billingCycle}
                      activeService={activeService}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={selectedPackage ? `${serviceCategories.find(s => s.id === activeService)?.name} - ${selectedPackage.name}` : ""}
        packagePrice={selectedPackage?.price}
      />
    </>
  );
}
