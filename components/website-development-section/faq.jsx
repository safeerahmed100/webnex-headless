"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import { HeadingTag, useCt } from "@/components/content/content-provider";

const testimonials = [
  {
    id: 1,
    text: "I will let my mum know about this, she could really make use of software! Very easy to use, since I invested in software I made over 100,000 dollars profits. I just can't get enough of software. I want to get a t-shirt with software on it so I can show it off to everyone.",
    author: "B. Gordon",
    position: "CEO Founder, Archin Studio",
    rating: 5,
  },
  {
    id: 2,
    text: "The team delivered exceptional results that exceeded our expectations. Their attention to detail and professional approach made the entire process seamless and enjoyable.",
    author: "Sarah Johnson",
    position: "Marketing Director, TechCorp",
    rating: 5,
  },
  {
    id: 3,
    text: "Outstanding service and incredible creativity. They transformed our vision into reality with precision and style. Highly recommend their expertise.",
    author: "Michael Chen",
    position: "Founder, StartupXYZ",
    rating: 5,
  },
];

// Built-in FAQs, shown when WordPress has none for this page.
const defaultFaqData = [
  {
    id: 1,
    question: "What is included in your website development services?",
    answer:
      "Our website development services include website planning, UI and UX design, responsive development, custom functionality, website testing, optimization, and post-launch support.",
  },
  {
    id: 2,
    question: "Do you develop custom websites?",
    answer:
      "Yes. Every website is developed based on your business goals, brand identity, content, and project requirements. Each project follows its own design and development process.",
  },
  {
    id: 3,
    question: "What types of websites do you develop?",
    answer:
      "We develop business websites, corporate websites, eCommerce websites, portfolio websites, landing pages, and custom web projects based on your requirements.",
  },
  {
    id: 4,
    question: "Will my website work on different devices?",
    answer:
      "Yes. Every website is developed with responsive layouts that provide a consistent experience across desktops, tablets, and mobile devices.",
  },
  {
    id: 5,
    question: "Do you test websites before launch?",
    answer:
      "Yes. Every website is reviewed for functionality, performance, responsiveness, navigation, and overall user experience before it goes live.",
  },
  {
    id: 6,
    question: "How long does website development take?",
    answer:
      "The timeline depends on the size, features, and requirements of the project. After discussing your project, we provide a clear development schedule.",
  },
  {
    id: 7,
    question: "Do you provide support after the website is launched?",
    answer:
      "Yes. We provide ongoing support, updates, improvements, and maintenance to help keep your website secure, updated, and performing properly after launch.",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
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
        {/* Section Header - Testimonials Style */}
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
          >{ct("website-development-section/faq:1", "FAQS")}</p>
          <HeadingTag
            ck="website-development-section/faq:2"
            tag="h2"
            style={{
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
              fontSize: "clamp(26px, 4vw, 52px)",
              fontWeight: 400,
              color: "#3A82F7",
              margin: 0,
              letterSpacing: "-0.5px",
              lineHeight: 1.2,
            }}>{ct("website-development-section/faq:3", "Frequently Asked Questions")}</HeadingTag>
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
                "website-development-section/faq:4",
                "/Images/astronaut-against-black-background-generative-ai.webp"
              )}
              alt={ct("website-development-section/faq:5", "FAQ astronaut")}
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
                    border: openFAQ === faq.id
                      ? "1px solid rgba(58, 130, 247, 0.45)"
                      : "1px solid rgba(255, 255, 255, 0.10)",
                    background: openFAQ === faq.id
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
                        src={ct("website-development-section/faq:6", "/Images/arrowVector.svg")}
                        alt={ct("website-development-section/faq:7", "Dropdown arrow")}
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

      {/* Enhanced Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-40 h-40 bg-gradient-to-br from-purple-500/8 to-blue-500/4 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-br from-blue-400/6 to-cyan-500/3 rounded-full blur-xl animate-pulse delay-2000"></div>

        {/* Floating Particles */}
        <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-blue-400/60 rounded-full animate-bounce delay-300"></div>
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-purple-400/50 rounded-full animate-bounce delay-700"></div>
        <div className="absolute top-2/3 right-1/3 w-2.5 h-2.5 bg-blue-300/40 rounded-full animate-bounce delay-1100"></div>
        <div className="absolute top-1/6 left-2/3 w-1.5 h-1.5 bg-cyan-400/60 rounded-full animate-bounce delay-1500"></div>
        <div className="absolute bottom-1/4 right-1/6 w-2 h-2 bg-indigo-400/50 rounded-full animate-bounce delay-1900"></div>

        {/* Geometric Shapes */}
        <div
          className="absolute top-1/3 left-1/6 w-4 h-4  rotate-45 animate-spin"
          style={{ animationDuration: "8s" }}
        ></div>
        <div
          className="absolute bottom-1/2 right-1/5 w-3 h-3  rotate-12 animate-spin"
          style={{ animationDuration: "12s" }}
        ></div>

        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>

        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20"></div>
      </div>
    </section>
  );
}