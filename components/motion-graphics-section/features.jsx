"use client";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

/* ─── Data ─────────────────────────────────────────────── */
const services__d = [
  {
    number: "01",
    title: "Explainer Videos",
    tag: "Explainer Content",
    description:
      "We produce animated explainer videos that simplify products, services, and business processes for websites, presentations, and marketing campaigns.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <polygon points="5,3 19,12 5,21" stroke="#2D7CFF" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Motion Graphic Animation",
    tag: "Digital Campaigns",
    description:
      "Our team creates engaging motion graphics for advertisements, social media, promotional videos, and digital campaigns that capture attention.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "3D Motion Graphics",
    tag: "3D Visuals",
    description:
      "We design high-quality 3D motion graphics that add depth and visual impact to product showcases, presentations, and promotional content.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M21 16V8A2 2 0 0 0 19.83 6.29L13.83 2.86A2 2 0 0 0 12.17 2.86L6.17 6.29A2 2 0 0 0 5 8V16A2 2 0 0 0 6.17 17.71L12.17 21.14A2 2 0 0 0 13.83 21.14L19.83 17.71A2 2 0 0 0 21 16Z" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" stroke="#2D7CFF" strokeWidth="2"/>
        <line x1="12" y1="22.08" x2="12" y2="12" stroke="#2D7CFF" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "2D Animation",
    tag: "Brand Storytelling",
    description:
      "Our 2D animation services are ideal for business videos, social media content, training materials, and brand storytelling.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="#2D7CFF" strokeWidth="2"/>
        <path d="M8 21H16M12 17V21" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "05",
    title: "Motion Graphics Services in the USA",
    tag: "US Design Services",
    description:
      "We provide professional motion graphics services in the USA for startups, agencies, small businesses, and established companies looking to create engaging visual content.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#2D7CFF" strokeWidth="2"/>
        <path d="M2 12H22M12 2A15.3 15.3 0 0 1 17 12A15.3 15.3 0 0 1 12 22A15.3 15.3 0 0 1 7 12A15.3 15.3 0 0 1 12 2Z" stroke="#2D7CFF" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    number: "06",
    title: "Visual Content Design",
    tag: "Branded Assets",
    description:
      "Along with animation, we create branded visual content including infographics, presentation graphics, social media visuals, and other marketing assets that maintain a consistent brand identity.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="#2D7CFF" strokeWidth="2"/>
        <circle cx="8.5" cy="8.5" r="1.5" fill="#2D7CFF"/>
        <path d="M21 15L16 10L5 21" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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
          <HeadingTag ck="motion-graphics-section/features:3" tag="h3" className="dm-title">{item.title}</HeadingTag>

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
    { text: ct("motion-graphics-section/features:6", "OUR"), blue: false },
    { text: ct("motion-graphics-section/features:7", "MOTION"), blue: true },
    { text: ct("motion-graphics-section/features:8", "GRAPHICS"), blue: true },
    { text: ct("motion-graphics-section/features:9", "SERVICES"), blue: false },
  ];

  const words = useContentList("motion-graphics-section/features:2", words__d);

  return (
    <HeadingTag
      ck="motion-graphics-section/features:4"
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
  const services = useContentList("motion-graphics-section/features:1", services__d);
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
            "motion-graphics-section/features:5",
            "We create professional motion graphics for businesses of all sizes. Every project is designed to match your brand, audience, and marketing goals."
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
