"use client";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

/* ─── Data ─────────────────────────────────────────────── */
const services__d = [
  {
    number: "01",
    title: "Website Copywriting",
    tag: "Website Content",
    description:
      "Webnex Designs creates website content that clearly explains your services, brand message, and business information. We focus on organizing content in a way that makes your website easy to understand.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 2V8H20"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 13H8M16 17H8M10 9H8"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "SEO Copywriting",
    tag: "SEO Strategy",
    description:
      "Our SEO copywriting services in the USA include creating structured content with relevant keywords while keeping the message natural, clear, and useful for readers.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="8" stroke="#2D7CFF" strokeWidth="2" />
        <path
          d="M21 21L16.65 16.65"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M11 7V11L14 13"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Blog & Article Writing",
    tag: "Editorial & Blogs",
    description:
      "We write informative blogs and articles that share knowledge, explain topics related to your industry, and maintain a consistent brand voice.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 7H17M7 12H17M7 17H13"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Marketing Content Writing",
    tag: "Promotional Copy",
    description:
      "We create written content for landing pages, emails, product descriptions, and promotional materials that communicate your message clearly.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M18 8C19.6569 8 21 6.65685 21 5C21 3.34315 19.6569 2 18 2C16.3431 2 15 3.34315 15 5C15 6.65685 16.3431 8 18 8Z"
          stroke="#2D7CFF"
          strokeWidth="2"
        />
        <path
          d="M6 15C7.65685 15 9 13.6569 9 12C9 10.3431 7.65685 9 6 9C4.34315 9 3 10.3431 3 12C3 13.6569 4.34315 15 6 15Z"
          stroke="#2D7CFF"
          strokeWidth="2"
        />
        <path
          d="M18 22C19.6569 22 21 20.6569 21 19C21 17.3431 19.6569 16 18 16C16.3431 16 15 17.3431 15 19C15 20.6569 16.3431 22 18 22Z"
          stroke="#2D7CFF"
          strokeWidth="2"
        />
        <path
          d="M8.59 13.51L15.42 17.49M15.41 6.51L8.59 10.49"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Business Content Writing",
    tag: "Corporate Copy",
    description:
      "Webnex Designs provides content writing services for businesses that need professional, organized, and brand-focused content for different digital platforms.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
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
        <div
          className="dm-card-content"
          style={{ transform: "translateZ(20px)" }}
        >
          {/* Top row */}
          <div className="dm-card-top-row">
            <motion.div
              className="dm-icon-box"
              animate={
                isHovered ? { scale: 1.12, rotate: 6 } : { scale: 1, rotate: 0 }
              }
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
            >
              {item.icon}
            </motion.div>

            <div className="dm-tag-pill">{item.tag}</div>
          </div>

          {/* Step number (watermark) */}
          <div className="dm-step-num">{item.number}</div>

          {/* Title */}
          <HeadingTag ck="copywriting-section/features:3" tag="h3" className="dm-title">{item.title}</HeadingTag>

          {/* Animated accent line */}
          <motion.div
            className="dm-accent-line"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1 + 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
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
              <path
                d="M5 12H19M12 5L19 12L12 19"
                stroke="#2D7CFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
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
    { text: ct("copywriting-section/features:6", "COPYWRITING"), blue: true },
    { text: ct("copywriting-section/features:7", "SERVICES"), blue: true },
    { text: ct("copywriting-section/features:8", "WE"), blue: false },
    { text: ct("copywriting-section/features:9", "OFFER"), blue: false },
  ];

  const words = useContentList("copywriting-section/features:2", words__d);

  return (
    <HeadingTag
      ck="copywriting-section/features:4"
      tag="h2"
      className="uppercase leading-[1.1] mb-5"
      style={{
        fontFamily:
          "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        fontSize: "clamp(32px, 5vw, 64px)",
      }}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{
            duration: 0.6,
            delay: i * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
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
  const services = useContentList("copywriting-section/features:1", services__d);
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
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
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
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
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
            transition={{
              duration: 0.65,
              delay: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >{ct(
            "copywriting-section/features:5",
            "Webnex Designs provides content writing services for businesses that need professional, organized, and brand-focused content for different digital platforms."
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
          background-image: radial-gradient(
            rgba(255, 255, 255, 0.045) 1px,
            transparent 1px
          );
          background-size: 28px 28px;
          pointer-events: none;
          z-index: 0;
        }

        /* Particles */
        .dm-particle {
          position: absolute;
          border-radius: 50%;
          background: #2d7cff;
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
          background: radial-gradient(
            circle,
            rgba(45, 124, 255, 0.2) 0%,
            transparent 70%
          );
          filter: blur(100px);
        }
        .dm-orb-2 {
          bottom: -5%;
          right: -6%;
          width: 440px;
          height: 440px;
          background: radial-gradient(
            circle,
            rgba(45, 124, 255, 0.16) 0%,
            transparent 70%
          );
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
          background: linear-gradient(
            90deg,
            transparent 0%,
            #2d7cff 40%,
            rgba(45, 124, 255, 0.2) 70%,
            transparent 100%
          );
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
          .dm-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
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
          border: 1px solid rgba(255, 255, 255, 0.07);
          transition:
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }
        .dm-card-inner:hover {
          border-color: rgba(45, 124, 255, 0.4);
          box-shadow:
            0 0 0 1px rgba(45, 124, 255, 0.15),
            0 30px 60px -20px rgba(0, 0, 0, 0.85),
            0 0 50px -15px rgba(45, 124, 255, 0.2);
        }

        /* Animated glowing border */
        .dm-card-border-glow {
          position: absolute;
          inset: -1px;
          border-radius: 25px;
          background: conic-gradient(
            from var(--dm-angle, 0deg),
            transparent 80%,
            rgba(45, 124, 255, 0.6) 90%,
            transparent 100%
          );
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
          from {
            --dm-angle: 0deg;
          }
          to {
            --dm-angle: 360deg;
          }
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
          background: rgba(45, 124, 255, 0.08);
          border: 1px solid rgba(45, 124, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          transition:
            background 0.3s ease,
            border-color 0.3s ease;
          flex-shrink: 0;
        }
        .dm-card-inner:hover .dm-icon-box {
          background: rgba(45, 124, 255, 0.2);
          border-color: #2d7cff;
        }

        /* Tag pill */
        .dm-tag-pill {
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #2d7cff;
          background: rgba(45, 124, 255, 0.1);
          border: 1px solid rgba(45, 124, 255, 0.22);
          border-radius: 100px;
          padding: 4px 12px;
          white-space: nowrap;
        }

        /* Step watermark */
        .dm-step-num {
          font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif;
          font-size: 56px;
          font-weight: 900;
          color: rgba(255, 255, 255, 0.04);
          line-height: 1;
          margin-bottom: -10px;
          user-select: none;
          transition: color 0.3s ease;
          letter-spacing: -2px;
        }
        .dm-card-inner:hover .dm-step-num {
          color: rgba(45, 124, 255, 0.08);
        }

        /* Title */
        .dm-title {
          font-family:
            Boldonse, BoldonseMatch, BoldonseMatchRoboto,
            system-ui,
            -apple-system,
            Segoe UI,
            Roboto,
            sans-serif;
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
          background: linear-gradient(
            90deg,
            #2d7cff 0%,
            rgba(45, 124, 255, 0.15) 60%,
            transparent 100%
          );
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
