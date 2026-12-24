"use client";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { packagesData as packagesData__d } from "@/lib/packagesData";
import { InquiryModal } from "@/components/shared/inquiry-modal";

import { HeadingTag, useContentList, useCt, useContentListGroup } from "@/components/content/content-provider";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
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

// Service categories for the tablet selection
const serviceCategories__d = [
  { id: "logo", name: "Logo Design", active: false },
  { id: "website", name: "Website Design", active: true },
  { id: "ecommerce", name: "E-Commerce", active: false },
  { id: "seo", name: "SEO", active: false },
  { id: "social", name: "Social Media", active: false },
];

// Service Category Button Component
function ServiceButton({ service, isActive, onClick }) {
  return (
    <button
      onClick={() => onClick(service.id)}
      className="group transition-all duration-500 relative overflow-hidden"
      style={{
        padding: "12px 28px",
        borderRadius: "50px",
        border: isActive
          ? "2px solid rgba(58, 130, 247, 0.6)"
          : "2px solid rgba(255, 255, 255, 0.2)",
        background: isActive
          ? "linear-gradient(135deg, rgba(58, 130, 247, 0.2) 0%, #B60CF2 100%)"
          : "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        color: isActive ? "#3A82F7" : "rgba(255, 255, 255, 0.7)",
        fontFamily: "Inter, sans-serif",
        fontWeight: 600,
        fontSize: "clamp(14px, 2vw, 16px)",
        lineHeight: "1.5",
        whiteSpace: "nowrap",
        cursor: "pointer",
        position: "relative",
        zIndex: 10,
        transition:
          "all 0.5s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.5s ease, color 0.5s ease",
        boxShadow: isActive
          ? "0 8px 24px rgba(58, 130, 247, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
          : "0 4px 12px rgba(0, 0, 0, 0.1)",
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.borderColor = "rgba(58, 130, 247, 0.4)";
          e.currentTarget.style.background =
            "linear-gradient(135deg, rgba(58, 130, 247, 0.1) 0%, rgba(182, 12, 242, 0.08) 100%)";
          e.currentTarget.style.color = "rgba(255, 255, 255, 0.9)";
          e.currentTarget.style.boxShadow =
            "0 8px 24px rgba(58, 130, 247, 0.15)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
          e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
          e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
        }
      }}
    >
      {service.name}
    </button>
  );
}

