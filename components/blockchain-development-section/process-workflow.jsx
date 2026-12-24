"use client";
import { motion } from "framer-motion";

import { HeadingTag, useCt } from "@/components/content/content-provider";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Every project begins by understanding your business objectives, blockchain requirements, and project scope.",
    color: "#2D7CFF",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "The blockchain architecture, workflows, smart contracts, and technical requirements are planned before development begins.",
    color: "#2D7CFF",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Our team develops blockchain applications, smart contracts, and supporting systems using modern blockchain technologies.",
    color: "#2D7CFF",
  },
  {
    number: "04",
    title: "Testing",
    description:
      "Every blockchain solution is tested for functionality, security, performance, and reliability before deployment.",
    color: "#2D7CFF",
  },
  {
    number: "05",
    title: "Deployment",
    description:
      "After approval, the blockchain solution is deployed and configured for production use.",
    color: "#2D7CFF",
  },
  {
    number: "06",
    title: "Support",
    description:
      "Ongoing maintenance, updates, monitoring, and improvements help keep the blockchain environment operating efficiently.",
    color: "#2D7CFF",
  },
];

/* ── Premium CSS ── */
const timelineCSS = `
  .pw-section {
    --pw-bg: #000000;
    position: relative;
    background: var(--pw-bg);
    color: #fff;
    overflow: hidden;
    padding: 5rem 0;
  }

  /* ── Atmosphere ── */
  .pw-section::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 35% at 50% 0%, rgba(45,124,255,0.08) 0%, transparent 60%),
      radial-gradient(ellipse 50% 40% at 80% 100%, rgba(45,124,255,0.05) 0%, transparent 60%);
    pointer-events: none;
  }

  /* ── Header ── */
  .pw-header {
    text-align: center;
    max-width: 760px;
    margin: 0 auto 5rem;
    padding: 0 1.5rem;
    position: relative;
    z-index: 2;
  }
  .pw-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 18px;
    border-radius: 100px;
    border: 1px solid rgba(45,124,255,0.2);
    background: rgba(45,124,255,0.06);
    margin-bottom: 2rem;
  }
  .pw-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #2D7CFF;
    animation: pw-pulse 2s ease-in-out infinite;
  }
  @keyframes pw-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.7); }
  }
  .pw-badge span {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.25em;
    color: #2D7CFF;
  }
  .pw-title {
    font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, system-ui, sans-serif;
    font-size: clamp(36px, 5.5vw, 72px);
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: -2px;
    line-height: 1.05;
    margin-bottom: 1.5rem;
  }
  .pw-title-gradient {
    background: linear-gradient(120deg, #2D7CFF 0%, #2D7CFF 50%, #2D7CFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .pw-subtitle {
    color: #a0a0ab;
    font-size: 16px;
    line-height: 1.8;
    max-width: 580px;
    margin: 0 auto;
  }

  /* ── Timeline layout ── */
  .pw-timeline {
    position: relative;
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 1.5rem;
    z-index: 2;
  }

  /* Vertical line */
  .pw-timeline-line {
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
  .pw-timeline-line::after {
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
  .pw-step-row {
    display: grid;
    grid-template-columns: 1fr 80px 1fr;
    align-items: center;
    position: relative;
    margin-bottom: 4rem;
  }
  .pw-step-row:last-child {
    margin-bottom: 0;
  }

  /* Alternating layout */
  .pw-step-row:nth-child(odd) .pw-card-area { grid-column: 1; grid-row: 1; text-align: right; }
  .pw-step-row:nth-child(odd) .pw-node-area { grid-column: 2; grid-row: 1; }
  .pw-step-row:nth-child(odd) .pw-empty-area { grid-column: 3; grid-row: 1; }

  .pw-step-row:nth-child(even) .pw-empty-area { grid-column: 1; grid-row: 1; }
  .pw-step-row:nth-child(even) .pw-node-area { grid-column: 2; grid-row: 1; }
  .pw-step-row:nth-child(even) .pw-card-area { grid-column: 3; grid-row: 1; text-align: left; }

  /* ── Timeline node ── */
  .pw-node-area {
    display: flex;
    justify-content: center;
    position: relative;
    z-index: 3;
  }
  .pw-node {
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
  .pw-node:hover {
    transform: scale(1.15);
  }
  .pw-node-inner {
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
  .pw-node::before {
    content: "";
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    z-index: 1;
  }
  .pw-node::after {
    content: "";
    position: absolute;
    inset: -12px;
    border-radius: 50%;
    z-index: 0;
    filter: blur(12px);
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .pw-node:hover::after {
    opacity: 1;
  }

  /* ── Card ── */
  .pw-card {
    position: relative;
    border-radius: 20px;
    padding: 2px;
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .pw-card:hover {
    transform: translateY(-4px);
  }
  .pw-card-inner {
    border-radius: 18px;
    padding: 28px 32px;
    background: linear-gradient(160deg, #0c0c1a 0%, #070710 100%);
    position: relative;
    overflow: hidden;
  }
  .pw-card-inner::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 18px;
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  .pw-card:hover .pw-card-inner::before {
    opacity: 1;
  }
  .pw-card-tag {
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
  .pw-card-tag-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
  }
  .pw-card-title {
    font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, system-ui, sans-serif;
    font-size: clamp(24px, 3vw, 32px);
    font-weight: 700;
    color: #fff;
    letter-spacing: -0.5px;
    line-height: 1.15;
    margin-bottom: 12px;
  }
  .pw-card-desc {
    font-size: 15px;
    line-height: 1.75;
    color: #888;
    transition: color 0.4s ease;
  }
  .pw-card:hover .pw-card-desc {
    color: #b0b0bc;
  }

  /* ── Connector horizontal line ── */
  .pw-connector {
    position: absolute;
    top: 50%;
    height: 1px;
    width: 40px;
    transform: translateY(-50%);
    z-index: 1;
  }
  .pw-step-row:nth-child(odd) .pw-connector {
    right: -40px;
  }
  .pw-step-row:nth-child(even) .pw-connector {
    left: -40px;
  }

  /* ── MOBILE ── */
  @media (max-width: 768px) {
    .pw-section { padding: 4rem 0; }
    .pw-header { margin-bottom: 3.5rem; }
    .pw-subtitle { font-size: 14px; }
    .pw-timeline-line {
      left: 28px;
      transform: none;
    }
    .pw-step-row {
      display: flex;
      gap: 20px;
      align-items: flex-start;
      margin-bottom: 2.5rem;
      padding-left: 0;
    }
    .pw-node-area {
      flex-shrink: 0;
      width: 56px;
    }
    .pw-card-area {
      flex: 1;
      text-align: left !important;
    }
    .pw-empty-area { display: none; }
    .pw-connector { display: none; }
    .pw-card-inner { padding: 20px 24px; }
  }
`;

