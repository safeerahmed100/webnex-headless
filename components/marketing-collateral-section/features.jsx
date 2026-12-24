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
    title: "Print Marketing Collateral",
    tag: "Print Design",
    description:
      "We design print materials such as business cards, flyers, brochures, and promotional pieces with attention to layout, typography, and brand consistency. Each design is created to present information in a clear and organized way.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M6 9V2H18V9"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 18H4C2.89543 18 2 17.1046 2 16V11C2 9.89543 2.89543 9 4 9H20C21.1046 9 22 9.89543 22 11V16C22 17.1046 21.1046 18 20 18H18"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 14H6V22H18V14Z"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Flyer Design",
    tag: "Promotional Flyers",
    description:
      "Our flyer designs focus on balancing visuals and information to create a clear communication piece for events, announcements, campaigns, and promotions.",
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
    number: "03",
    title: "Brochure Design",
    tag: "Corporate Layouts",
    description:
      "We create brochure designs that organize your business information through thoughtful layouts, engaging visuals, and a structure that matches your brand style.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20V2H6.5C5.83696 2 5.20107 2.26339 4.73223 2.73223C4.26339 3.20107 4 3.83696 4 4.5V19.5Z"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 19.5C4 20.163 4.26339 20.7989 4.73223 21.2678C5.20107 21.7366 5.83696 22 6.5 22H20V17"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Business Marketing Materials",
    tag: "Brand Touchpoints",
    description:
      "From presentations and catalogs to reports and corporate documents, we design materials that maintain a consistent visual identity across different business touchpoints.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect
          x="2"
          y="7"
          width="20"
          height="14"
          rx="2"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Digital Assets & Graphic Design",
    tag: "Digital Graphics",
    description:
      "Webnex Designs develops digital graphics for websites, social media, campaigns, and online platforms while keeping your brand visuals connected and recognizable.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect
          x="2"
          y="3"
          width="20"
          height="14"
          rx="2"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 21H16M12 17V21"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Complete Design Support",
    tag: "Unified Branding",
    description:
      "Our marketing collateral design services bring together print and digital design elements to create a unified brand experience across all communication materials.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
          stroke="#2D7CFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 6V12L16 14"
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
          <HeadingTag
            ck="marketing-collateral-section/features:3"
            tag="h3"
            className="dm-title">{item.title}</HeadingTag>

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
    { text: ct("marketing-collateral-section/features:6", "OUR"), blue: false },
    { text: ct("marketing-collateral-section/features:7", "MARKETING"), blue: true },
    { text: ct("marketing-collateral-section/features:8", "COLLATERAL"), blue: true },
    { text: ct("marketing-collateral-section/features:9", "DESIGN"), blue: false },
    { text: ct("marketing-collateral-section/features:10", "SERVICES"), blue: false },
  ];

  const words = useContentList("marketing-collateral-section/features:2", words__d);

  return (
    <HeadingTag
      ck="marketing-collateral-section/features:4"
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
  const services = useContentList("marketing-collateral-section/features:1", services__d);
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
            "marketing-collateral-section/features:5",
            "Webnex Designs creates marketing collateral that supports your brand communication across print and digital platforms. Our design approach focuses on maintaining visual consistency, clear presentation, and alignment with your brand identity."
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
          max-width: 800px;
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
