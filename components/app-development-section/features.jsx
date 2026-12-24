"use client";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

/* ─── Data ─────────────────────────────────────────────── */
const services__d = [
  {
    number: "01",
    title: "iOS App Development",
    tag: "Apple Ecosystem",
    description:
      "iOS app development services in the USA for applications built for iPhone and iPad using Apple development standards.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M18.71 19.5C17.88 20.71 17 21.96 15.66 21.97C14.32 21.98 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 21.97C7.79 22 6.87 20.62 6.04 19.43C4.34 16.97 3.04 12.5 4.8 9.44C5.67 7.93 7.23 6.97 8.94 6.95C10.23 6.93 11.46 7.82 12.25 7.82C13.04 7.82 14.54 6.74 16.1 6.93C16.75 6.96 18.58 7.19 19.74 8.89C19.65 8.95 17.7 10.09 17.72 12.44C17.75 15.24 20.17 16.18 20.21 16.2C20.18 16.29 19.8 17.61 18.71 19.5ZM15.98 4.79C16.66 3.96 17.12 2.8 16.99 1.64C15.99 1.68 14.77 2.31 14.05 3.15C13.41 3.89 12.85 5.08 13 6.22C14.12 6.31 15.29 5.63 15.98 4.79Z" fill="#2D7CFF"/>
      </svg>
    ),
    accent: "rgba(45,124,255,0.15)",
    glowColor: "rgba(45,124,255,0.3)",
  },
  {
    number: "02",
    title: "Android App Development",
    tag: "Material Design",
    description:
      "Android app development services in the USA for mobile applications designed to work across different Android devices and screen sizes.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zm-2.5-10C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-5.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48A5.84 5.84 0 0012 1c-.96 0-1.86.23-2.66.63L7.85.15c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.31 1.31C6.97 3.26 6 5.01 6 7h12c0-1.99-.97-3.75-2.47-4.84zM10 5H9V4h1v1zm5 0h-1V4h1v1z" fill="#2D7CFF"/>
      </svg>
    ),
    accent: "rgba(45,124,255,0.15)",
    glowColor: "rgba(45,124,255,0.3)",
  },
  {
    number: "03",
    title: "Cross-Platform Development",
    tag: "iOS & Android",
    description:
      "Cross-platform app development services in the USA for applications that run on both iOS and Android from a shared development framework.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M4 6H20M4 12H20M4 18H20" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="8" cy="6" r="2.2" fill="#2D7CFF"/>
        <circle cx="16" cy="12" r="2.2" fill="#2D7CFF"/>
        <circle cx="10" cy="18" r="2.2" fill="#2D7CFF"/>
      </svg>
    ),
    accent: "rgba(45,124,255,0.15)",
    glowColor: "rgba(45,124,255,0.3)",
  },
  {
    number: "04",
    title: "Enterprise App Development",
    tag: "Business Scale",
    description:
      "Enterprise app development services in the USA for internal business systems, employee applications, workflow management, and business operations.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M3 21H21M5 21V7L12 3L19 7V21M9 11H15M9 15H15" stroke="#2D7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    accent: "rgba(45,124,255,0.15)",
    glowColor: "rgba(45,124,255,0.3)",
  },
  {
    number: "05",
    title: "UI/UX Development",
    tag: "User Experience",
    description:
      "UI/UX development services in the USA with application interfaces, navigation systems, user flows, and interactive experiences designed for mobile applications.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#2D7CFF" strokeWidth="2"/>
        <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" fill="#2D7CFF"/>
        <circle cx="12" cy="12" r="1.5" fill="white"/>
      </svg>
    ),
    accent: "rgba(45,124,255,0.15)",
    glowColor: "rgba(45,124,255,0.3)",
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
      className="af-card-outer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 900 }}
    >
      <motion.div
        className="af-card-inner"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* Animated border gradient */}
        <div className="af-card-border-glow" />

        {/* Mouse-follow spotlight */}
        <motion.div
          className="af-card-spotlight"
          style={{
            background: isHovered
              ? `radial-gradient(300px circle at ${glowX} ${glowY}, rgba(45,124,255,0.12) 0%, transparent 70%)`
              : "none",
          }}
        />

        {/* Content layer */}
        <div className="af-card-content" style={{ transform: "translateZ(20px)" }}>

          {/* Top row */}
          <div className="af-card-top-row">
            <motion.div
              className="af-icon-box"
              animate={isHovered ? { scale: 1.12, rotate: 6 } : { scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
            >
              {item.icon}
            </motion.div>

            <div className="af-tag-pill">{item.tag}</div>
          </div>

          {/* Step number (watermark) */}
          <div className="af-step-num">{item.number}</div>

          {/* Title */}
          <HeadingTag ck="app-development-section/features:3" tag="h3" className="af-title">{item.title}</HeadingTag>

          {/* Animated accent line */}
          <motion.div
            className="af-accent-line"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.4, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Description */}
          <p className="af-desc">{item.description}</p>

          {/* Bottom arrow */}
          <motion.div
            className="af-arrow"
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
    { text: ct("app-development-section/features:6", "OUR"), blue: false },
    { text: ct("app-development-section/features:7", "APPLICATION"), blue: true },
    { text: ct("app-development-section/features:8", "DEVELOPMENT"), blue: true },
    { text: ct("app-development-section/features:9", "SERVICES"), blue: false },
  ];

  const words = useContentList("app-development-section/features:2", words__d);

  return (
    <HeadingTag
      ck="app-development-section/features:4"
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
  const services = useContentList("app-development-section/features:1", services__d);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const headerInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.05 });

  return (
    <section className="af-section" ref={sectionRef}>

      {/* ── Backgrounds ── */}
      <div className="af-dot-grid" aria-hidden="true" />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="af-particle"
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
        className="af-orb af-orb-1"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="af-orb af-orb-2"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.38, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-[5rem] relative z-10">

        {/* ── Header ── */}
        <div className="af-header">
          <AnimatedHeadline inView={headerInView} />

          <motion.p
            className="af-subtitle"
            initial={{ opacity: 0, y: 22 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >{ct(
            "app-development-section/features:5",
            "Mobile app development services in the USA for iOS, Android, cross-platform, and enterprise applications."
          )}</motion.p>

          {/* Decorative horizontal rule */}
          <motion.div
            className="af-header-rule"
            initial={{ scaleX: 0 }}
            animate={headerInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
          />
        </div>

        {/* ── Cards Grid ── */}
        <motion.div
          ref={gridRef}
          className="af-grid"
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
        .af-section {
          position: relative;
          background: #000;
          color: #fff;
          overflow: hidden;
        }

        /* Dot grid */
        .af-dot-grid {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
          z-index: 0;
        }

        /* Particles */
        .af-particle {
          position: absolute;
          border-radius: 50%;
          background: #2D7CFF;
          pointer-events: none;
          z-index: 1;
        }

        /* Orbs */
        .af-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .af-orb-1 {
          top: -8%;
          left: -8%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(45,124,255,0.2) 0%, transparent 70%);
          filter: blur(100px);
        }
        .af-orb-2 {
          bottom: -5%;
          right: -6%;
          width: 440px;
          height: 440px;
          background: radial-gradient(circle, rgba(45,124,255,0.16) 0%, transparent 70%);
          filter: blur(110px);
        }

        /* Header */
        .af-header {
          margin-bottom: 4rem;
          text-align: center;
        }
        .af-subtitle {
          font-size: 18px;
          line-height: 1.65;
          color: #70707a;
          max-width: 580px;
          margin: 0 auto 2rem;
        }
        .af-header-rule {
          width: 60%;
          height: 1px;
          margin: 0 auto;
          background: linear-gradient(90deg, transparent 0%, #2D7CFF 40%, rgba(45,124,255,0.2) 70%, transparent 100%);
        }

        /* Grid */
        .af-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 1023px) and (min-width: 640px) {
          .af-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .af-grid > :nth-child(5) {
            grid-column: 1 / -1;
            max-width: 450px;
            margin: 0 auto;
          }
        }
        @media (max-width: 639px) {
          .af-grid { grid-template-columns: 1fr; gap: 14px; }
        }

        /* Card outer */
        .af-card-outer {
          height: 100%;
          cursor: default;
        }

        /* Card inner - glass morphism */
        .af-card-inner {
          position: relative;
          height: 100%;
          border-radius: 24px;
          overflow: hidden;
          background: linear-gradient(145deg, #0d0d10 0%, #0a0a0c 100%);
          border: 1px solid rgba(255,255,255,0.07);
          transition: border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .af-card-inner:hover {
          border-color: rgba(45,124,255,0.4);
          box-shadow:
            0 0 0 1px rgba(45,124,255,0.15),
            0 30px 60px -20px rgba(0,0,0,0.85),
            0 0 50px -15px rgba(45,124,255,0.2);
        }

        /* Animated glowing border */
        .af-card-border-glow {
          position: absolute;
          inset: -1px;
          border-radius: 25px;
          background: conic-gradient(from var(--angle, 0deg), transparent 80%, rgba(45,124,255,0.6) 90%, transparent 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
          z-index: 0;
        }
        .af-card-inner:hover .af-card-border-glow {
          opacity: 1;
          animation: af-spin-border 3s linear infinite;
        }
        @keyframes af-spin-border {
          from { --angle: 0deg; }
          to { --angle: 360deg; }
        }
        @property --angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }

        /* Mouse spotlight */
        .af-card-spotlight {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          pointer-events: none;
          z-index: 1;
          transition: background 0.1s ease;
        }

        /* Card content */
        .af-card-content {
          position: relative;
          z-index: 2;
          padding: 30px 26px 26px;
          display: flex;
          flex-direction: column;
          height: 100%;
          box-sizing: border-box;
        }

        /* Top row */
        .af-card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        /* Icon box */
        .af-icon-box {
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
        .af-card-inner:hover .af-icon-box {
          background: rgba(45,124,255,0.2);
          border-color: #2D7CFF;
        }

        /* Tag pill */
        .af-tag-pill {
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
        .af-step-num {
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
        .af-card-inner:hover .af-step-num {
          color: rgba(45,124,255,0.08);
        }

        /* Title */
        .af-title {
          font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
          font-size: 19px;
          font-weight: 700;
          color: #fff;
          line-height: 1.3;
          margin-bottom: 14px;
        }

        /* Accent line */
        .af-accent-line {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, #2D7CFF 0%, rgba(45,124,255,0.15) 60%, transparent 100%);
          margin-bottom: 16px;
          border-radius: 2px;
        }

        /* Description */
        .af-desc {
          font-size: 14.5px;
          line-height: 1.7;
          color: #6c6c76;
          flex-grow: 1;
          transition: color 0.3s ease;
          margin-bottom: 18px;
        }
        .af-card-inner:hover .af-desc {
          color: #9898a6;
        }

        /* Arrow */
        .af-arrow {
          display: flex;
          align-items: center;
          margin-top: auto;
        }
      `}</style>
    </section>
  );
}
