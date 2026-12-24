"use client";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

/* ─── Data ─────────────────────────────────────────────── */
const services__d = [
  {
    number: "01",
    title: "Keyword Research",
    tag: "Keyword Strategy",
    description:
      "SEO services in the USA that identify the right keywords to help your website reach people searching for your products and services.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="8" stroke="#2D7CFF" strokeWidth="2"/>
        <path d="M21 21L16.65 16.65" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 8V11L13 13" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "On Page SEO",
    tag: "On-Page Optimization",
    description:
      "On page SEO services in the USA including page titles, meta descriptions, headings, internal links, content optimization, and image optimization.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 2V8H20" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 13H8M16 17H8M10 9H8" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Technical SEO",
    tag: "Technical Audit",
    description:
      "Technical SEO services in the USA focused on website speed, mobile usability, crawlability, indexing, and overall website performance.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#2D7CFF" strokeWidth="2"/>
        <path d="M19.4 15A1.65 1.65 0 0020 13.7L20.8 12.3A1.65 1.65 0 0020 10.3L19.4 9A1.65 1.65 0 0017.6 8.3L16.2 8.7A1.65 1.65 0 0014.8 7.4L14.4 6A1.65 1.65 0 0012.8 4.7H11.2A1.65 1.65 0 009.6 6L9.2 7.4A1.65 1.65 0 007.8 8.7L6.4 8.3A1.65 1.65 0 004.6 9L4 10.3A1.65 1.65 0 004 12.3L4.6 13.7A1.65 1.65 0 006.4 14.3L7.8 13.9A1.65 1.65 0 009.2 15.2L9.6 16.6A1.65 1.65 0 0011.2 17.9H12.8A1.65 1.65 0 0014.4 16.6L14.8 15.2A1.65 1.65 0 0016.2 13.9L17.6 14.3A1.65 1.65 0 0019.4 15Z" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "Local SEO",
    tag: "Local Rankings",
    description:
      "Local SEO services in the USA that help your business appear in local search results, Google Business Profile, and location based searches.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 21C16 16.5 19 13.2 19 9.5C19 5.6 15.9 2.5 12 2.5C8.1 2.5 5 5.6 5 9.5C5 13.2 8 16.5 12 21Z" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="9.5" r="3" stroke="#2D7CFF" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    number: "05",
    title: "Link Building",
    tag: "Authority Growth",
    description:
      "SEO services in the USA with quality link building, website authority improvements, and ongoing strategies that support long term search rankings.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

/* ─── 3D Tilt Card ───────────────────────────────────────── */
function TiltCard({ item, index }) {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(ySpring, [-50, 50], [8, -8]);
  const rotateY = useTransform(xSpring, [-50, 50], [-8, 8]);

  const glowX = useTransform(xSpring, [-50, 50], ["0%", "100%"]);
  const glowY = useTransform(ySpring, [-50, 50], ["0%", "100%"]);

  function handleMouseMove(e) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set(e.clientX - cx);
    y.set(e.clientY - cy);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }

  const cardVariant = {
    hidden: { opacity: 0, y: 60, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        delay: index * 0.11,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={cardVariant}
      className="dm-card-outer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 900 }}
    >
      <motion.div
        className="dm-card-inner"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* Animated border gradient */}
        <div className="dm-card-border-glow" />

        {/* Mouse-follow spotlight */}
        <motion.div
          className="dm-card-spotlight"
          style={{
            background: isHovered
              ? `radial-gradient(300px circle at ${glowX} ${glowY}, rgba(45,124,255,0.12) 0%, transparent 70%)`
              : "none",
          }}
        />

        {/* Content layer */}
        <div className="dm-card-content" style={{ transform: "translateZ(20px)" }}>

          {/* Top row */}
          <div className="dm-card-top-row">
            <motion.div
              className="dm-icon-box"
              animate={isHovered ? { scale: 1.12, rotate: 6 } : { scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
            >
              {item.icon}
            </motion.div>

            <div className="dm-tag-pill">{item.tag}</div>
          </div>

          {/* Step number (watermark) */}
          <div className="dm-step-num">{item.number}</div>

          {/* Title */}
          <HeadingTag ck="seo-section/features:3" tag="h3" className="dm-title">{item.title}</HeadingTag>

          {/* Animated accent line */}
          <motion.div
            className="dm-accent-line"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.4, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Description */}
          <p className="dm-desc">{item.description}</p>

          {/* Bottom arrow */}
          <motion.div
            className="dm-arrow"
            animate={isHovered ? { x: 6, opacity: 1 } : { x: 0, opacity: 0.4 }}
            transition={{ duration: 0.28 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M12 5L19 12L12 19" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Headline word-by-word reveal ──────────────────────── */
function AnimatedHeadline({ inView }) {
  const ct = useCt();
  const words__d = [
    { text: ct("seo-section/features:6", "SEO"), blue: true },
    { text: ct("seo-section/features:7", "SERVICES"), blue: true },
    { text: ct("seo-section/features:8", "WE"), blue: false },
    { text: ct("seo-section/features:9", "OFFER"), blue: false },
  ];

  const words = useContentList("seo-section/features:2", words__d);

  return (
    <HeadingTag
      ck="seo-section/features:4"
      tag="h2"
      className="uppercase leading-[1.1] mb-5"
      style={{
        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        fontSize: "clamp(32px, 5vw, 64px)",
      }}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "inline-block",
            marginRight: "0.32em",
            color: w.blue ? "#2D7CFF" : "#fff",
          }}
        >
          {w.text}
        </motion.span>
      ))}
    </HeadingTag>
  );
}

/* ─── Floating particles ─────────────────────────────────── */
const particles = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 10 + 8,
  delay: Math.random() * 5,
}));

