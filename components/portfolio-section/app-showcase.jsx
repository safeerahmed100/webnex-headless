"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { appPortfolioData as appPortfolioData__d } from "@/lib/appPortfolioData";

import { HeadingTag, useCt, useContentList } from "@/components/content/content-provider";

import { withSlash } from "@/lib/links";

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

export function AppShowcase() {
  const appPortfolioData = useContentList("lib/appPortfolioData:1", appPortfolioData__d);
  const ct = useCt();
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      className="portfolio-app-showcase-section relative py-24 md:py-40 overflow-hidden"
      style={{
        background: "#000000",
      }}
    >
      {/* Professional Background Effects */}
      <div className="absolute inset-0">
        <div
          className="absolute rounded-full animate-pulse opacity-40"
          style={{
            top: "20%",
            right: "10%",
            width: "600px",
            height: "600px",
            background:
              "radial-gradient(circle, rgba(52, 68, 218, 0.2) 0%, rgba(139, 92, 246, 0.1) 100%)",
            filter: "blur(100px)",
          }}
        />
        <div
          className="absolute rounded-full opacity-30"
          style={{
            bottom: "10%",
            left: "5%",
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(circle, rgba(182, 12, 242, 0.15) 0%, transparent 100%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="portfolio-app-showcase-container container mx-auto px-6 md:px-12 lg:px-20 relative z-10 max-w-[1400px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 md:mb-28"
        >
          <HeadingTag
            ck="portfolio-section/app-showcase:1"
            tag="h2"
            className="uppercase font-bold mb-6"
            style={{
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
              fontSize: "clamp(36px, 8vw, 56px)",
              color: "#FFFFFF",
              lineHeight: "1.2",
              letterSpacing: "-1px",
            }}>{ct("portfolio-section/app-showcase:2", "Featured ")}<span style={{ color: "#3A82F7" }}>{ct("portfolio-section/app-showcase:3", "App Projects")}</span>
          </HeadingTag>
          <p
            style={{
              fontSize: "17px",
              color: "#A0A0A0",
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: "1.7",
              fontWeight: 400,
            }}
          >{ct(
            "portfolio-section/app-showcase:4",
            "Explore our latest mobile app developments with seamless user experiences and innovative features"
          )}</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-8 md:space-y-10"
        >
          {appPortfolioData.map((app) => (
            <motion.div
              key={app.id}
              variants={fadeInUp}
              className="portfolio-app-card rounded-[32px] my-[30px] overflow-hidden p-[8] md:p-[12] lg:p-[16] group transition-all duration-500 relative"
              style={{
                background: "linear-gradient(135deg, #FFFFFF 0%, #F8F9FB 100%)",
                boxShadow:
                  "0 10px 40px rgba(0, 0, 0, 0.08), 0 0 1px rgba(0, 0, 0, 0.05)",
                border: "1px solid rgba(58, 130, 247, 0.1)",
              }}
              whileHover={{
                y: -8,
                boxShadow:
                  "0 30px 80px rgba(0, 0, 0, 0.12), 0 0 1px rgba(58, 130, 247, 0.2)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: isLargeScreen ? "row" : "column",
                  gap: isLargeScreen ? "12px" : "16px",
                  alignItems: "stretch",
                }}
              >
                {/* Left Side - Image */}
                <motion.div
                  variants={fadeInUp}
                  style={{
                    width: isLargeScreen ? "35%" : "100%",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      borderRadius: "24px",
                      overflow: "hidden",
                      height: "100%",
                      minHeight: isLargeScreen ? "auto" : "250px",
                      boxShadow:
                        "0 15px 50px rgba(58, 130, 247, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
                      border: "1px solid rgba(58, 130, 247, 0.2)",
                      transition: "all 0.5s ease",
                    }}
                  >
                    <Image
                      src={app.image}
                      alt={`${app.name} app mockup screenshot`}
                      width={350}
                      height={350}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.7s ease",
                      }}
                      unoptimized
                    />
                  </div>
                </motion.div>

                {/* Right Side - Content */}
                <motion.div
                  variants={fadeInUp}
                  style={{
                    width: isLargeScreen ? "65%" : "100%",
                    marginLeft: isLargeScreen ? "10px" : "0px",
                    display: "flex",
                    flexDirection: "column",
                    gap: isLargeScreen ? "5px" : "8px",
                    position: "relative",
                  }}
                >
                  {/* App Logo - Overlaying Tags on Left */}
                  {app.logo && (
                    <div
                      style={{
                        position: "absolute",
                        right: "10px",
                        top: "10px",
                        zIndex: 20,
                      }}
                    >
                      <Image
                        src={app.logo}
                        alt={`${app.name} app logo`}
                        width={50}
                        height={50}
                        style={{
                          width: isLargeScreen ? "48px" : "40px",
                          height: isLargeScreen ? "48px" : "40px",
                          borderRadius: "8px",
                          objectFit: "contain",
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                        }}
                        unoptimized
                      />
                    </div>
                  )}

                  {/* Tags */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: isLargeScreen ? "3px" : "6px",
                      margin: isLargeScreen ? "10px 0" : "12px 0",
                    }}
                  >
                    {app.tags.map((tag, idx) => (
                      <motion.span
                        key={idx}
                        whileHover={{ scale: 1.08, y: -2 }}
                        style={{
                          padding: isLargeScreen ? "4px 10px" : "4px 12px",
                          borderRadius: "9999px",
                          background:
                            "linear-gradient(135deg, #B60CF2 0%, #3444DA 100%)",
                          color: "#FFFFFF",
                          boxShadow:
                            "0 8px 25px rgba(182, 12, 242, 0.35), 0 0 1px rgba(255, 255, 255, 0.3) inset",
                          border: "1px solid rgba(255, 255, 255, 0.2)",
                          fontSize: "11px",
                          fontWeight: "bold",
                          letterSpacing: "0.8px",
                          cursor: "default",
                          transition: "all 0.3s ease",
                        }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Title */}
                  <HeadingTag
                    ck="portfolio-section/app-showcase:5"
                    tag="h3"
                    className="uppercase font-bold leading-tight flex flex-wrap my-[10px]"
                    style={{
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      fontSize: "clamp(24px, 5vw, 34px)",
                      fontWeight: 700,
                      color: "#1A1A1A",
                      lineHeight: "1.5",
                      letterSpacing: "-0.8px",
                      background:
                        "linear-gradient(135deg, #000000 0%, #3A82F7 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}>
                    {app.name}
                  </HeadingTag>

                  {/* Subtitle */}
                  <p
                    style={{
                      fontSize: "15px",
                      color: "#3A82F7",
                      fontWeight: 700,
                      // lineHeight: "1.6",
                      // letterSpacing: "0.5px",
                      textTransform: "uppercase",
                    }}
                  >
                    {app.subtitle}
                  </p>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: "15px",
                      color: "#555555",
                      lineHeight: "1.8",
                      fontWeight: 400,
                      letterSpacing: "0.2px",
                      paddingTop: "10px",
                      paddingBottom: "10px",
                    }}
                  >
                    {app.description}
                  </p>

                  {/* App Store Buttons */}
                  {(app.appStore || app.googlePlay) && (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: isLargeScreen ? "row" : "column",
                        flexWrap: "wrap",
                        gap: isLargeScreen ? "10px" : "12px",
                        paddingTop: isLargeScreen ? "16px" : "20px",
                      }}
                    >
                      {app.appStore && (
                        <motion.a
                          href={withSlash(app.appStore)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: isLargeScreen
                              ? "flex-start"
                              : "center",
                            transition: "all 0.3s ease",
                          }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Image
                            src={ct(
                              "portfolio-section/app-showcase:6",
                              "/assets/portfolio/AppDesign/AppStoreButton.webp"
                            )}
                            alt={ct("portfolio-section/app-showcase:7", "Apple App Store")}
                            width={160}
                            height={48}
                            style={{
                              height: isLargeScreen ? "48px" : "40px",
                              width: "auto",
                              objectFit: "contain",
                            }}
                            unoptimized
                          />
                        </motion.a>
                      )}
                      {app.googlePlay && (
                        <motion.a
                          href={withSlash(app.googlePlay)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: isLargeScreen
                              ? "flex-start"
                              : "center",
                            transition: "all 0.3s ease",
                          }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Image
                            src={ct(
                              "portfolio-section/app-showcase:8",
                              "/assets/portfolio/AppDesign/PlayStoreButton.webp"
                            )}
                            alt={ct("portfolio-section/app-showcase:9", "Google Play Store")}
                            width={160}
                            height={48}
                            style={{
                              height: isLargeScreen ? "48px" : "40px",
                              width: "auto",
                              objectFit: "contain",
                            }}
                            unoptimized
                          />
                        </motion.a>
                      )}
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
