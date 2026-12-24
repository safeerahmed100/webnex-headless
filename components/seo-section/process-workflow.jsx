"use client";
import { motion } from "framer-motion";

import { HeadingTag, useCt } from "@/components/content/content-provider";

const steps = [
  {
    number: "01",
    title: "Website Audit",
    description:
      "Reviewing the website structure, technical performance, and current SEO status.",
    color: "#2D7CFF",
  },
  {
    number: "02",
    title: "Keyword Research",
    description:
      "Finding relevant search terms based on the business, industry, and website content.",
    color: "#2D7CFF",
  },
  {
    number: "03",
    title: "On-Page SEO",
    description:
      "Updating page titles, meta descriptions, headings, content, images, and internal links.",
    color: "#2D7CFF",
  },
  {
    number: "04",
    title: "Technical SEO",
    description:
      "Improving website speed, indexing, crawlability, mobile performance, and technical structure.",
    color: "#2D7CFF",
  },
  {
    number: "05",
    title: "Off-Page SEO",
    description:
      "Managing backlinks, local SEO, and website authority.",
    color: "#2D7CFF",
  },
  {
    number: "06",
    title: "Monitoring",
    description:
      "Reviewing SEO performance, tracking updates, and making improvements where required.",
    color: "#2D7CFF",
  },
];

/* ── Premium CSS ── */
const timelineCSS = `
  .seo-pw-section {
    --pw-bg: #000000;
    position: relative;
    background: var(--pw-bg);
    color: #fff;
    overflow: hidden;
    padding: 5rem 0;
  }

  /* ── Atmosphere ── */
  .seo-pw-section::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 35% at 50% 0%, rgba(45,124,255,0.08) 0%, transparent 60%),
      radial-gradient(ellipse 50% 40% at 80% 100%, rgba(45,124,255,0.05) 0%, transparent 60%);
    pointer-events: none;
  }

  /* ── Header ── */
  .seo-pw-header {
    text-align: center;
    max-width: 760px;
    margin: 0 auto 5rem;
    padding: 0 1.5rem;
    position: relative;
    z-index: 2;
  }
  .seo-pw-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 18px;
    border-radius: 100px;
    border: 1px solid rgba(45,124,255,0.2);
    background: rgba(45,124,255,0.06);
    margin-bottom: 2rem;
  }
  .seo-pw-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #2D7CFF;
    animation: seo-pw-pulse 2s ease-in-out infinite;
  }
  @keyframes seo-pw-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.7); }
  }
  .seo-pw-badge span {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.25em;
    color: #2D7CFF;
  }
  .seo-pw-title {
    font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, system-ui, sans-serif;
    font-size: clamp(36px, 5.5vw, 72px);
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: -2px;
    line-height: 1.05;
    margin-bottom: 1.5rem;
  }
  .seo-pw-title-gradient {
    background: linear-gradient(120deg, #2D7CFF 0%, #5B9FFF 50%, #2D7CFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .seo-pw-subtitle {
    color: #a0a0ab;
    font-size: 16px;
    line-height: 1.8;
    max-width: 580px;
    margin: 0 auto;
  }

  /* ── Timeline layout ── */
  .seo-pw-timeline {
    position: relative;
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 1.5rem;
    z-index: 2;
  }

  /* Vertical line */
  .seo-pw-timeline-line {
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
  .seo-pw-timeline-line::after {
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
  .seo-pw-step-row {
    display: grid;
    grid-template-columns: 1fr 80px 1fr;
    align-items: center;
    position: relative;
    margin-bottom: 4rem;
  }
  .seo-pw-step-row:last-child {
    margin-bottom: 0;
  }

  /* Alternating layout */
  .seo-pw-step-row:nth-child(odd) .seo-pw-card-area { grid-column: 1; grid-row: 1; text-align: right; }
  .seo-pw-step-row:nth-child(odd) .seo-pw-node-area { grid-column: 2; grid-row: 1; }
  .seo-pw-step-row:nth-child(odd) .seo-pw-empty-area { grid-column: 3; grid-row: 1; }

  .seo-pw-step-row:nth-child(even) .seo-pw-empty-area { grid-column: 1; grid-row: 1; }
  .seo-pw-step-row:nth-child(even) .seo-pw-node-area { grid-column: 2; grid-row: 1; }
  .seo-pw-step-row:nth-child(even) .seo-pw-card-area { grid-column: 3; grid-row: 1; text-align: left; }

  /* ── Timeline node ── */
  .seo-pw-node-area {
    display: flex;
    justify-content: center;
    position: relative;
    z-index: 3;
  }
  .seo-pw-node {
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
  .seo-pw-node:hover {
    transform: scale(1.15);
  }
  .seo-pw-node-inner {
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
  .seo-pw-card {
    position: relative;
    border-radius: 20px;
    padding: 2px;
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .seo-pw-card:hover {
    transform: translateY(-4px);
  }
  .seo-pw-card-inner {
    border-radius: 18px;
    padding: 28px 32px;
    background: linear-gradient(160deg, #0c0c1a 0%, #070710 100%);
    position: relative;
    overflow: hidden;
  }
  .seo-pw-card-tag {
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
  .seo-pw-card-tag-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
  }
  .seo-pw-card-title {
    font-family: Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, system-ui, sans-serif;
    font-size: clamp(24px, 3vw, 32px);
    font-weight: 700;
    color: #fff;
    letter-spacing: -0.5px;
    line-height: 1.15;
    margin-bottom: 12px;
  }
  .seo-pw-card-desc {
    font-size: 15px;
    line-height: 1.75;
    color: #888;
    transition: color 0.4s ease;
  }
  .seo-pw-card:hover .seo-pw-card-desc {
    color: #b0b0bc;
  }

  /* ── Connector horizontal line ── */
  .seo-pw-connector {
    position: absolute;
    top: 50%;
    height: 1px;
    width: 40px;
    transform: translateY(-50%);
    z-index: 1;
  }
  .seo-pw-step-row:nth-child(odd) .seo-pw-connector {
    right: -40px;
  }
  .seo-pw-step-row:nth-child(even) .seo-pw-connector {
    left: -40px;
  }

  /* ── MOBILE ── */
  @media (max-width: 768px) {
    .seo-pw-section { padding: 4rem 0; }
    .seo-pw-header { margin-bottom: 3.5rem; }
    .seo-pw-subtitle { font-size: 14px; }
    .seo-pw-timeline-line {
      left: 28px;
      transform: none;
    }
    .seo-pw-step-row {
      display: flex;
      gap: 20px;
      align-items: flex-start;
      margin-bottom: 2.5rem;
      padding-left: 0;
    }
    .seo-pw-node-area {
      flex-shrink: 0;
      width: 56px;
    }
    .seo-pw-card-area {
      flex: 1;
      text-align: left !important;
    }
    .seo-pw-empty-area { display: none; }
    .seo-pw-connector { display: none; }
    .seo-pw-card-inner { padding: 20px 24px; }
  }
`;

