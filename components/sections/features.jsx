"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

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

const services__d = [
  {
    number: "01",
    title: "Branding & Identity Design",
    description: "Enhance your visibility with consistent branding.",
    link: "/services/branding-services",
    features: [
      "Enhance your visibility with consistent branding wherever your business appears.",
      "Create professional logos, color schemes, and brand guidelines.",
      "Stand out from competitors with a unique, tailored brand identity.",
      "The marketing plan is to position itself as a full service branding agency.",
    ],
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "We build custom, high-performance websites that drive results.",
    link: "/services/website-development",
    features: [
      "We build custom, high-performance websites that drive results.",
      "Mobile-friendly layouts that interest users.",
      "SEO-based websites to boost visibility and traffic.",
      "The industry leader and reputable web design agency among customers all over the globe.",
    ],
  },
  {
    number: "03",
    title: "SEO & Digital Marketing",
    description: "Sustainable ranking strategies that are driven by keywords.",
    link: "/services/digital-marketing",
    features: [
      "Sustainable ranking strategies that are driven by keywords.",
      "Generating leads at a quantifiable ROI.",
      "Marketing on social media to the audience.",
      "A digital brand development agency provides all the digital strategies.",
    ],
  },
  {
    number: "04",
    title: "Motion Graphics / Video Editing",
    description: "Involving animation to attract attention.",
    link: "/services/motion-graphics",
    features: [
      "Involving animation to attract attention.",
      "Website and social media story-based video.",
      "Marketing campaign creative images.",
      "Good graphics that have been prepared by a full service creative agency.",
    ],
  },
  {
    number: "05",
    title: "Logo Design",
    description: "Renowned and unique logo ideas.",
    link: "/services/logo-design",
    features: [
      "Renowned and unique logo ideas.",
      "Print and online scalable designs.",
      "In line with the story and values of your brand.",
      "Professionally done through a well-established branding and design firm.",
    ],
  },
  {
    number: "06",
    title: "Illustrations",
    description: "Books, campaigns, and websites with unique illustrations.",
    link: "/services/illustration",
    features: [
      "Books, campaigns, and websites with unique illustrations.",
      "Concept art and character design according to your requirements.",
      "Custom-made images that enhance the brand narrative.",
      "This is a subset of our graphic designing services in USA.",
    ],
  },
  {
    number: "07",
    title: "Copywriting Services",
    description: "Converting persuasive material.",
    link: "/services/copywriting",
    features: [
      "Converting persuasive material.",
      "Web and blog writing that is favorable in SEO.",
      "Sales-based creative ad copy.",
      "Communicating in your brand voice.",
    ],
  },
  {
    number: "08",
    title: "Mobile Application Design & Development",
    description: "Streamlined iOS and Android applications.",
    link: "/services/app-development",
    features: [
      "Streamlined iOS and Android applications.",
      "Effortless user-friendly interfaces.",
      "Rapid, reliable business expansion solutions.",
      "Created and built by one of the top app design firms.",
    ],
  },
  {
    number: "09",
    title: "E-commerce Solutions",
    description: "Personalized online stores that work towards conversions.",
    link: "/services/ecommerce",
    features: [
      "Personalized online stores that work towards conversions.",
      "Ensure payment gateways are in order to create customer confidence.",
      "Easy navigation and checkout process.",
      "Constructed using the skills of the top web design company in USA.",
    ],
  },
  {
    number: "10",
    title: "Marketing Collateral",
    description: "Designing brochures, flyers, and posters.",
    link: "/services/marketing-collateral",
    features: [
      "Designing brochures, flyers, and posters.",
      "Corporate documents and presentations that are of a professional nature.",
      "Designs in packaging that attract the attention of buyers.",
      "Branded digital and print content that raises your brand.",
    ],
  },
  {
    number: "11",
    title: "AI Development",
    description: "Custom artificial intelligence and machine learning solutions.",
    link: "/services/ai-development",
    features: [
      "Custom machine learning models and AI planning tailored to business goals.",
      "Intelligent AI chatbots and virtual assistants for seamless customer interaction.",
      "Automated workflow processes that increase speed and operational efficiency.",
      "Seamless integration of advanced AI technology into existing software platforms.",
    ],
  },
  {
    number: "12",
    title: "Blockchain Development",
    description: "Secure decentralized blockchain systems and smart contracts.",
    link: "/services/blockchain-development",
    features: [
      "Secure smart contract development and automated decentralized protocols.",
      "Custom Web3 application (dApp) development across major blockchain networks.",
      "Tokenomics architecture, NFT smart contracts, and crypto ecosystem solutions.",
      "Enterprise blockchain integration with robust security and immutability.",
    ],
  },
  {
    number: "13",
    title: "Cloud Computing",
    description: "Scalable cloud infrastructure, migration, and management.",
    link: "/services/cloud-computing",
    features: [
      "Cloud architecture design and deployment on AWS, Microsoft Azure, and Google Cloud.",
      "Seamless database and application migration with zero downtime.",
      "High-availability server infrastructure with automated auto-scaling.",
      "24/7 cloud monitoring, cost optimization, and enterprise security management.",
    ],
  },
  {
    number: "14",
    title: "Game Development",
    description: "Immersive 2D and 3D games for mobile, web, and desktop.",
    link: "/services/game-development",
    features: [
      "Cross-platform game development using Unity and Unreal Engine.",
      "Custom 2D/3D art asset creation, character modeling, and animation.",
      "Multiplayer networking, leaderboard integration, and in-game economy physics.",
      "End-to-end publishing and optimization for iOS, Android, PC, and WebGL.",
    ],
  },
  {
    number: "15",
    title: "Merchandise Design",
    description: "Custom apparel, promotional items, and branded merchandise.",
    link: "/services/merchandise-design",
    features: [
      "Custom apparel design including t-shirts, hoodies, caps, and uniforms.",
      "Branded corporate gifts, promotional giveaways, and event merchandise.",
      "High-resolution vector print-ready files optimized for silk screen and embroidery.",
      "Cohesive packaging and unboxing experience designed for brand loyalty.",
    ],
  },
];

