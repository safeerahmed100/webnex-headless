"use client";
import { motion } from "framer-motion";
import React from "react";
import { packagesData as packagesData__d } from "@/lib/packagesData";
import { InquiryModal } from "@/components/shared/inquiry-modal";

import { HeadingTag, useContentList, useCt, useContentListGroup } from "@/components/content/content-provider";

const categories__d = [
  { id: "website", label: "Website Design" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "logo", label: "Logo Design" },
  { id: "seo", label: "SEO" },
  { id: "social", label: "Social Media" },
];

export function PackagesList({ activeCategory, setActiveCategory }) {
  const packagesData = useContentListGroup("lib/packagesData:1", packagesData__d);
  const ct = useCt();
  const categories = useContentList("packages-section/packages-list:1", categories__d);
  const packages = packagesData[activeCategory] || [];

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedPackage, setSelectedPackage] = React.useState(null);
  const [billingCycle, setBillingCycle] = React.useState("monthly");

  // Carousel ref for navigation
  const carouselRef = React.useRef(null);

  // Scroll carousel left/right
  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 300; // pixels to scroll
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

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

  React.useEffect(() => {
    setBillingCycle("monthly");
  }, [activeCategory]);

  return (
    <section
      className="packages-list-section relative py-24 md:py-40 overflow-hidden"
      style={{
        background: "#000000",
      }}
    >
      {/* Background Effects */}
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
              "radial-gradient(circle, rgba(52, 68, 218, 0.15) 0%, transparent 100%)",
            filter: "blur(100px)",
          }}
        />
      </div>

      <div
        className="packages-list-container"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 2rem",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            marginBottom: "3rem",
            marginTop: "2rem",
          }}
        >
          <div
            className="packages-category-tabs"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              justifyContent: "center",
              marginBottom: "2rem",
            }}
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "25px",
                  border:
                    activeCategory === category.id
                      ? "2px solid #3A82F7"
                      : "2px solid rgba(255, 255, 255, 0.2)",
                  background:
                    activeCategory === category.id
                      ? "rgba(58, 130, 247, 0.2)"
                      : "transparent",
                  color: "#FFFFFF",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "clamp(12px, 2vw, 14px)",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  if (activeCategory !== category.id) {
                    e.currentTarget.style.borderColor =
                      "rgba(58, 130, 247, 0.5)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeCategory !== category.id) {
                    e.currentTarget.style.borderColor =
                      "rgba(255, 255, 255, 0.2)";
                  }
                }}
              >
                {category.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {activeCategory === "seo" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              marginBottom: "3rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { id: "monthly", label: ct("packages-section/packages-list:2", "Monthly") },
              { id: "Quarterly", label: ct("packages-section/packages-list:3", "Quarterly (15% off)") },
              { id: "Bi-Annual", label: ct("packages-section/packages-list:4", "Bi-Annual (25% off)") },
              { id: "Annual", label: ct("packages-section/packages-list:5", "Annual (33% off)") },
            ].map((cycle) => (
              <button
                key={cycle.id}
                onClick={() => setBillingCycle(cycle.id)}
                style={{
                  padding: "8px 20px",
                  borderRadius: "30px",
                  border: billingCycle === cycle.id ? "1px solid rgba(58, 130, 247, 0.8)" : "1px solid rgba(255,255,255,0.2)",
                  background: billingCycle === cycle.id ? "rgba(58, 130, 247, 0.15)" : "transparent",
                  color: billingCycle === cycle.id ? "#3A82F7" : "rgba(255,255,255,0.7)",
                  fontSize: "14px",
                  fontWeight: billingCycle === cycle.id ? "600" : "400",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                {cycle.label}
              </button>
            ))}
          </motion.div>
        )}

        {/* Packages Carousel with Navigation */}

        <div
          className="packages-carousel-wrapper"
          style={{ position: "relative" }}
        >
          {/* Mobile Navigation Buttons */}
          <button
            className="carousel-nav-btn carousel-nav-prev"
            onClick={() => scrollCarousel("left")}
            aria-label={ct("packages-section/packages-list:6", "Previous packages")}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            className="carousel-nav-btn carousel-nav-next"
            onClick={() => scrollCarousel("right")}
            aria-label={ct("packages-section/packages-list:7", "Next packages")}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <motion.div
            ref={carouselRef}
            className="packages-carousel"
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
              marginBottom: "3rem",
            }}
          >
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                className="package-card"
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
                  e.currentTarget.style.borderColor = "rgba(58, 130, 247, 0.6)";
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
                  >{ct("packages-section/packages-list:8", "POPULAR")}</div>
                )}

                <HeadingTag
                  ck="packages-section/packages-list:9"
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

                {(() => {
                  let displayPrice = pkg.price;
                  let displayPeriod = pkg.period;
                  let discountBadge = null;

                  if (activeCategory === "seo" && billingCycle !== "monthly") {
                    const cycleMap = {
                      'Quarterly': { months: 3, discountStr: '15% OFF', discountRate: 0.85 },
                      'Bi-Annual': { months: 6, discountStr: '25% OFF', discountRate: 0.75 },
                      'Annual': { months: 12, discountStr: '33% OFF', discountRate: 0.67 }
                    };
                    const cycleData = cycleMap[billingCycle];
                    
                    if (cycleData) {
                      const numMatch = pkg.price.match(/[\d,.]+/);
                      if (numMatch) {
                        const basePrice = parseFloat(numMatch[0].replace(/,/g, ''));
                        if (!isNaN(basePrice) && basePrice > 0) {
                           const total = (basePrice * cycleData.months * cycleData.discountRate).toFixed(2);
                           
                           // Handle formatting for base strings like "Starting at $3,000+"
                           if (pkg.price.includes('Starting at')) {
                               displayPrice = `Starting at $${parseFloat(total).toLocaleString()}+`;
                           } else {
                               displayPrice = `$${parseFloat(total).toLocaleString()}`;
                           }
                        }
                      }
                      discountBadge = cycleData.discountStr;
                      displayPeriod = "";
                    }
                  }

                  return (
                    <div
                      style={{
                        marginBottom: "2rem",
                        paddingBottom: "2rem",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                        position: "relative"
                      }}
                    >
                      <div
                        style={{
                          color: "#3A82F7",
                          fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                          fontSize: "42px",
                          fontWeight: 400,
                          marginBottom: "0.5rem",
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          flexWrap: "wrap",
                        }}
                      >
                        <span>{displayPrice}</span>
                        {discountBadge && (
                          <span
                            style={{
                              background: "linear-gradient(135deg, #3A82F7 0%, #B60CF2 100%)",
                              color: "#FFFFFF",
                              fontSize: "12px",
                              fontWeight: "bold",
                              padding: "4px 10px",
                              borderRadius: "20px",
                              textTransform: "uppercase",
                              fontFamily: "Inter, sans-serif",
                              letterSpacing: "0.5px"
                            }}
                          >
                            {discountBadge}
                          </span>
                        )}
                      </div>
                      {/* {(displayPeriod || (activeCategory === "seo" && billingCycle === "monthly")) && (
                        <p
                          style={{
                            color: "rgba(255, 255, 255, 0.5)",
                            fontFamily: "Inter, sans-serif",
                            fontSize: "14px",
                          }}
                        >
                          {displayPeriod || "/month"}
                        </p>
                      )} */}
                    </div>
                  );
                })()}

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    marginBottom: "2rem",
                    maxHeight: "450px",
                    overflowY: "auto",
                    flex: 1,
                  }}
                >
                  {pkg.features
                    .filter((f) => typeof f !== 'string' || (!f.startsWith('sub:') && f !== 'heading:Subscription Options'))
                    .map((feature, i) => {
                      if (typeof feature === 'string' && feature.startsWith('heading:')) {
                      return (
                        <li
                          key={i}
                          style={{
                            color: "#FFFFFF",
                            fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                            fontSize: "16px",
                            padding: "1rem 0 0.25rem 0",
                            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                            marginBottom: "0.25rem",
                            marginTop: i === 0 ? "0" : "0.5rem"
                          }}
                        >
                          {feature.replace('heading:', '').trim()}
                        </li>
                      );
                    }
                    
                    return (
                      <li
                        key={i}
                        style={{
                          color: "rgba(255, 255, 255, 0.7)",
                          fontFamily: "Inter, sans-serif",
                          fontSize: "14px",
                          padding: "0.40rem 0",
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
                    );
                  })}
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
                    className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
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
                      cursor: "pointer",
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
                    >{ct("packages-section/packages-list:10", "Get Started")}</span>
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
        </div>
      </div>

      {/* Modal */}
      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={
          selectedPackage
            ? `${categories.find((c) => c.id === activeCategory)?.label} - ${selectedPackage.name}`
            : ""
        }
        packagePrice={selectedPackage?.price}
      />
    </section>
  );
}