export function ProcessWorkflow() {
  const ct = useCt();
  return (
    <>
      <style>{timelineCSS}</style>
      <section className="seo-pw-section">
        {/* ── Header ── */}
        <div className="seo-pw-header">
          <motion.div
            className="seo-pw-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="seo-pw-badge-dot" />
            <span>{ct("seo-section/process-workflow:1", "Step-By-Step Workflow")}</span>
          </motion.div>

          <HeadingTag
            ck="seo-section/process-workflow:2"
            tag="h2"
            animated
            className="seo-pw-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}>{ct("seo-section/process-workflow:3", "Our ")}<span className="seo-pw-title-gradient">{ct("seo-section/process-workflow:4", "SEO")}</span>
            <br />{ct("seo-section/process-workflow:5", "Process")}</HeadingTag>

          <motion.p
            className="seo-pw-subtitle"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >{ct(
            "seo-section/process-workflow:6",
            "A structured, results-driven process to improve your website rankings and search engine performance."
          )}</motion.p>
        </div>

        {/* ── Timeline ── */}
        <div className="seo-pw-timeline">
          {/* Vertical glowing line */}
          <div className="seo-pw-timeline-line" aria-hidden="true" />

          {steps.map((step, index) => {
            const isOdd = index % 2 === 0;
            return (
              <motion.div
                key={step.number}
                className="seo-pw-step-row"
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
                <div className="seo-pw-card-area">
                  <div
                    className="seo-pw-card"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}30 0%, transparent 40%, ${step.color}15 100%)`,
                    }}
                  >
                    {/* Horizontal connector */}
                    <div
                      className="seo-pw-connector"
                      style={{
                        background: `linear-gradient(${isOdd ? "90deg" : "270deg"}, ${step.color}50, transparent)`,
                      }}
                    />
                    <div className="seo-pw-card-inner">
                      <div
                        className="seo-pw-card-tag"
                        style={{ color: step.color }}
                      >
                        <div
                          className="seo-pw-card-tag-dot"
                          style={{ background: step.color }}
                        />{ct("seo-section/process-workflow:7", "Step ")}{step.number}
                      </div>

                      <HeadingTag
                        ck="seo-section/process-workflow:8"
                        tag="h3"
                        className="seo-pw-card-title">{step.title}</HeadingTag>
                      <p className="seo-pw-card-desc">{step.description}</p>
                    </div>
                  </div>
                </div>

                {/* Timeline node */}
                <div className="seo-pw-node-area">
                  <div className="seo-pw-node">
                    <div
                      className="seo-pw-node-inner"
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
                <div className="seo-pw-empty-area" />
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