export function Features() {
  const ct = useCt();
  const services = useContentList("sections/features:1", services__d);
  const [expandedService, setExpandedService] = useState(0);
  const router = useRouter();

  return (
    <section
      id="services"
      className="features-section relative bg-black py-[24] md:py-[32] overflow-hidden px-[40] sm:px-8 lg:px-[40px]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="space-y-8 w-full">
            <motion.div variants={fadeInUp}>
              <HeadingTag
                ck="sections/features:2"
                tag="h2"
                className="features-header flex flex-row justify-space-between align-center items-center w-full"
                style={{ justifyContent: "space-between", margin: 0 }}>
                <div className="features-what-we-do flex flex-start items-center">
                  <span
                    className="features-label uppercase tracking-wider"
                    style={{
                      color: "#3A82F7",
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      fontSize: "clamp(18px, 4vw, 35px)",
                      fontWeight: 800,
                    }}
                  >{ct("sections/features:3", "WHAT WE DO?")}{" "}
                  </span>
                </div>
                <div className="features-titles flex justify-center items-center flex-col">
                  <div className="">
                    <span
                      className="features-discover uppercase"
                      style={{
                        color: "#FFFFFF",
                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                        fontWeight: 800,
                      }}
                    >
                      {" "}{ct("sections/features:4", "DISCOVER OUR")}{" "}
                    </span>
                  </div>

                  <div className="flex items-center justify-center">
                    <div className="flex">
                      <span
                        className="features-services uppercase"
                        style={{
                          color: "#3A82F7",
                          fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                          fontWeight: 800,
                        }}
                      >{ct("sections/features:5", "SERVICES")}</span>
                    </div>
                  </div>
                </div>
              </HeadingTag>
            </motion.div>
          </div>

          {/* Services List */}
          <motion.div
            variants={staggerContainer}
            className="space-y-0 max-w-7xl mx-auto mt-[16px]"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={fadeInUp} className="group">
                {/* Service Header */}
                <div
                  className="flex items-center justify-between py-[12px] px-[20px] sm:px-[10px] md:px-[10px] cursor-pointer transition-all duration-300 rounded-lg gap-4"
                  onClick={() =>
                    setExpandedService(expandedService === index ? null : index)
                  }
                  style={{
                    background:
                      expandedService === index
                        ? "linear-gradient(135deg, rgba(58, 130, 247, 0.1) 0%, rgba(182, 12, 242, 0.08) 100%)"
                        : "transparent",
                    border:
                      expandedService === index
                        ? "1px solid rgba(58, 130, 247, 0.3)"
                        : "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                  onMouseEnter={(e) => {
                    if (expandedService !== index) {
                      e.currentTarget.style.background =
                        "rgba(255, 255, 255, 0.02)";
                      e.currentTarget.style.borderColor =
                        "rgba(58, 130, 247, 0.2)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (expandedService !== index) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.borderColor =
                        "rgba(255, 255, 255, 0.1)";
                    }
                  }}
                >
                  {/* Left Section - Number and Title */}
                  <div className="features-service-row flex items-center gap-4 lg:gap-6 flex-1">
                    <span
                      className="features-service-number text-white/40 font-mono"
                      style={{
                        fontSize: "clamp(12px, 2vw, 18px)",
                        fontWeight: 400,
                        minWidth: "clamp(30px, 5vw, 60px)",
                      }}
                    >
                      {service.number}
                    </span>

                    <HeadingTag
                      ck="sections/features:6"
                      tag="h3"
                      className="features-service-title uppercase"
                      style={{
                        color: "#FFFFFF",
                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                        fontSize: "clamp(14px, 3vw, 28px)",
                        fontWeight: 400,
                        lineHeight: "1.2",
                        letterSpacing: "-0.02em",
                      }}>
                      {service.title}
                    </HeadingTag>
                  </div>

                  {/* Right Section - Expand/Collapse Chevron Arrow */}
                  <div className="features-arrow-wrapper flex items-center justify-end flex-shrink-0 ml-2 lg:ml-6">
                    <div
                      className="features-arrow-btn arrow-container1 relative z-10 overflow-hidden rounded-full transition-all duration-700"
                      style={{
                        width: "clamp(36px, 6vw, 48px)",
                        height: "clamp(36px, 6vw, 48px)",
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        background:
                          "linear-gradient(135deg, #3444DA 0%, #3444DA 50%, #FFFFFF 50%, #FFFFFF 100%)",
                        backgroundSize: "200% 200%",
                        backgroundPosition: "0% 0%",
                        transition:
                          "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), background-position 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.5s ease",
                        transform:
                          expandedService === index
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="48"
                        height="48"
                        viewBox="0 0 54 54"
                        fill="none"
                        className="transition-all duration-800 relative z-10"
                      >
                        <circle cx="27" cy="27" r="27" fill="transparent" />
                        <path
                          d="M20 27h14m-6-6l6 6-6 6"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="transition-colors duration-800"
                          style={{
                            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
                            stroke:
                              expandedService === index ? "#FFFFFF" : "white",
                          }}
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Expandable Features Section */}
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{
                    opacity: expandedService === index ? 1 : 0,
                    height: expandedService === index ? "auto" : 0,
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  style={{
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      padding: "0 1rem 2rem 1rem",
                      borderTop: "1px solid rgba(58, 130, 247, 0.2)",
                      marginTop: "0.5rem",
                    }}
                  >
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                      }}
                    >
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{
                            opacity: expandedService === index ? 1 : 0,
                            x: expandedService === index ? 0 : -20,
                          }}
                          transition={{
                            duration: 0.3,
                            delay: featureIndex * 0.05,
                          }}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "1rem",
                            padding: "1rem 0",
                            borderBottom:
                              featureIndex < service.features.length - 1
                                ? "1px solid rgba(255, 255, 255, 0.05)"
                                : "none",
                          }}
                        >
                          <span
                            style={{
                              color: "#3A82F7",
                              fontSize: "20px",
                              fontWeight: "bold",
                              flexShrink: 0,
                              marginTop: "2px",
                            }}
                          >
                            ●
                          </span>
                          <span
                            style={{
                              color: "rgba(255, 255, 255, 0.8)",
                              fontFamily: "Inter, sans-serif",
                              fontSize: "16px",
                              fontWeight: 400,
                              lineHeight: "1.6",
                            }}
                          >
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Explore Button (Only Visible When Toggle is ON) */}
                    <div style={{ marginTop: "24px", textAlign: "left" }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(withSlash(service.link));
                        }}
                        className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
                        style={{
                          height: "48px",
                          padding: "0 16px",
                          gap: "4px",
                          backgroundColor: "#FFFFFF",
                          borderRadius: "27px",
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                          border: "none",
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                          background:
                            "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3444DA 50%, #3444DA 100%)",
                          backgroundSize: "300% 300%",
                          backgroundPosition: "0% 0%",
                          transition:
                            "all 0.7s cubic-bezier(0.4, 0, 0.2, 1), background-position 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                          position: "relative",
                          zIndex: 1,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundPosition = "100% 100%";
                          const arrowDiv =
                            e.currentTarget.querySelector(".arrow-container");
                          if (arrowDiv) arrowDiv.style.backgroundPosition = "100% 100%";
                          const textSpan =
                            e.currentTarget.querySelector(".cta-text");
                          if (textSpan) textSpan.style.color = "#FFFFFF";
                          const arrowPath =
                            e.currentTarget.querySelector(".arrow-container path");
                          if (arrowPath) arrowPath.style.stroke = "#3444DA";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundPosition = "0% 0%";
                          const arrowDiv =
                            e.currentTarget.querySelector(".arrow-container");
                          if (arrowDiv) arrowDiv.style.backgroundPosition = "0% 0%";
                          const textSpan =
                            e.currentTarget.querySelector(".cta-text");
                          if (textSpan) textSpan.style.color = "#000000";
                          const arrowPath =
                            e.currentTarget.querySelector(".arrow-container path");
                          if (arrowPath) arrowPath.style.stroke = "#FFFFFF";
                        }}
                      >
                        <span
                          className="cta-text relative z-10 font-semibold transition-colors duration-700 group-hover:text-white"
                          style={{
                            fontSize: "14px",
                            fontWeight: 600,
                            lineHeight: "20px",
                            color: "#000000",
                            fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                          }}
                        >{ct("sections/features:7", "Explore")}</span>
                        <div
                          className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180"
                          style={{
                            width: "40px",
                            height: "40px",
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
                            width="40"
                            height="40"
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
                              className="transition-colors duration-800 group-hover:stroke-[#FFFFFF]"
                              style={{
                                stroke: "#FFFFFF",
                                filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
                              }}
                            />
                          </svg>
                        </div>
                      </button>
                    </div>
                  </div>
                </motion.div>

                {/* Separator Line */}
                {index < services.length - 1 && (
                  <div
                    style={{
                      height: "1px",
                      background:
                        "linear-gradient(90deg, rgba(58, 130, 247, 0) 0%, rgba(58, 130, 247, 0.3) 50%, rgba(58, 130, 247, 0) 100%)",
                      margin: "0.5rem 0",
                    }}
                  />
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile Responsive Styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .features-section {
            padding: 60px 160px !important;
          }
          .features-header {
            flex-direction: column !important;
            gap: 24px !important;
            align-items: center !important;
          }
          .features-what-we-do {
            justify-content: center !important;
          }
          .features-titles {
            align-items: center !important;
          }
          .features-discover {
            text-align: center !important;
          }
          .features-services {
            text-align: center !important;
          }
          .features-service-title {
            font-size: 14px !important;
            line-height: 1.4 !important;
            letter-spacing: 0 !important;
          }
        }
        @media (max-width: 480px) {
          .features-section {
            padding: 40px 12px !important;
          }
          .features-label {
            font-size: 26px !important;
          }
          .features-discover {
            font-size: 26px !important;
          }
          .features-services {
            font-size: 26px !important;
          }
          .features-service-title {
            font-size: 12px !important;
            line-height: 1.5 !important;
          }
        }
        @media (max-width: 380px) {
          .features-service-title {
            font-size: 11px !important;
            line-height: 1.5 !important;
          }
        }
      `}</style>
    </section>
  );
}