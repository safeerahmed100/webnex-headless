"use client";
import { motion } from "framer-motion";

import { HeadingTag, useCt } from "@/components/content/content-provider";

const steps = [
  {
    number: "01",
    title: "Research & Planning",
    description:
      "We analyze your business objectives, target audience, competitors, and market needs to create an effective e-commerce strategy.",
    color: "#2D7CFF",
  },
  {
    number: "02",
    title: "Interactive Design",
    description:
      "Our team creates engaging designs and prototypes that reflect your brand identity while improving user experience.",
    color: "#2D7CFF",
  },
  {
    number: "03",
    title: "Custom Development",
    description:
      "We develop tailored e-commerce solutions with features such as product filters, multi-vendor systems, memberships, and other custom functionalities.",
    color: "#2D7CFF",
  },
  {
    number: "04",
    title: "Testing & Quality Assurance",
    description:
      "We carefully test your platform’s speed, security, functionality, and performance to ensure a seamless experience.",
    color: "#2D7CFF",
  },
  {
    number: "05",
    title: "Launch & Optimization",
    description:
      "After launch, we continue monitoring and improving your store to support long-term growth and better results.",
    color: "#2D7CFF",
  },
];

/* ── Premium CSS ── */
const timelineCSS = `
  .ecom-pw-section {
    --pw-bg: #000000;
    position: relative;
    background: var(--pw-bg);
    color: #fff;
    overflow: hidden;
    padding: 5rem 0;
  }

  /* ── Atmosphere ── */
  .ecom-pw-section::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 35% at 50% 0%, rgba(45,124,255,0.08) 0%, transparent 60%),
      radial-gradient(ellipse 50% 40% at 80% 100%, rgba(45,124,255,0.05) 0%, transparent 60%);
    pointer-events: none;
  }

  /* ── Header ── */
  .ecom-pw-header {
    text-align: center;
    max-width: 760px;
    margin: 0 auto 5rem;
    padding: 0 1.5rem;
    position: relative;
    z-index: 2;
  }
  .ecom-pw-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 18px;
    border-radius: 100px;
    border: 1px solid rgba(45,124,255,0.2);
    background: rgba(45,124,255,0.06);
    margin-bottom: 2rem;
  }
  .ecom-pw-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #2D7CFF;
    animation: ecom-pw-pulse 2s ease-in-out infinite;
  }
  @keyframes ecom-pw-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.7); }
  }
  .ecom-pw-badge span {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.25em;
    color: #2D7CFF;
  }
  .ecom-pw-title {
    font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, system-ui, sans-serif;
    font-size: clamp(36px, 5.5vw, 72px);
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: -2px;
    line-height: 1.05;
    margin-bottom: 1.5rem;
  }
  .ecom-pw-title-gradient {
    background: linear-gradient(120deg, #2D7CFF 0%, #5B9FFF 50%, #2D7CFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .ecom-pw-subtitle {
    color: #a0a0ab;
    font-size: 16px;
    line-height: 1.8;
    max-width: 580px;
    margin: 0 auto;
  }

  /* ── Timeline layout ── */
  .ecom-pw-timeline {
    position: relative;
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 1.5rem;
    z-index: 2;
  }

  /* Vertical line */
  .ecom-pw-timeline-line {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    transform: translateX(-50%);
    background: linear-gradient(
      180deg,
      transparent 0%,
      rgba(45,124,255,0.5) 10%,
      rgba(45,124,255,0.35) 50%,
      rgba(45,124,255,0.2) 90%,
      transparent 100%
    );
  }
  .ecom-pw-timeline-line::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 40px;
    transform: translateX(-50%);
    background: linear-gradient(
      180deg,
      transparent 0%,
      rgba(45,124,255,0.06) 20%,
      rgba(45,124,255,0.04) 80%,
      transparent 100%
    );
    filter: blur(15px);
  }

  /* Step row */
  .ecom-pw-step-row {
    display: grid;
    grid-template-columns: 1fr 80px 1fr;
    align-items: center;
    position: relative;
    margin-bottom: 4rem;
  }
  .ecom-pw-step-row:last-child {
    margin-bottom: 0;
  }

  /* Alternating layout */
  .ecom-pw-step-row:nth-child(odd) .ecom-pw-card-area { grid-column: 1; grid-row: 1; text-align: right; }
  .ecom-pw-step-row:nth-child(odd) .ecom-pw-node-area { grid-column: 2; grid-row: 1; }
  .ecom-pw-step-row:nth-child(odd) .ecom-pw-empty-area { grid-column: 3; grid-row: 1; }

  .ecom-pw-step-row:nth-child(even) .ecom-pw-empty-area { grid-column: 1; grid-row: 1; }
  .ecom-pw-step-row:nth-child(even) .ecom-pw-node-area { grid-column: 2; grid-row: 1; }
  .ecom-pw-step-row:nth-child(even) .ecom-pw-card-area { grid-column: 3; grid-row: 1; text-align: left; }

  /* ── Timeline node ── */
  .ecom-pw-node-area {
    display: flex;
    justify-content: center;
    position: relative;
    z-index: 3;
  }
  .ecom-pw-node {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    cursor: default;
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .ecom-pw-node:hover {
    transform: scale(1.15);
  }
  .ecom-pw-node-inner {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0a0a14;
    position: relative;
    z-index: 2;
    font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif;
    font-size: 14px;
    font-weight: 700;
    transition: all 0.4s ease;
  }

  /* ── Card ── */
  .ecom-pw-card {
    position: relative;
    border-radius: 20px;
    padding: 2px;
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .ecom-pw-card:hover {
    transform: translateY(-4px);
  }
  .ecom-pw-card-inner {
    border-radius: 18px;
    padding: 28px 32px;
    background: linear-gradient(160deg, #0c0c1a 0%, #070710 100%);
    position: relative;
    overflow: hidden;
  }
  .ecom-pw-card-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-weight: 700;
    margin-bottom: 14px;
    font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif;
  }
  .ecom-pw-card-tag-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
  }
  .ecom-pw-card-title {
    font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, system-ui, sans-serif;
    font-size: clamp(24px, 3vw, 32px);
    font-weight: 700;
    color: #fff;
    letter-spacing: -0.5px;
    line-height: 1.15;
    margin-bottom: 12px;
  }
  .ecom-pw-card-desc {
    font-size: 15px;
    line-height: 1.75;
    color: #888;
    transition: color 0.4s ease;
  }
  .ecom-pw-card:hover .ecom-pw-card-desc {
    color: #b0b0bc;
  }

  /* ── Connector horizontal line ── */
  .ecom-pw-connector {
    position: absolute;
    top: 50%;
    height: 1px;
    width: 40px;
    transform: translateY(-50%);
    z-index: 1;
  }
  .ecom-pw-step-row:nth-child(odd) .ecom-pw-connector {
    right: -40px;
  }
  .ecom-pw-step-row:nth-child(even) .ecom-pw-connector {
    left: -40px;
  }

  /* ── MOBILE ── */
  @media (max-width: 768px) {
    .ecom-pw-section { padding: 4rem 0; }
    .ecom-pw-header { margin-bottom: 3.5rem; }
    .ecom-pw-subtitle { font-size: 14px; }
    .ecom-pw-timeline-line {
      left: 28px;
      transform: none;
    }
    .ecom-pw-step-row {
      display: flex;
      gap: 20px;
      align-items: flex-start;
      margin-bottom: 2.5rem;
      padding-left: 0;
    }
    .ecom-pw-node-area {
      flex-shrink: 0;
      width: 56px;
    }
    .ecom-pw-card-area {
      flex: 1;
      text-align: left !important;
    }
    .ecom-pw-empty-area { display: none; }
    .ecom-pw-connector { display: none; }
    .ecom-pw-card-inner { padding: 20px 24px; }
  }
`;