/* ─── Main Section ───────────────────────────────────────── */
export function Features() {
  const ct = useCt();
  const services = useContentList("seo-section/features:1", services__d);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const headerInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.05 });

  return (
    <section className="dm-section" ref={sectionRef}>

      {/* ── Backgrounds ── */}
      <div className="dm-dot-grid" aria-hidden="true" />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="dm-particle"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{
            y: [0, -40, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
          aria-hidden="true"
        />
      ))}

      {/* Glowing orbs */}
      <motion.div
        className="dm-orb dm-orb-1"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="dm-orb dm-orb-2"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.38, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-[5rem] relative z-10">

        {/* ── Header ── */}
        <div className="dm-header">
          <AnimatedHeadline inView={headerInView} />

          <motion.p
            className="dm-subtitle"
            initial={{ opacity: 0, y: 22 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >{ct(
            "seo-section/features:5",
            "SEO services in the USA including keyword research, on page SEO, technical SEO, local SEO, and link building."
          )}</motion.p>

          {/* Decorative horizontal rule */}
          <motion.div
            className="dm-header-rule"
            initial={{ scaleX: 0 }}
            animate={headerInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
          />
        </div>

        {/* ── Cards Grid ── */}
        <motion.div
          ref={gridRef}
          className="dm-grid"
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: {} }}
        >
          {services.map((item, idx) => (
            <TiltCard key={idx} item={item} index={idx} />
          ))}
        </motion.div>
      </div>

      {/* ── Styles ── */}
      <style jsx global>{`
        /* Section */
        .dm-section {
          position: relative;
          background: #000;
          color: #fff;
          overflow: hidden;
        }

        /* Dot grid */
        .dm-dot-grid {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
          z-index: 0;
        }

        /* Particles */
        .dm-particle {
          position: absolute;
          border-radius: 50%;
          background: #2D7CFF;
          pointer-events: none;
          z-index: 1;
        }

        /* Orbs */
        .dm-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .dm-orb-1 {
          top: -8%;
          left: -8%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(45,124,255,0.2) 0%, transparent 70%);
          filter: blur(100px);
        }
        .dm-orb-2 {
          bottom: -5%;
          right: -6%;
          width: 440px;
          height: 440px;
          background: radial-gradient(circle, rgba(45,124,255,0.16) 0%, transparent 70%);
          filter: blur(110px);
        }

        /* Header */
        .dm-header {
          margin-bottom: 4rem;
          text-align: center;
        }
        .dm-subtitle {
          font-size: 18px;
          line-height: 1.65;
          color: #70707a;
          max-width: 600px;
          margin: 0 auto 2rem;
        }
        .dm-header-rule {
          width: 60%;
          height: 1px;
          margin: 0 auto;
          background: linear-gradient(90deg, transparent 0%, #2D7CFF 40%, rgba(45,124,255,0.2) 70%, transparent 100%);
        }

        /* Grid */
        .dm-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 1023px) and (min-width: 640px) {
          .dm-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .dm-grid > :nth-child(5) {
            grid-column: 1 / -1;
            max-width: 450px;
            margin: 0 auto;
          }
        }
        @media (max-width: 639px) {
          .dm-grid { grid-template-columns: 1fr; gap: 14px; }
        }

        /* Card outer */
        .dm-card-outer {
          height: 100%;
          cursor: default;
        }

        /* Card inner - glass morphism */
        .dm-card-inner {
          position: relative;
          height: 100%;
          border-radius: 24px;
          overflow: hidden;
          background: linear-gradient(145deg, #0d0d10 0%, #0a0a0c 100%);
          border: 1px solid rgba(255,255,255,0.07);
          transition: border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .dm-card-inner:hover {
          border-color: rgba(45,124,255,0.4);
          box-shadow:
            0 0 0 1px rgba(45,124,255,0.15),
            0 30px 60px -20px rgba(0,0,0,0.85),
            0 0 50px -15px rgba(45,124,255,0.2);
        }

        /* Animated glowing border */
        .dm-card-border-glow {
          position: absolute;
          inset: -1px;
          border-radius: 25px;
          background: conic-gradient(from var(--dm-angle, 0deg), transparent 80%, rgba(45,124,255,0.6) 90%, transparent 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
          z-index: 0;
        }
        .dm-card-inner:hover .dm-card-border-glow {
          opacity: 1;
          animation: dm-spin-border 3s linear infinite;
        }
        @keyframes dm-spin-border {
          from { --dm-angle: 0deg; }
          to   { --dm-angle: 360deg; }
        }
        @property --dm-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }

        /* Mouse spotlight */
        .dm-card-spotlight {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          pointer-events: none;
          z-index: 1;
          transition: background 0.1s ease;
        }

        /* Card content */
        .dm-card-content {
          position: relative;
          z-index: 2;
          padding: 30px 26px 26px;
          display: flex;
          flex-direction: column;
          height: 100%;
          box-sizing: border-box;
        }

        /* Top row */
        .dm-card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        /* Icon box */
        .dm-icon-box {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: rgba(45,124,255,0.08);
          border: 1px solid rgba(45,124,255,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease, border-color 0.3s ease;
          flex-shrink: 0;
        }
        .dm-card-inner:hover .dm-icon-box {
          background: rgba(45,124,255,0.2);
          border-color: #2D7CFF;
        }

        /* Tag pill */
        .dm-tag-pill {
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #2D7CFF;
          background: rgba(45,124,255,0.1);
          border: 1px solid rgba(45,124,255,0.22);
          border-radius: 100px;
          padding: 4px 12px;
          white-space: nowrap;
        }

        /* Step watermark */
        .dm-step-num {
          font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif;
          font-size: 56px;
          font-weight: 900;
          color: rgba(255,255,255,0.04);
          line-height: 1;
          margin-bottom: -10px;
          user-select: none;
          transition: color 0.3s ease;
          letter-spacing: -2px;
        }
        .dm-card-inner:hover .dm-step-num {
          color: rgba(45,124,255,0.08);
        }

        /* Title */
        .dm-title {
          font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
          font-size: 19px;
          font-weight: 700;
          color: #fff;
          line-height: 1.3;
          margin-bottom: 14px;
        }

        /* Accent line */
        .dm-accent-line {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, #2D7CFF 0%, rgba(45,124,255,0.15) 60%, transparent 100%);
          margin-bottom: 16px;
          border-radius: 2px;
        }

        /* Description */
        .dm-desc {
          font-size: 14.5px;
          line-height: 1.7;
          color: #6c6c76;
          flex-grow: 1;
          transition: color 0.3s ease;
          margin-bottom: 18px;
        }
        .dm-card-inner:hover .dm-desc {
          color: #9898a6;
        }

        /* Arrow */
        .dm-arrow {
          display: flex;
          align-items: center;
          margin-top: auto;
        }
      `}</style>
    </section>
  );
}