export function Pricing() {
  const packagesData = useContentListGroup("lib/packagesData:1", packagesData__d);
  const ct = useCt();
  const serviceCategories = useContentList("website-development-section/pricing:1", serviceCategories__d);
  const [activeService, setActiveService] = useState("logo");
  const [canScroll, setCanScroll] = useState(false);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const scrollContainerRef = useRef(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  const currentPlans = packagesData[activeService] || packagesData.logo;

  // Open modal
  const openModal = (pkg) => {
    setSelectedPackage(pkg);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPackage(null);
  };

  useEffect(() => {
    const checkScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollWidth, clientWidth } = scrollContainerRef.current;
        setCanScroll(scrollWidth > clientWidth);
      }
    };

    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [activeService]);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      // Hide indicator when scrolled to the end
      setShowScrollIndicator(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  return (
    <section
      id="pricing"
      className="relative py-24 md:py-32 overflow-hidden mt-[100px] md:mt-[44px]"
      style={{
        background: "#000000",
        paddingRight: "150px",
        paddingLeft: "150px",
      }}
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-16"
        >
          {/* Section Header - Similar to Features Section */}
          <div className="space-y-8 w-full">
            <motion.div variants={fadeInUp}>
              <div
                className="flex flex-row justify-space-between align-center items-center w-full"
                style={{ justifyContent: "space-between" }}
              >
                <div className="flex flex-start items-center">
                  <div
                    className="uppercase tracking-wider"
                    style={{
                      color: "#3A82F7",
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      fontSize: "35px",
                      fontWeight: 800,
                    }}
                  >{ct("website-development-section/pricing:2", "OUR PRICING")}</div>
                </div>
                <div className="flex   flex-col">
                  <div className="">
                    <span
                      className="uppercase"
                      style={{
                        color: "#FFFFFF",
                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                        fontSize: "clamp(30px, 12vw, 80px)",
                        fontWeight: 800,
                        lineHeight: "120px",
                      }}
                    >{ct("website-development-section/pricing:3", "START WITH")}</span>
                     
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="flex">
                      <span
                        className="uppercase"
                        style={{
                          color: "#3A82F7",
                          fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                          fontSize: "clamp(40px, 12vw, 80px)",
                          fontWeight: 800,
                          lineHeight: "120px",
                        }}
                      >{ct("website-development-section/pricing:4", "AFFORDABLE PRICE")}</span>
                      {/* Blue Sphere */}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Service Category Tabs */}
          <motion.div
            variants={fadeInUp}
            className="flex justify-center items-center"
            style={{
              marginTop: "80px",
              marginBottom: "40px",
              position: "relative",
              zIndex: 20,
              width: "100%",
              paddingLeft: "2rem",
              paddingRight: "2rem",
            }}
          >
            <div
              className="flex justify-center items-center flex-wrap gap-3"
              style={{
                maxWidth: "100%",
                borderRadius: "60px",
                border: "1px solid rgba(58, 130, 247, 0.3)",
                background:
                  "linear-gradient(135deg, rgba(58, 130, 247, 0.05) 0%, rgba(182, 12, 242, 0.03) 100%)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                padding: "1rem 1.5rem",
                boxShadow: "0 8px 32px rgba(58, 130, 247, 0.1)",
              }}
            >
              {serviceCategories.map((service) => (
                <ServiceButton
                  key={service.id}
                  service={service}
                  isActive={activeService === service.id}
                  onClick={setActiveService}
                />
              ))}
            </div>
          </motion.div>

          {/* Pricing Cards - Horizontal Layout */}
          <div style={{ position: "relative", width: "100%" }}>
            <motion.div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{
                display: "flex",
                gap: "2rem",
                overflowX: "auto",
                paddingBottom: "1.5rem",
                paddingTop: "1rem",
                scrollBehavior: "smooth",
                WebkitOverflowScrolling: "touch",
                scrollbarWidth: "thin",
                scrollbarColor:
                  "rgba(58, 130, 247, 0.5) rgba(255, 255, 255, 0.1)",
                marginTop: "40px",
                width: "100%",
                paddingLeft: "2rem",
                paddingRight: "2rem",
                boxSizing: "border-box",
              }}
            >
              {currentPlans.map((pkg, index) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 60, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                  style={{
                    background: pkg.highlighted
                      ? "linear-gradient(135deg, rgba(58, 130, 247, 0.15) 0%, rgba(182, 12, 242, 0.1) 100%)"
                      : "rgba(255, 255, 255, 0.05)",
                    border: pkg.highlighted
                      ? "2px solid rgba(58, 130, 247, 0.4)"
                      : "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "20px",
                    padding: "2.5rem",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    position: "relative",
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                    minWidth: "clamp(280px, 90vw, 350px)",
                    maxWidth: "clamp(280px, 90vw, 350px)",
                    flexShrink: 0,
                    display: "flex",
                    flexDirection: "column",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(58, 130, 247, 0.6)";
                    e.currentTarget.style.boxShadow =
                      "0 20px 50px rgba(58, 130, 247, 0.2)";
                    e.currentTarget.style.transform = "translateY(-5px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = pkg.highlighted
                      ? "rgba(58, 130, 247, 0.4)"
                      : "rgba(255, 255, 255, 0.1)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {pkg.highlighted && (
                    <div
                      style={{
                        position: "absolute",
                        top: "1rem",
                        right: "1rem",
                        background: "linear-gradient(135deg, #3A82F7, #B60CF2)",
                        color: "white",
                        padding: "0.5rem 1rem",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "bold",
                        letterSpacing: "0.5px",
                      }}
                    >{ct("website-development-section/pricing:5", "POPULAR")}</div>
                  )}

                  <HeadingTag
                    ck="website-development-section/pricing:6"
                    tag="h3"
                    style={{
                      color: "#FFFFFF",
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      fontSize: "28px",
                      fontWeight: 400,
                      marginBottom: "0.5rem",
                    }}>
                    {pkg.name}
                  </HeadingTag>

                  <p
                    style={{
                      color: "rgba(255, 255, 255, 0.6)",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "14px",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {pkg.description}
                  </p>

                  <div
                    style={{
                      marginBottom: "2rem",
                      paddingBottom: "2rem",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    <div
                      style={{
                        color: "#3A82F7",
                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                        fontSize: "42px",
                        fontWeight: 400,
                        marginBottom: "0.5rem",
                      }}
                    >
                      {pkg.price}
                    </div>
                    {pkg.period && (
                      <p
                        style={{
                          color: "rgba(255, 255, 255, 0.5)",
                          fontFamily: "Inter, sans-serif",
                          fontSize: "14px",
                        }}
                      >
                        {pkg.period}
                      </p>
                    )}
                  </div>

                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      marginBottom: "2rem",
                      maxHeight: "250px",
                      overflowY: "auto",
                      flex: 1,
                    }}
                  >
                    {pkg.features.map((feature, i) => (
                      <li
                        key={i}
                        style={{
                          color: "rgba(255, 255, 255, 0.7)",
                          fontFamily: "Inter, sans-serif",
                          fontSize: "14px",
                          padding: "0.75rem 0",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.75rem",
                        }}
                      >
                        <span
                          style={{
                            color: "#3A82F7",
                            fontWeight: "bold",
                            flexShrink: 0,
                          }}
                        >
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginTop: "auto",
                    }}
                  >
                    <button
                      onClick={() => openModal(pkg)}
                      className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden cursor-pointer"
                      style={{
                        height: "58px",
                        padding: "0 20px",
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
                        const arrowDiv =
                          e.currentTarget.querySelector(".arrow-container");
                        if (arrowDiv) {
                          arrowDiv.style.backgroundPosition = "100% 100%";
                        }
                        const textSpan =
                          e.currentTarget.querySelector(".cta-text");
                        if (textSpan) {
                          textSpan.style.color = "#FFFFFF";
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundPosition = "0% 0%";
                        const arrowDiv =
                          e.currentTarget.querySelector(".arrow-container");
                        if (arrowDiv) {
                          arrowDiv.style.backgroundPosition = "0% 0%";
                        }
                        const textSpan =
                          e.currentTarget.querySelector(".cta-text");
                        if (textSpan) {
                          textSpan.style.color = "#000000";
                        }
                      }}
                    >
                      <span
                        className="cta-text relative z-10 transition-colors duration-700 group-hover:text-white"
                        style={{
                          color: "#000",
                          fontFamily: "Bricolage Grotesque",
                          fontSize: "18px",
                          fontWeight: "600",
                          lineHeight: "normal",
                          textDecoration: "none",
                          textDecorationLine: "none",
                          textUnderlineOffset: "unset",
                        }}
                      >{ct("website-development-section/pricing:7", "Get Started")}</span>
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
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Scroll Indicator Arrow */}
            {canScroll && showScrollIndicator && (
              <motion.div
                initial={{ opacity: 0, x: 0 }}
                animate={{ opacity: 1, x: [0, 8, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  position: "absolute",
                  right: "2rem",
                  bottom: "1rem",
                  zIndex: 30,
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    background:
                      "linear-gradient(135deg, rgba(58, 130, 247, 0.2) 0%, rgba(182, 12, 242, 0.15) 100%)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    padding: "0.75rem 1rem",
                    borderRadius: "50px",
                    border: "1px solid rgba(58, 130, 247, 0.3)",
                    boxShadow: "0 8px 24px rgba(58, 130, 247, 0.15)",
                  }}
                >
                  <span
                    style={{
                      color: "rgba(255, 255, 255, 0.7)",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                    }}
                  >{ct("website-development-section/pricing:8", "Scroll")}</span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                      stroke: "#3A82F7",
                      strokeWidth: "2.5",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                    }}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={
          selectedPackage ? `Website Development - ${selectedPackage.name}` : ""
        }
        packagePrice={selectedPackage?.price}
      />
    </section>
  );
}