export function ProcessWorkflow() {
  const ct = useCt();
  return (
    <>
      <style>{timelineCSS}</style>
      <section className="pw-section">
        {/* ── Header ── */}
        <div className="pw-header">
          <motion.div
            className="pw-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="pw-badge-dot" />
            <span>{ct(
              "blockchain-development-section/process-workflow:1",
              "Step-By-Step Workflow"
            )}</span>
          </motion.div>

          <HeadingTag
            ck="blockchain-development-section/process-workflow:2"
            tag="h2"
            animated
            className="pw-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}>{ct("blockchain-development-section/process-workflow:3", "Our ")}<span className="pw-title-gradient">{ct(
            "blockchain-development-section/process-workflow:4",
            "Blockchain Development"
          )}</span>
            <br />{ct("blockchain-development-section/process-workflow:5", "Process")}</HeadingTag>

          <motion.p
            className="pw-subtitle"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >{ct(
            "blockchain-development-section/process-workflow:6",
            "A structured, security-focused process to architect, audit, and deploy your decentralized applications."
          )}</motion.p>
        </div>

        {/* ── Timeline ── */}
        <div className="pw-timeline">
          {/* Vertical glowing line */}
          <div className="pw-timeline-line" aria-hidden="true" />

          {steps.map((step, index) => {
            const isOdd = index % 2 === 0; // odd rows = card on left
            return (
              <motion.div
                key={step.number}
                className="pw-step-row"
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
                <div className="pw-card-area">
                  <div
                    className="pw-card"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}30 0%, transparent 40%, ${step.color}15 100%)`,
                    }}
                  >
                    {/* Horizontal connector */}
                    <div
                      className="pw-connector"
                      style={{
                        background: `linear-gradient(${isOdd ? "90deg" : "270deg"}, ${step.color}50, transparent)`,
                      }}
                    />
                    <div className="pw-card-inner">
                      {/* Hover glow */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: 18,
                          background: `radial-gradient(ellipse 60% 50% at ${isOdd ? "100% 0%" : "0% 0%"}, ${step.color}08, transparent)`,
                          opacity: 0,
                          transition: "opacity 0.5s ease",
                          pointerEvents: "none",
                        }}
                        className="pw-card-hover-glow"
                      />

                      <div
                        className="pw-card-tag"
                        style={{ color: step.color }}
                      >
                        <div
                          className="pw-card-tag-dot"
                          style={{ background: step.color }}
                        />{ct("blockchain-development-section/process-workflow:7", "Step ")}{step.number}
                      </div>

                      <HeadingTag
                        ck="blockchain-development-section/process-workflow:8"
                        tag="h3"
                        className="pw-card-title">{step.title}</HeadingTag>
                      <p className="pw-card-desc">{step.description}</p>
                    </div>
                  </div>
                </div>

                {/* Timeline node */}
                <div className="pw-node-area">
                  <div
                    className="pw-node"
                    style={{
                      "--node-color": step.color,
                    }}
                  >
                    <div
                      className="pw-node-inner"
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
                <div className="pw-empty-area" />
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
