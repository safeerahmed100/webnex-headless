"use client";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

/* ─── Data (original content preserved) ─────────────────── */
const solutions__d = [
  {
    number: "01",
    title: "iOS App Design Services",
    tag: "Apple Platform",
    description:
      "iOS app design services in the USA with layouts, screen designs, navigation, and UI elements created for iPhone and iPad applications.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M17 2H7C5.89543 2 5 2.89543 5 4V20C5 21.1046 5.89543 22 7 22H17C18.1046 22 19 21.1046 19 20V4C19 2.89543 18.1046 2 17 2Z" stroke="#2D7CFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 18H12.01" stroke="#2D7CFF" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M9 6H15" stroke="#2D7CFF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Android App Design Services",
    tag: "Material Design",
    description:
      "Android app design services in the USA with responsive layouts, Material Design principles, and screen designs for different Android devices.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M5 16V10C5 6.13401 8.13401 3 12 3C15.866 3 19 6.13401 19 10V16" stroke="#2D7CFF" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M3 13H5V18H3C2.44772 18 2 17.5523 2 17V14C2 13.4477 2.44772 13 3 13Z" stroke="#2D7CFF" strokeWidth="1.5"/>
        <path d="M19 13H21C21.5523 13 22 13.4477 22 14V17C22 17.5523 21.5523 18 21 18H19V13Z" stroke="#2D7CFF" strokeWidth="1.5"/>
        <path d="M5 18V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V18" stroke="#2D7CFF" strokeWidth="1.5"/>
        <circle cx="9" cy="7" r="0.75" fill="#2D7CFF"/>
        <circle cx="15" cy="7" r="0.75" fill="#2D7CFF"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Mobile App UI/UX Design Services",
    tag: "UX Strategy",
    description:
      "Mobile app UI/UX design services in the USA including user interface design, user experience design, user flows, wireframes, and screen planning.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="#2D7CFF" strokeWidth="1.5"/>
        <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="#2D7CFF" strokeWidth="1.5"/>
        <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="#2D7CFF" strokeWidth="1.5"/>
        <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="#2D7CFF" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "Prototype Design Services",
    tag: "Interactive Flow",
    description:
      "Prototype design services in the USA with interactive prototypes, clickable screens, and app flow previews before the development stage.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#2D7CFF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="#2D7CFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="#2D7CFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "05",
    title: "Custom UI/UX Design Services",
    tag: "Tailored Design",
    description:
      "Custom UI/UX design services in the USA for business apps, eCommerce apps, service platforms, booking apps, educational apps, healthcare apps, and other custom mobile applications.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#2D7CFF" strokeWidth="1.5"/>
        <path d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.258 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1235 4.47575 19.976 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.21071 11.0409 1.58579 10.6658C1.96086 10.2907 2.46957 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.31074 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.87653 4.69632 4.02405 4.47575 4.21 4.29C4.39575 4.10405 4.61632 3.95653 4.85912 3.85588C5.10192 3.75523 5.36217 3.70343 5.625 3.70343C5.88783 3.70343 6.14808 3.75523 6.39088 3.85588C6.63368 3.95653 6.85425 4.10405 7.04 4.29L7.1 4.35C7.33568 4.58054 7.63502 4.73519 7.95941 4.794C8.28381 4.85282 8.61838 4.81312 8.92 4.68H9C9.29577 4.55324 9.54802 4.34276 9.72569 4.07447C9.90337 3.80618 9.99872 3.49179 10 3.17V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z" stroke="#2D7CFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

/* ─── Floating particles ─────────────────────────────────── */
const particles = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 10 + 8,
  delay: Math.random() * 5,
}));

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
    x.set(e.clientX - (rect.left + rect.width / 2));
    y.set(e.clientY - (rect.top + rect.height / 2));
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
      transition: { duration: 0.7, delay: index * 0.11, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={cardVariant}
      className="ds-card-outer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 900 }}
    >
      <motion.div
        className="ds-card-inner"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* Spinning conic border glow */}
        <div className="ds-card-border-glow" />

        {/* Mouse-follow spotlight */}
        <motion.div
          className="ds-card-spotlight"
          style={{
            background: isHovered
              ? `radial-gradient(300px circle at ${glowX} ${glowY}, rgba(45,124,255,0.12) 0%, transparent 70%)`
              : "none",
          }}
        />

        {/* Content */}
        <div className="ds-card-content" style={{ transform: "translateZ(20px)" }}>
          {/* Top row: icon + tag */}
          <div className="ds-card-top-row">
            <motion.div
              className="ds-icon-box"
              animate={isHovered ? { scale: 1.12, rotate: 6 } : { scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
            >
              {item.icon}
            </motion.div>
            <div className="ds-tag-pill">{item.tag}</div>
          </div>

          {/* Watermark step number */}
          <div className="ds-step-num">{item.number}</div>

          {/* Title */}
          <HeadingTag ck="app-design-section/design-solutions:3" tag="h3" className="ds-title">{item.title}</HeadingTag>

          {/* Animated accent line */}
          <motion.div
            className="ds-accent-line"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.4, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Description */}
          <p className="ds-desc">{item.description}</p>

          {/* Arrow */}
          <motion.div
            className="ds-arrow"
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

/* ─── Animated headline ──────────────────────────────────── */
function AnimatedHeadline({ inView }) {
  const ct = useCt();
  const words__d = [
    { text: ct("app-design-section/design-solutions:6", "MOBILE"), blue: false },
    { text: ct("app-design-section/design-solutions:7", "APP"), blue: false },
    { text: ct("app-design-section/design-solutions:8", "DESIGN"), blue: true },
    { text: ct("app-design-section/design-solutions:9", "SOLUTIONS"), blue: true },
    { text: ct("app-design-section/design-solutions:10", "WE"), blue: false },
    { text: ct("app-design-section/design-solutions:11", "OFFER"), blue: false },
  ];

  const words = useContentList("app-design-section/design-solutions:2", words__d);

  return (
    <HeadingTag
      ck="app-design-section/design-solutions:4"
      tag="h2"
      className="uppercase leading-[1.1] mb-5"
      style={{
        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        fontSize: "clamp(30px, 4.5vw, 60px)",
      }}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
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

/* ─── Main Export ────────────────────────────────────────── */
export function DesignSolutions() {
  const ct = useCt();
  const solutions = useContentList("app-design-section/design-solutions:1", solutions__d);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const headerInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.05 });

  return (
    <section className="ds-section" ref={sectionRef}>

      {/* Backgrounds */}
      <div className="ds-dot-grid" aria-hidden="true" />

      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="ds-particle"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -40, 0], opacity: [0, 0.6, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          aria-hidden="true"
        />
      ))}

      <motion.div
        className="ds-orb ds-orb-1"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="ds-orb ds-orb-2"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.38, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-[5rem] relative z-10">

        {/* Header */}
        <div className="ds-header">
          <AnimatedHeadline inView={headerInView} />

          <motion.p
            className="ds-subtitle"
            initial={{ opacity: 0, y: 22 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >{ct(
            "app-design-section/design-solutions:5",
            "Comprehensive design services tailored to bring your mobile app vision to life with precision and excellence."
          )}</motion.p>

          <motion.div
            className="ds-header-rule"
            initial={{ scaleX: 0 }}
            animate={headerInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0.5 }}
          />
        </div>

        {/* Grid */}
        <motion.div
          ref={gridRef}
          className="ds-grid"
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: {} }}
        >
          {solutions.map((item, idx) => (
            <TiltCard key={idx} item={item} index={idx} />
          ))}
        </motion.div>
      </div>

      {/* Styles */}
      <style jsx global>{`
        .ds-section {
          position: relative;
          background: #000;
          color: #fff;
          overflow: hidden;
        }

        .ds-dot-grid {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
          z-index: 0;
        }

        .ds-particle {
          position: absolute;
          border-radius: 50%;
          background: #2D7CFF;
          pointer-events: none;
          z-index: 1;
        }

        .ds-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .ds-orb-1 {
          top: -8%;
          left: -8%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(45,124,255,0.2) 0%, transparent 70%);
          filter: blur(100px);
        }
        .ds-orb-2 {
          bottom: -5%;
          right: -6%;
          width: 440px;
          height: 440px;
          background: radial-gradient(circle, rgba(45,124,255,0.16) 0%, transparent 70%);
          filter: blur(110px);
        }

        /* Header */
        .ds-header {
          margin-bottom: 4rem;
          text-align: center;
        }
        .ds-subtitle {
          font-size: 18px;
          line-height: 1.65;
          color: #70707a;
          max-width: 580px;
          margin: 0 auto 2rem;
        }
        .ds-header-rule {
          width: 60%;
          height: 1px;
          margin: 0 auto;
          background: linear-gradient(90deg, transparent 0%, #2D7CFF 40%, rgba(45,124,255,0.2) 70%, transparent 100%);
        }

        /* Grid */
        .ds-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 1023px) and (min-width: 640px) {
          .ds-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .ds-grid > :nth-child(5) {
            grid-column: 1 / -1;
            max-width: 450px;
            margin: 0 auto;
          }
        }
        @media (max-width: 639px) {
          .ds-grid { grid-template-columns: 1fr; gap: 14px; }
        }

        /* Card outer */
        .ds-card-outer {
          height: 100%;
          cursor: default;
        }

        /* Card inner */
        .ds-card-inner {
          position: relative;
          height: 100%;
          border-radius: 24px;
          overflow: hidden;
          background: linear-gradient(145deg, #0d0d10 0%, #0a0a0c 100%);
          border: 1px solid rgba(255,255,255,0.07);
          transition: border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .ds-card-inner:hover {
          border-color: rgba(45,124,255,0.4);
          box-shadow:
            0 0 0 1px rgba(45,124,255,0.15),
            0 30px 60px -20px rgba(0,0,0,0.85),
            0 0 50px -15px rgba(45,124,255,0.2);
        }

        /* Spinning conic border */
        .ds-card-border-glow {
          position: absolute;
          inset: -1px;
          border-radius: 25px;
          background: conic-gradient(from var(--ds-angle, 0deg), transparent 80%, rgba(45,124,255,0.6) 90%, transparent 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
          z-index: 0;
        }
        .ds-card-inner:hover .ds-card-border-glow {
          opacity: 1;
          animation: ds-spin-border 3s linear infinite;
        }
        @keyframes ds-spin-border {
          from { --ds-angle: 0deg; }
          to   { --ds-angle: 360deg; }
        }
        @property --ds-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }

        /* Mouse spotlight */
        .ds-card-spotlight {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          pointer-events: none;
          z-index: 1;
          transition: background 0.1s ease;
        }

        /* Card content */
        .ds-card-content {
          position: relative;
          z-index: 2;
          padding: 30px 26px 26px;
          display: flex;
          flex-direction: column;
          height: 100%;
          box-sizing: border-box;
        }

        /* Top row */
        .ds-card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        /* Icon box */
        .ds-icon-box {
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
        .ds-card-inner:hover .ds-icon-box {
          background: rgba(45,124,255,0.2);
          border-color: #2D7CFF;
        }

        /* Tag pill */
        .ds-tag-pill {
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
        .ds-step-num {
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
        .ds-card-inner:hover .ds-step-num {
          color: rgba(45,124,255,0.08);
        }

        /* Title */
        .ds-title {
          font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
          font-size: 19px;
          font-weight: 700;
          color: #fff;
          line-height: 1.3;
          margin-bottom: 14px;
        }

        /* Accent line */
        .ds-accent-line {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, #2D7CFF 0%, rgba(45,124,255,0.15) 60%, transparent 100%);
          margin-bottom: 16px;
          border-radius: 2px;
        }

        /* Description */
        .ds-desc {
          font-size: 14.5px;
          line-height: 1.7;
          color: #6c6c76;
          flex-grow: 1;
          transition: color 0.3s ease;
          margin-bottom: 18px;
        }
        .ds-card-inner:hover .ds-desc {
          color: #9898a6;
        }

        /* Arrow */
        .ds-arrow {
          display: flex;
          align-items: center;
          margin-top: auto;
        }
      `}</style>
    </section>
  );
}
