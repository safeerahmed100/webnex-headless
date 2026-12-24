"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import { HeadingTag, useCt } from "@/components/content/content-provider";

// Built-in FAQs, shown when WordPress has none for this page.
const defaultFaqData = [
  {
    id: 1,
    question: "Why is mobile app design important?",
    answer:
      "A well-designed mobile app makes it easier for users to navigate, understand features, and enjoy a consistent experience from the first screen to the last.",
  },
  {
    id: 2,
    question: "Do you design apps for both Android and iOS?",
    answer:
      "Yes. Webnex Designs creates mobile app designs for both Android and iOS while following the design guidelines of each platform.",
  },
  {
    id: 3,
    question: "What types of mobile apps do you design?",
    answer:
      "We design business apps, eCommerce apps, booking apps, healthcare apps, education apps, service apps, and custom mobile applications.",
  },
  {
    id: 4,
    question: "What do I receive after the design is completed?",
    answer:
      "You receive complete app screen designs, UI components, design assets, interactive prototypes, and developer-ready design files.",
  },
  {
    id: 5,
    question: "How long does the mobile app design process take?",
    answer:
      "The timeline depends on the number of screens, app features, and overall project requirements. After discussing your project, we provide a design schedule.",
  },
  {
    id: 6,
    question: "Can you redesign an existing mobile app?",
    answer:
      "Yes. We redesign existing mobile applications by improving screen layouts, navigation, visual consistency, and the overall user experience.",
  },
  {
    id: 7,
    question: "Why choose Webnex Designs for mobile app design?",
    answer:
      "Webnex Designs follows a clear design process from planning to final delivery. Every mobile app design is created with simple navigation, organised layouts, and a consistent visual style.",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
};

export function FAQ({ items } = {}) {
  const ct = useCt();
  // FAQs from WordPress (see lib/wordpress.js getFaqs), else the built-in ones.
  const faqData = items && items.length ? items : defaultFaqData;
  const [openFAQ, setOpenFAQ] = useState(1); // First FAQ is open by default

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section
      id="faq"
      className="py-24 lg:mx-[100] md:py-40 bg-black relative overflow-hidden"
      style={{
        background: "#000000",
      }}
    >
      {/* Specific override for global container reset on mobile/tablets */}
      <style>{`
        #faq .container {
          padding-left: clamp(16px, 4vw, 24px) !important;
          padding-right: clamp(16px, 4vw, 24px) !important;
        }
        #faq .faq-card {
          transition: all 0.3s ease !important;
        }
        #faq .faq-card:hover {
          background-color: rgba(255, 255, 255, 0.07) !important;
          border-color: rgba(255, 255, 255, 0.15) !important;
        }

        /* ── DESKTOP (768px+): image LEFT (42%), questions RIGHT (58%) ── */
        @media (min-width: 768px) {
          #faq .faq-layout-columns {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
          }
          #faq .faq-image-wrapper {
            order: 1 !important;
            flex-shrink: 0 !important;
            width: 42% !important;
            display: flex !important;
            justify-content: center !important;
          }
          #faq .faq-right-column {
            order: 2 !important;
            flex: 1 !important;
            min-width: 0 !important;
            margin-left: 0 !important;
          }
          #faq .faq-card {
            text-align: left !important;
          }
          #faq .faq-question-text {
            text-align: left !important;
          }
          #faq .faq-answer-text {
            text-align: left !important;
          }
        }

        /* ── MOBILE (≤767px): stack — image top, questions below ── */
        @media (max-width: 767px) {
          #faq .faq-layout-columns {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 32px !important;
          }
          #faq .faq-image-wrapper {
            display: flex !important;
            justify-content: center !important;
            order: 1 !important;
            margin: 0 auto 24px auto !important;
            width: 100% !important;
            max-width: clamp(260px, 75vw, 360px) !important;
          }
          #faq .faq-right-column {
            order: 2 !important;
            margin-left: 0 !important;
            width: 100% !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          #faq .faq-card {
            padding: 16px 20px !important;
            margin: 12px 0 !important;
            background-color: rgba(255, 255, 255, 0.08) !important;
            border-color: rgba(255, 255, 255, 0.18) !important;
            text-align: left !important;
          }
          #faq .faq-card > div.flex {
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 16px !important;
          }
          #faq .faq-question-text {
            text-align: left !important;
            padding-right: 0 !important;
            font-family: Inter, sans-serif !important;
            font-size: 15px !important;
            line-height: 1.45 !important;
            font-weight: 600 !important;
          }
          #faq .faq-answer-wrapper {
            padding-left: 0 !important;
            margin-top: 12px !important;
            text-align: left !important;
            padding-right: 0 !important;
          }
          #faq .faq-answer-text {
            font-family: Inter, sans-serif !important;
            font-size: 14px !important;
            line-height: 1.55 !important;
            text-align: left !important;
          }
        }
      `}</style>

      <div className="container mx-auto relative z-10 max-w-7xl">
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p
            style={{
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
              fontSize: "clamp(14px, 1.5vw, 20px)",
              fontWeight: 400,
              color: "#FFFFFF",
              marginBottom: "10px",
              letterSpacing: "-0.5px",
              lineHeight: 1.3,
            }}
          >{ct("app-design-section/faq:1", "FAQS")}</p>
          <HeadingTag
            ck="app-design-section/faq:2"
            tag="h2"
            style={{
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
              fontSize: "clamp(26px, 4vw, 52px)",
              fontWeight: 400,
              color: "#3A82F7",
              margin: 0,
              letterSpacing: "-0.5px",
              lineHeight: 1.2,
            }}>{ct("app-design-section/faq:3", "Frequently Asked Questions")}</HeadingTag>
        </div>

        {/* Content Layout — Image LEFT (42%), Questions RIGHT (58%) */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="faq-layout-columns flex flex-col md:flex-row items-center gap-10 lg:gap-14 mt-10"
        >
          {/* Left Side - Astronaut Image */}
          <motion.div
            className="faq-image-wrapper w-full md:w-[42%] flex-shrink-0 flex items-center justify-center"
            initial={{ opacity: 0, x: -80, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          >
            <Image
              src={ct(
                "app-design-section/faq:4",
                "/Images/astronaut-against-black-background-generative-ai.webp"
              )}
              alt={ct("app-design-section/faq:5", "FAQ astronaut")}
              width={650}
              height={600}
              className="faq-astronaut w-full h-auto object-contain"
              style={{ maxWidth: "520px" }}
            />
          </motion.div>

          {/* Right Side - FAQ Accordion */}
          <motion.div
            className="faq-right-column flex-1 min-w-0 flex flex-col justify-start"
            initial={{ opacity: 0, x: 80, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          >
            <div className="faq-accordion-container w-full">
              {faqData.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  className={`faq-card cursor-pointer ${
                    openFAQ === faq.id ? "faq-card-active" : ""
                  }`}
                  style={{
                    borderRadius: "14px",
                    border:
                      openFAQ === faq.id
                        ? "1px solid rgba(58, 130, 247, 0.45)"
                        : "1px solid rgba(255, 255, 255, 0.10)",
                    background:
                      openFAQ === faq.id
                        ? "rgba(58, 130, 247, 0.08)"
                        : "rgba(255, 255, 255, 0.04)",
                    padding: "20px 24px",
                    marginBottom: "12px",
                    transition: "border-color 0.3s, background 0.3s",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  onClick={() => toggleFAQ(faq.id)}
                >
                  <div className="flex items-center justify-between">
                    <p
                      className="faq-question-text text-white flex-1 pr-4"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 600,
                        fontStyle: "normal",
                        fontSize: "clamp(16px, 1.25vw, 19px)",
                        lineHeight: "1.45",
                        letterSpacing: "-0.2px",
                        margin: 0,
                      }}
                    >
                      {faq.question}
                    </p>
                    <motion.div
                      className="faq-arrow-btn flex items-center justify-center flex-shrink-0"
                      style={{
                        width: "36px",
                        height: "36px",
                        minWidth: "36px",
                      }}
                      animate={{
                        rotate: openFAQ === faq.id ? 180 : 0,
                      }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <img
                        src={ct("app-design-section/faq:6", "/Images/arrowVector.svg")}
                        alt={ct("app-design-section/faq:7", "Dropdown arrow")}
                        className="faq-arrow-icon"
                        style={{
                          width: "12px",
                          height: "12px",
                        }}
                        loading="lazy"
                        decoding="async" />
                    </motion.div>
                  </div>
                  <AnimatePresence>
                    {openFAQ === faq.id && (
                      <motion.div
                        className="faq-answer-wrapper mt-4 pt-4 border-t border-white/[0.12]"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                      >
                        <p
                          className="faq-answer-text text-white/70 leading-relaxed font-normal normal-case"
                          style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: "clamp(14px, 1.05vw, 16px)",
                            lineHeight: "1.7",
                            margin: 0,
                          }}
                        >
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