export function ProcessWorkflow() {
  const ct = useCt();
  return (
    <>
      <style>{timelineCSS}</style>
      <section className="ecom-pw-section">
        {/* ── Header ── */}
        <div className="ecom-pw-header">
          <motion.div
            className="ecom-pw-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="ecom-pw-badge-dot" />
            <span>{ct("ecommerce-section/process-workflow:1", "Step-By-Step Workflow")}</span>
          </motion.div>

          <HeadingTag
            ck="ecommerce-section/process-workflow:2"
            tag="h2"
            animated
            className="ecom-pw-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}>{ct("ecommerce-section/process-workflow:3", "Our ")}<span className="ecom-pw-title-gradient">{ct("ecommerce-section/process-workflow:4", "E-Commerce")}</span>
            <br />{ct("ecommerce-section/process-workflow:5", "Development Strategy")}</HeadingTag>

          <motion.p
            className="ecom-pw-subtitle"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >{ct(
            "ecommerce-section/process-workflow:6",
            "At Webnex Designs, we follow a structured approach to create e-commerce platforms that are reliable, user friendly, and designed for growth."
          )}</motion.p>
        </div>

        {/* ── Timeline ── */}
        <div className="ecom-pw-timeline">
          {/* Vertical glowing line */}
          <div className="ecom-pw-timeline-line" aria-hidden="true" />

          {steps.map((step, index) => {
            const isOdd = index % 2 === 0;
            return (
              <motion.div
                key={step.number}
                className="ecom-pw-step-row"
                initial={{
                  opacity: 0,
                  x: isOdd ? -50 : 50,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Card area */}
                <div className="ecom-pw-card-area">
                  <div
                    className="ecom-pw-card"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}30 0%, transparent 40%, ${step.color}15 100%)`,
                    }}
                  >
                    {/* Horizontal connector */}
                    <div
                      className="ecom-pw-connector"
                      style={{
                        background: `linear-gradient(${isOdd ? "90deg" : "270deg"}, ${step.color}50, transparent)`,
                      }}
                    />
                    <div className="ecom-pw-card-inner">
                      <div
                        className="ecom-pw-card-tag"
                        style={{ color: step.color }}
                      >
                        <div
                          className="ecom-pw-card-tag-dot"
                          style={{ background: step.color }}
                        />{ct("ecommerce-section/process-workflow:7", "Step ")}{step.number}
                      </div>

                      <HeadingTag
                        ck="ecommerce-section/process-workflow:8"
                        tag="h3"
                        className="ecom-pw-card-title">{step.title}</HeadingTag>
                      <p className="ecom-pw-card-desc">{step.description}</p>
                    </div>
                  </div>
                </div>

                {/* Timeline node */}
                <div className="ecom-pw-node-area">
                  <div className="ecom-pw-node">
                    <div
                      className="ecom-pw-node-inner"
                      style={{
                        border: `2px solid ${step.color}`,
                        color: step.color,
                      }}
                    >
                      {step.number}
                    </div>
                    {/* Gradient ring */}
                    <div
                      style={{
                        position: "absolute",
                        inset: -3,
                        borderRadius: "50%",
                        background: `linear-gradient(135deg, ${step.color}, ${step.color}40)`,
                        zIndex: 1,
                      }}
                    />
                    {/* Hover glow */}
                    <div
                      style={{
                        position: "absolute",
                        inset: -14,
                        borderRadius: "50%",
                        background: step.color,
                        filter: "blur(14px)",
                        opacity: 0.15,
                        zIndex: 0,
                      }}
                    />
                  </div>
                </div>

                {/* Empty side */}
                <div className="ecom-pw-empty-area" />
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
