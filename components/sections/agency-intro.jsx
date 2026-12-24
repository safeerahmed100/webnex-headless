"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { HeadingTag, useCt } from "@/components/content/content-provider";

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

export function AgencyIntro() {
  const ct = useCt();
  const router = useRouter();

  return (
    <section
      id="about"
      className="agency-intro-section relative min-h-screen bg-black overflow-hidden flex items-center px-4 sm:px-6 lg:px-8"
    >
      {/* Background base (pure black to match design) */}
      <div className="absolute inset-0 bg-black" />

      <div className="container mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="agency-intro-container flex flex-row lg:flex-row items-start justify-between w-full gap-8 lg:gap-0 pt-[60px] lg:pt-[100px] pb-[60px] lg:pb-[100px]">
          <div className="agency-intro-image-wrapper flex flex-col items-center justify-start w-full lg:w-1/2 order-first order-1 lg:order-2 relative pt-[0px] lg:pt-[64px]">
            {/* WHO WE ARE? Label */}
            <motion.div
              initial={{ opacity: 0, x: -50, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="who-we-are-label relative top-18 left-4 lg:left-12 z-20 "
            >
              <div
                style={{
                  color: "#3A82F7",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  fontSize: "clamp(24px, 5vw, 40px)",
                  fontWeight: 800,
                  lineHeight: "1.2",
                  textTransform: "uppercase",
                }}
              >{ct("sections/agency-intro:1", "WHO WE ARE?")}</div>
              <Image
                src={ct("sections/agency-intro:2", "/Images/Space-Man-Final.webp")}
                alt={ct("sections/agency-intro:3", "Space Man")}
                width={1200}
                height={1200}
                className="object-contain w-full h-auto max-w-[1200px] sm:max-w-[400px] md:max-w-[800px] lg:max-w-[1200px]" />
            </motion.div>
          </div>

          {/* Right Content */}
          <div className="agency-intro-content">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="agency-intro-motion space-y-6 lg:space-y-8 w-full lg:w-auto order-2 lg:order-1 lg:text-left"
            >
              {/* Main Title - Matching the design exactly */}
              <HeadingTag
                ck="sections/agency-intro:4"
                tag="h2"
                animated
                variants={fadeInUp}
                className="agency-intro-heading"
                style={{
                  color: "#E0EEEE",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  fontSize: "clamp(26px, 4vw, 52px)",
                  fontWeight: 400,
                  textTransform: "uppercase",
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                  margin: 0,
                }}>
                <span style={{ color: "#fff" }}>{ct("sections/agency-intro:5", "Ideas That Work")}</span>
                <br />
                <span style={{ color: "#3A82F7" }}>{ct("sections/agency-intro:6", "Design That Makes Sense")}</span>
              </HeadingTag>

              <motion.p
                variants={fadeInUp}
                className="agency-intro-description text-white/60 max-w-[90%] text-center md:text-left mx-auto md:mx-0 leading-relaxed font-normal normal-case pr-0 md:pr-6 lg:pr-16"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(18px, 2.5vw, 26px)",
                  lineHeight: "1.5",
                }}
              >{ct(
                "sections/agency-intro:7",
                "Webnex Designs is a digital marketing agency in the USA. We build websites, create brand identities, run SEO, and manage social media and marketing. We keep our process simple: good design, honest communication, and work you can count on."
              )}</motion.p>

              {/* CTA Button - Liquid Animation */}
              <motion.div
                variants={fadeInUp}
                className="agency-intro-cta pt-4 sm:pt-6 flex justify-center md:justify-start w-full"
                style={{
                  marginTop: "clamp(20px, 4vw, 30px)",
                }}
              >
                <button
                  onClick={() => router.push("/about-us/")}
                  className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
                  style={{
                    height: "clamp(48px, 6vw, 58px)",
                    padding: "0 clamp(16px, 3vw, 20px)",
                    gap: "4px",
                    backgroundColor: "#FFFFFF",
                    borderRadius: "27px",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    border: "none",
                    textDecoration: "none",
                    textDecorationLine: "none",
                    whiteSpace: "nowrap",
                    background:
                      "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3444DA 50%, #3444DA 100%)",
                    backgroundSize: "300% 300%",
                    backgroundPosition: "0% 0%",
                    transition:
                      "all 0.7s cubic-bezier(0.4, 0, 0.2, 1), background-position 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundPosition = "100% 100%";
                    // Trigger arrow liquid animation
                    const arrowDiv =
                      e.currentTarget.querySelector(".arrow-container");
                    if (arrowDiv) {
                      arrowDiv.style.backgroundPosition = "100% 100%";
                    }
                    const textSpan =
                      e.currentTarget.querySelector(".view-all-text");
                    if (textSpan) {
                      textSpan.style.color = "#FFFFFF";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundPosition = "0% 0%";
                    // Reset arrow liquid animation
                    const arrowDiv =
                      e.currentTarget.querySelector(".arrow-container");
                    if (arrowDiv) {
                      arrowDiv.style.backgroundPosition = "0% 0%";
                    }
                    const textSpan =
                      e.currentTarget.querySelector(".view-all-text");
                    if (textSpan) {
                      textSpan.style.color = "#000000";
                    }
                  }}
                >
                  <span
                    className="view-all-text relative z-10 font-semibold transition-colors duration-700 group-hover:text-white"
                    style={{
                      fontSize: "clamp(14px, 2.5vw, 18px)",
                      fontWeight: 600,
                      lineHeight: "clamp(18px, 3vw, 22px)",
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      color: "#000000",
                    }}
                  >{ct("sections/agency-intro:8", "Get Started")}</span>
                  <div
                    className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180 "
                    style={{
                      width: "54px",
                      height: "54px",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      background:
                        "linear-gradient(135deg, #3444DA 0%, #3444DA 50%, #FFFFFF 50%, #FFFFFF 100%)",
                      backgroundSize: "300% 300%",
                      backgroundPosition: "0% 0%",
                      transition:
                        "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), background-position 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="54"
                      height="54"
                      viewBox="0 0 54 54"
                      fill="none"
                      className="transition-all duration-800 relative z-10"
                      style={{
                        transform: "rotate(0deg)",
                        transition:
                          "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                      }}
                    >
                      <circle cx="27" cy="27" r="27" fill="transparent" />
                      <path
                        d="M20 27h14m-6-6l6 6-6 6"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-colors duration-800 group-hover:stroke-[#3444DA]"
                        style={{
                          filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
                        }}
                      />
                    </svg>
                  </div>
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
      {/* Mobile Responsive Styles - Only affects mobile, desktop unchanged */}
      <style jsx>{`
        /* Tablet and below */
        @media (max-width: 1024px) {
          .agency-intro-section {
            padding: 60px 24px !important;
          }
          .agency-intro-heading span,
          .agency-intro-heading div {
            font-size: 48px !important;
            line-height: 1.1 !important;
          }
        }

        /* Mobile devices */
        @media (max-width: 768px) {
          .agency-intro-section {
            min-height: auto !important;
            padding: 100px 20px 60px !important;
          }
          .agency-intro-container {
            flex-direction: column !important;
            gap: 40px !important;
            min-height: auto !important;
          }
          .agency-intro-image-wrapper {
            width: 100% !important;
            order: 1 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            position: relative !important;
          }
          .agency-intro-image-wrapper > div:not(.who-we-are-label) {
            order: 1 !important;
          }
          .agency-intro-image-wrapper img {
            max-width: 280px !important;
            height: auto !important;
          }
          .agency-intro-motion {
            text-align: center !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            width: 100% !important;
          }
          .agency-intro-content {
            width: 100% !important;
            order: 2 !important;
            text-align: center !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .agency-intro-content > div {
            text-align: center !important;
            width: 100% !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .agency-intro-heading {
            text-align: center !important;
            width: 100% !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .agency-intro-title {
            font-size: 28px !important;
            line-height: 1.2 !important;
            margin-left: 0 !important;
            text-align: center !important;
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
          }
          .agency-intro-heading span,
          .agency-intro-heading div {
            font-size: 28px !important;
            line-height: 1.2 !important;
            margin-left: 0 !important;
            text-align: center !important;
            justify-content: center !important;
            width: 100% !important;
          }
          .agency-intro-title-row {
            justify-content: center !important;
            flex-wrap: wrap !important;
            gap: 8px !important;
            width: 100% !important;
          }
          .agency-intro-title-row span {
            font-size: 28px !important;
            padding-left: 0 !important;
          }
          .agency-intro-description {
            text-align: center !important;
            font-size: 15px !important;
            line-height: 1.7 !important;
            padding: 0 12px !important;
            max-width: 100% !important;
          }
          .agency-intro-cta {
            justify-content: center !important;
            padding-top: 24px !important;
            width: 100% !important;
            display: flex !important;
          }
          .who-we-are-label {
            position: relative !important;
            top: auto !important;
            right: auto !important;
            left: auto !important;
            transform: none !important;
            text-align: center !important;
            margin-bottom: 86px !important;
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
            order: -1 !important;
            z-index: 30 !important;
            font-size: 18px !important;
          }
          .who-we-are-label div {
            font-size: 28px !important;
            text-align: center !important;
          }
          .agency-gif {
            width: 36px !important;
            height: 36px !important;
            margin-left: 8px !important;
          }
          .agency-circle {
            width: 36px !important;
            height: 36px !important;
          }
          .agency-circle-inner {
            width: 18px !important;
            height: 18px !important;
          }
        }

        /* Small mobile devices */
        @media (max-width: 480px) {
          .agency-intro-section {
            padding: 90px 16px 50px !important;
          }
          .agency-intro-container {
            gap: 32px !important;
          }
          .agency-intro-image-wrapper img {
            max-width: 220px !important;
          }
          .agency-intro-title,
          .agency-intro-heading span,
          .agency-intro-heading div,
          .agency-intro-title-row span {
            font-size: 24px !important;
            line-height: 1.25 !important;
          }
          .agency-intro-description {
            font-size: 14px !important;
            line-height: 1.65 !important;
            padding: 0 8px !important;
          }
          .who-we-are-label div {
            font-size: 24px !important;
          }
          .agency-gif {
            width: 32px !important;
            height: 32px !important;
          }
          .agency-circle {
            width: 32px !important;
            height: 32px !important;
          }
          .agency-circle-inner {
            width: 16px !important;
            height: 16px !important;
          }
        }

        /* Very small devices */
        @media (max-width: 360px) {
          .agency-intro-title,
          .agency-intro-heading span,
          .agency-intro-heading div,
          .agency-intro-title-row span {
            font-size: 20px !important;
          }
          .who-we-are-label div {
            font-size: 20px !important;
          }
          .agency-intro-description {
            font-size: 13px !important;
          }
        }
      `}</style>
    </section>
  );
}
