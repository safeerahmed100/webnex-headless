"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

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
    question: "Why's Artfolio instead of full-time designer?",
    answer:
      "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-north design swiftly",
  },
  {
    id: 2,
    question: "Why's Artfolio instead of full-time designer?",
    answer:
      "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-north design swiftly",
  },
  {
    id: 3,
    question: "Why's Artfolio instead of full-time designer?",
    answer:
      "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-north design swiftly",
  },
  {
    id: 4,
    question: "Why's Artfolio instead of full-time designer?",
    answer:
      "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-north design swiftly",
  },
  {
    id: 5,
    question: "Why's Artfolio instead of full-time designer?",
    answer:
      "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-north design swiftly",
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
      id="testimonials"
      className="py-24 mx-[100] md:py-40 bg-black relative overflow-hidden"
      style={{
        background: "#000000",
      }}
    >
      <div className="container mx-auto px-8 md:px-12 lg:px-16 xl:px-20 relative z-10 max-w-7xl">
        {/* Header Section - Features Style */}
        <div className="space-y-8 w-full mb-24 lg:mb-32">
          <motion.div variants={fadeInUp}>
            <div
              className="flex flex-row justify-space-between align-center items-center w-full"
              style={{ justifyContent: "space-between" }}
            >
              <div className="flex flex-start items-center">
                <div
                  className="uppercase tracking-wider"
                  style={{
                    color: "#3444DA",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontSize: "35px",
                    fontWeight: 800,
                  }}
                >{ct("contact-us-section/faq:1", "FAQS")}</div>
              </div>
              <div className="flex flex-start   flex-col">
                <div className="text-left">
                  <span
                    className="uppercase"
                    style={{
                      color: "#FFFFFF",
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      fontSize: "clamp(30px, 12vw, 80px)",
                      fontWeight: 800,
                      lineHeight: "120px",
                      alignItems: "flex-start",
                    }}
                  >{ct("contact-us-section/faq:2", "FREQUENTLY")}</span>
                  <MediaImage
                    src={ct(
                      "contact-us-section/faq:3",
                      "/Images/e35959d909724da0bff09bcff904cca216deb3db.mp4"
                    )}
                    alt={ct("contact-us-section/faq:4", "Testimonials Animation")}
                    width={180}
                    height={180}
                    className="w-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 mx-4"
                    style={{
                      position: "relative",
                      top: "35px",
                      zIndex: -10,
                    }}
                    unoptimized
                  />
                </div>

                <div className="flex items-center justify-center">
                  <div className="flex items-center">
                    {/* GIF Image after "WHAT OUR" */}

                    <span
                      className="uppercase"
                      style={{
                        color: "#3444DA",
                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                        fontSize: "clamp(40px, 12vw, 80px)",
                        fontWeight: 800,
                        lineHeight: "120px",
                        marginLeft: "120px",
                      }}
                    >{ct("contact-us-section/faq:5", "QUESTIONS")}</span>

                    {/* Decorative circles */}
                    <div
                      style={{
                        position: "relative",
                        top: "-20px",
                        left: "10px",
                        width: "60px",
                        height: "60px",
                      }}
                    >
                      <div className="w-16 h-16 rounded-full border-4 border-white/40 animate-pulse"></div>
                      <div className="absolute -top-1 -right-2 w-8 h-8 rounded-full border-2 border-blue-400/60 animate-pulse delay-300"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Testimonial Content - Clean Layout */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="flex flex-row items-start gap-16 lg:gap-20 xl:gap-24 mt-[10]"
        >
          {/* Left Side - Clean Person Image */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -80, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          >
            <div className="relative">
              <MediaImage
                src={ct(
                  "contact-us-section/faq:6",
                  "/Images/astronaut-against-black-background-generative-ai.webp"
                )}
                alt={ct("contact-us-section/faq:7", "Client testimonial")}
                width={650}
                height={600}
                className="object-cover rounded-lg"
                style={{ width: "650px", height: "600px" }}
              />
            </div>
          </motion.div>

          {/* Right Side - Testimonial Content */}
          <motion.div
            className="ml-[50] flex-1 flex flex-col justify-center"
            initial={{ opacity: 0, x: 80, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          >
            {/* Quote Icon */}

            {/* Testimonial Text */}
            {/* FAQ Accordion */}
            <div className="space-y-6 w-full max-w-4xl">
              {faqData.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  className="px-8 py-6 shadow-sm cursor-pointer px-[40] my-[20]"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "16px",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  onClick={() => toggleFAQ(faq.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <HeadingTag
                      ck="contact-us-section/faq:8"
                      tag="h3"
                      className="text-white flex-1 pr-4"
                      style={{
                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto", BoldonseMatch, BoldonseMatchRoboto,
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "16px",
                        lineHeight: "41px",
                        letterSpacing: "0%",
                        verticalAlign: "middle",
                      }}>
                      {faq.question}
                    </HeadingTag>
                    <motion.div
                      className="w-9 h-9 bg-blue-600 flex items-center justify-center flex-shrink-0"
                      style={{ borderRadius: "10px" }}
                      animate={{
                        rotate: openFAQ === faq.id ? 180 : 0,
                      }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <MediaImage
                        src={ct("contact-us-section/faq:9", "/Images/arrowVector.svg")}
                        alt={ct("contact-us-section/faq:10", "Dropdown arrow")}
                        width={16}
                        height={16}
                      />
                    </motion.div>
                  </div>
                  <AnimatePresence>
                    {openFAQ === faq.id && (
                      <motion.div
                        className="mt-6 pl-0 pt-4 border-t border-white/10"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <p
                          className="text-white"
                          style={{
                            fontFamily: "Inter",
                            fontWeight: 500,
                            fontStyle: "normal",
                            fontSize: "15px",
                            lineHeight: "23px",
                            letterSpacing: "2%",
                            verticalAlign: "middle",
                            textTransform: "lowercase",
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
