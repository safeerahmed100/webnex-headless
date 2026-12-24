"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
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
  { id: "logo", name: "Logo Design", active: true },
  { id: "web", name: "Web Design", active: false },
  { id: "ecommerce", name: "E-Commerce", active: false },
  { id: "seo", name: "SEO", active: false },
  { id: "social", name: "Social Media", active: false },
  { id: "branding", name: "Branding", active: false },
  { id: "animations", name: "Animations", active: false },
  { id: "merchandise", name: "Merchandise", active: false },
];

// Pricing plans for each service
const pricingPlans__d = {
  logo: [
    {
      name: "Basic",
      price: "$49",
      features: [
        "1 expert designer",
        "2 initial logo designs",
        "3 revision rounds",
        "Logo sized for social media",
        "Full rights to your design",
        "Fonts and color codes",
      ],
      popular: false,
    },
    {
      name: "Bronze",
      price: "$99",
      features: [
        "4 initial logo designs",
        "2 expert designers",
        "Unlimited revisions",
        "Dedicated project manager",
        "Logo sized for social media",
        "Full rights to your design",
        "Fonts and color codes",
        "File types: .jpg, .png, .pdf & vectors (.eps, .ai)",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: "$149",
      features: [
        "6 initial logo designs",
        "3 expert designers",
        "Unlimited revisions",
        "Dedicated project manager",
        "Brand guidelines",
        "Business card design",
        "Letterhead design",
        "Social media kit",
        "File types: .jpg, .png, .pdf & vectors (.eps, .ai)",
      ],
      popular: false,
    },
  ],
  web: [
    {
      name: "Basic",
      price: "$299",
      features: [
        "5 page website",
        "Responsive design",
        "Basic SEO",
        "Contact form",
        "Social media integration",
        "Mobile optimization",
      ],
      popular: false,
    },
    {
      name: "Bronze",
      price: "$599",
      features: [
        "10 page website",
        "Custom design",
        "Advanced SEO",
        "Content management system",
        "Analytics integration",
        "Speed optimization",
        "Security features",
        "Email integration",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: "$999",
      features: [
        "Unlimited pages",
        "E-commerce ready",
        "Premium support",
        "Custom functionality",
        "Database integration",
        "Payment gateway setup",
        "Inventory management",
        "Advanced analytics",
        "Priority support",
      ],
      popular: false,
    },
  ],
  // Add more service plans as needed
};

// Service Category Button Component
function ServiceButton({ service, isActive, onClick }) {
  return (
    <button
      onClick={() => onClick(service.id)}
      className={`transition-all duration-300 ${
        isActive ? "text-black" : "text-white hover:text-gray-300"
      }`}
      style={{
        minWidth: "150px",
        color: "white",
        height: "auto",
        borderRadius: "130px",
        background: isActive
          ? "linear-gradient(89.81deg, #B60CF2 0.91%, #3444DA 106.15%)"
          : "transparent",
        // boxShadow: "0px 0px 12.03px 0px rgba(182, 12, 242, 1)",
        fontFamily: "Inter, sans-serif",
        fontWeight: 600,
        fontSize: "19px",
        lineHeight: "100%",
        letterSpacing: "0%",
        whiteSpace: "nowrap",
        marginRight: "36px",
        border: "none",
        cursor: "pointer",
        position: "relative",
        zIndex: 10,
        padding: "20px 30px",
        justifyContent: "center",
      }}
    >
      {service.name}
    </button>
  );
}

// Pricing Card Component
function PricingCard({ plan, onGetStarted }) {
  const ct = useCt();
  return (
    <motion.div
      variants={fadeInUp}
      className="relative"
      style={{
        width: "410px",
        height: "600px",
        borderRadius: "50px",
        overflow: "hidden",
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 transition-all duration-500"
        style={{
          background: "rgba(75, 75, 75, 0.95)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(74, 58, 222, 0.3)",
          boxShadow:
            "0 8px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(74, 58, 222, 0.1)",
          height: "600px",
          borderRadius: "50px",
          padding: "40px",
          transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          position: "relative",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.height = "450px";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.height = "600px";
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          e.currentTarget.style.background = `
            radial-gradient(circle at ${x}% ${y}%, rgba(58, 130, 247, 0.3) 0%, rgba(75, 75, 75, 0.95) 50%),
            rgba(75, 75, 75, 0.95)
          `;
        }}
      >
        {/* Plan Name and Price */}
        <div className="text-center mb-4">
          <HeadingTag
            ck="marketing-collateral-section/pricing:2"
            tag="h3"
            className="text-white mb-2"
            style={{
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
              fontSize: "40px",
              fontWeight: 400,
              lineHeight: "1.2",
            }}>
            {plan.name} {plan.price}
          </HeadingTag>
        </div>

        {/* Features - Side by Side Grid */}
        <div className="mb-2">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {plan.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2  mt-[10]">
                <div className="w-[15px] h-[15px] flex-shrink-0 mt-0.5">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                      fill="#ffffff"
                    />
                  </svg>
                </div>
                <span
                  className="text-white flex-1"
                  style={{
                    fontSize: "14px",
                    fontWeight: 400,
                    lineHeight: "1.4",
                    marginLeft: "5px",
                  }}
                >
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Get Started Button - Stick to Bottom */}
        <div
          className="flex justify-center"
          style={{
            position: "absolute",
            bottom: "100px",
            left: "0",
            right: "0",
            zIndex: 100,
          }}
        >
          <motion.div variants={fadeInUp}>
            <button
              onClick={() => onGetStarted(plan)}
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
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundPosition = "100% 100%";
                const arrowDiv =
                  e.currentTarget.querySelector(".arrow-container");
                if (arrowDiv) {
                  arrowDiv.style.backgroundPosition = "100% 100%";
                }
                const textSpan =
                  e.currentTarget.querySelector(".get-started-text");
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
                  e.currentTarget.querySelector(".get-started-text");
                if (textSpan) {
                  textSpan.style.color = "#000000";
                }
              }}
            >
              <span
                className="get-started-text relative z-10 font-semibold transition-colors duration-700"
                style={{
                  fontSize: "clamp(14px, 2.5vw, 18px)",
                  fontWeight: 600,
                  lineHeight: "clamp(18px, 3vw, 22px)",
                  color: "#000000",
                  transition: "color 0.7s ease",
                }}
              >{ct("marketing-collateral-section/pricing:3", "Get Started")}</span>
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
        </div>
      </div>
    </motion.div>
  );
}

export function Pricing() {
  const pricingPlans = useContentListGroup("marketing-collateral-section/pricing:7", pricingPlans__d);
  const ct = useCt();
  const serviceCategories = useContentList("marketing-collateral-section/pricing:1", serviceCategories__d);
  const [activeService, setActiveService] = useState("logo");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const openModal = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPlan(null);
  };

  const currentPlans = pricingPlans[activeService] || pricingPlans.logo;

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
                  >{ct("marketing-collateral-section/pricing:4", "OUR PRICING")}</div>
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
                    >{ct("marketing-collateral-section/pricing:5", "START WITH")}</span>
                     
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
                      >{ct("marketing-collateral-section/pricing:6", "AFFORDABLE PRICE")}</span>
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
            className="flex flex-col items-center gap-6"
            style={{ marginTop: "80px" }}
          >
            {/* First Row - 5 Tablets */}
            <div
              className="flex justify-center items-center gap-4"
              style={{
                width: "954px",
                height: "30px",
                borderRadius: "111.74px",
                border: "0.8px solid rgba(74, 58, 222, 1)",
                padding: "10px",
                background: "transparent",
                position: "relative",
                zIndex: 20,
              }}
            >
              {serviceCategories.slice(0, 5).map((service) => (
                <ServiceButton
                  key={service.id}
                  service={service}
                  isActive={activeService === service.id}
                  onClick={setActiveService}
                />
              ))}
            </div>

            {/* Second Row - 3 Tablets */}
            <div
              className="flex justify-center items-center gap-4"
              style={{
                width: "700px",
                height: "30px",
                borderRadius: "111.74px",
                border: "0.8px solid rgba(74, 58, 222, 1)",
                padding: "10px",
                background: "transparent",
                marginTop: "20px",
              }}
            >
              {serviceCategories.slice(5).map((service) => (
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
          <motion.div
            variants={fadeInUp}
            className="flex justify-center"
            style={{ marginTop: "80px" }}
          >
            <div className="flex justify-center items-center gap-12 max-w-7xl px-4">
              {currentPlans.map((plan, index) => (
                <div
                  key={index}
                  className="flex-shrink-0"
                  style={{
                    margin: "0 16px",
                  }}
                >
                  <PricingCard plan={plan} onGetStarted={openModal} />
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={
          selectedPlan ? `Marketing Collateral - ${selectedPlan.name}` : ""
        }
        packagePrice={selectedPlan?.price}
      />
    </section>
  );
}
