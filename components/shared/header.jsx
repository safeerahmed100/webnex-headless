"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { InquiryModal } from "@/components/shared/inquiry-modal";
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Globe,
  Smartphone,
  Code2,
  Megaphone,
  Search,
  ShoppingBag,
  ShoppingCart,
  PenTool,
  Palette,
  Hexagon,
  FileText,
  Play,
  Gamepad2,
  Cloud,
  Cpu,
  Video,
  Bot,
  Award,
} from "lucide-react";
import Image from "next/image";
import useActiveSection from "@/hooks/useActiveSection";
import { usePathname } from "next/navigation";

import { useContentList, useCt } from "@/components/content/content-provider";

import { withSlash } from "@/lib/links";

const navigation__d = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about-us" },

  {
    name: "Services",
    href: "#services",
    subItems: [
      {
        name: "Website Development",
        href: "/services/website-development",
        icon: Globe,
        color: "#3B82F6",
      },
      {
        name: "Mobile App Design",
        href: "/services/app-design",
        icon: Smartphone,
        color: "#8B5CF6",
      },
      {
        name: "Mobile App Development",
        href: "/services/app-development",
        icon: Code2,
        color: "#06B6D4",
      },
      {
        name: "Digital Marketing",
        href: "/services/digital-marketing",
        icon: Megaphone,
        color: "#F59E0B",
      },
      { name: "SEO", href: "/services/seo", icon: Search, color: "#10B981" },
      {
        name: "Merchandise Design",
        href: "/services/merchandise-design",
        icon: ShoppingBag,
        color: "#EC4899",
      },
      {
        name: "E-Commerce",
        href: "/services/ecommerce",
        icon: ShoppingCart,
        color: "#14B8A6",
      },
      {
        name: "Copywriting",
        href: "/services/copywriting",
        icon: PenTool,
        color: "#F97316",
      },
      {
        name: "Illustration",
        href: "/services/illustration",
        icon: Palette,
        color: "#A855F7",
      },
      {
        name: "Logo Design",
        href: "/services/logo-design",
        icon: Hexagon,
        color: "#EF4444",
      },
      {
        name: "Marketing Collateral",
        href: "/services/marketing-collateral",
        icon: FileText,
        color: "#6366F1",
      },
      {
        name: "Motion Graphics",
        href: "/services/motion-graphics",
        icon: Play,
        color: "#F43F5E",
      },
      {
        name: "Game Development",
        href: "/services/game-development",
        icon: Gamepad2,
        color: "#8B5CF6",
      },
      {
        name: "Cloud Computing",
        href: "/services/cloud-computing",
        icon: Cloud,
        color: "#0284C7",
      },
      {
        name: "Blockchain Development",
        href: "/services/blockchain-development",
        icon: Cpu,
        color: "#3B82F6",
      },
      {
        name: "Video Editing",
        href: "/services/video-editing",
        icon: Video,
        color: "#E11D48",
      },
      {
        name: "AI Development",
        href: "/services/ai-development",
        icon: Bot,
        color: "#10B981",
      },
      {
        name: "Branding Services",
        href: "/services/branding-services",
        icon: Award,
        color: "#F59E0B",
      },
    ],
  },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Packages", href: "/packages" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact-us" },
];

export function Header() {
  const ct = useCt();
  const navigation = useContentList("shared/header:1", navigation__d);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const sections = navigation.map((n) => n.href);
  const active = useActiveSection(sections);
  const pathname = usePathname();

  const getIsActive = (item) => {
    if (item.name === "Services") {
      return pathname.startsWith("/services");
    }
    if (pathname === "/") {
      if (item.href === "/")
        return active === "hero" || active === "" || active === "/";
      return active === item.href.replace(/^#/, "");
    }
    return pathname === item.href;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (open && !event.target.closest("header")) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("click", handleClickOutside);
      // Prevent body scroll when menu is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [open]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleNavClick = (e, href) => {
    if (!href?.startsWith("#")) return;
    e.preventDefault();
    const id = href.replace(/^#/, "");
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        @keyframes pulse-glow {
          0%,
          100% {
            box-shadow: 0 0 20px rgba(58, 130, 247, 0.3);
          }
          50% {
            box-shadow: 0 0 30px rgba(58, 130, 247, 0.5);
          }
        }

        @media (max-width: 1024px) {
          .desktop-nav {
            display: none !important;
          }

          .mobile-menu-btn {
            display: flex !important;
          }

          .get-started-desktop {
            display: none !important;
          }
        }

        @media (min-width: 1025px) {
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
      <header
        className="fixed top-0 z-50 w-full transition-all duration-500"
        style={{
          paddingTop: scrolled ? "8px" : "16px",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-6">
          <div
            className="relative transition-all duration-500"
            style={{
              background: scrolled
                ? "linear-gradient(135deg, rgba(10, 10, 20, 0.95) 0%, rgba(20, 25, 45, 0.95) 100%)"
                : "linear-gradient(135deg, rgba(10, 10, 20, 0.85) 0%, rgba(20, 25, 45, 0.85) 100%)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderRadius: scrolled ? "20px" : "28px",
              border: "1px solid rgba(58, 130, 247, 0.15)",
              boxShadow: scrolled
                ? "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(58, 130, 247, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)"
                : "0 10px 40px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
            }}
          >
            {/* Subtle gradient line at top */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "10%",
                right: "10%",
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, rgba(58, 130, 247, 0.5), rgba(139, 92, 246, 0.5), transparent)",
                borderRadius: "1px",
              }}
            />

            {/* Navigation Layout */}
            <div
              className="relative z-10"
              style={{
                padding: scrolled ? "8px 12px" : "12px 16px",
                transition: "padding 0.5s ease",
              }}
            >
              <div
                className="flex items-center h-full"
                style={{ gap: "clamp(0.5rem, 2vw, 2rem)" }}
              >
                {/* Logo */}
                <div className="flex-shrink-0">
                  <Link
                    href="/"
                    className="flex items-center group"
                    style={{ transition: "transform 0.3s ease" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.02)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  >
                    <Image
                      src={ct("shared/header:2", "/Images/logo.webp")}
                      alt={ct("shared/header:3", "WEBNEX DESIGNS")}
                      width={150}
                      height={40}
                      className="w-auto object-contain transition-all duration-500"
                      style={{
                        height: scrolled ? "60px" : "100px",
                      }}
                      priority
                    />
                  </Link>
                </div>

                {/* Navigation Menu - Professional Design */}
                <nav className="desktop-nav flex flex-1 justify-center items-center">
                  <div
                    className="flex items-center"
                    style={{
                      gap: "clamp(0.5rem, 2vw, 1.5rem)",
                      background: "rgba(255, 255, 255, 0.03)",
                      padding: "6px 12px",
                      borderRadius: "50px",
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                    }}
                  >
                    {navigation.map((item) => {
                      const isActive = getIsActive(item);

                      // Handle Services dropdown
                      if (item.subItems) {
                        return (
                          <div
                            key={item.name}
                            className="relative"
                            onMouseEnter={() => setServicesDropdownOpen(true)}
                            onMouseLeave={() => setServicesDropdownOpen(false)}
                          >
                            <Link
                              href={withSlash(item.href)}
                              onClick={(e) => handleNavClick(e, item.href)}
                              className="transition-all duration-300 group whitespace-nowrap flex items-center gap-1"
                              style={{
                                color: isActive
                                  ? "#3A82F7"
                                  : "rgba(255, 255, 255, 0.9)",
                                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                                fontSize: "14px",
                                fontWeight: isActive ? "700" : "500",
                                letterSpacing: "0.3px",
                                padding: "8px 14px",
                                borderRadius: "25px",
                                background: isActive
                                  ? "rgba(58, 130, 247, 0.15)"
                                  : "transparent",
                                textDecoration: "none",
                              }}
                              onMouseEnter={(e) => {
                                if (!isActive) {
                                  e.currentTarget.style.background =
                                    "rgba(255, 255, 255, 0.08)";
                                  e.currentTarget.style.color = "#FFFFFF";
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isActive) {
                                  e.currentTarget.style.background =
                                    "transparent";
                                  e.currentTarget.style.color =
                                    "rgba(255, 255, 255, 0.9)";
                                }
                              }}
                            >
                              {item.name}
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-300 ${
                                  servicesDropdownOpen ? "rotate-180" : ""
                                }`}
                                style={{ opacity: 0.7 }}
                              />
                            </Link>

                            {/* Premium Services Dropdown Menu */}
                            <div
                              className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-3 transition-all duration-300 ease-out z-50 ${
                                servicesDropdownOpen
                                  ? "opacity-100 translate-y-0 pointer-events-auto"
                                  : "opacity-0 -translate-y-3 pointer-events-none"
                              }`}
                              style={{
                                width: "min(720px, 92vw)",
                              }}
                            >
                              {/* Premium Glass Container */}
                              <div
                                className="relative overflow-hidden"
                                style={{
                                  background:
                                    "linear-gradient(180deg, rgba(8, 8, 16, 0.98) 0%, rgba(15, 18, 35, 0.98) 100%)",
                                  backdropFilter: "blur(40px)",
                                  WebkitBackdropFilter: "blur(40px)",
                                  borderRadius: "20px",
                                  boxShadow:
                                    "0 30px 100px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
                                  border: "1px solid rgba(255, 255, 255, 0.08)",
                                }}
                              >
                                {/* Animated gradient border */}
                                <div
                                  style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    height: "1px",
                                    background:
                                      "linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5) 20%, rgba(139, 92, 246, 0.5) 50%, rgba(59, 130, 246, 0.5) 80%, transparent)",
                                  }}
                                />

                                <div
                                  className="relative"
                                  style={{ padding: "20px" }}
                                >
                                  {/* Services Grid - 4 columns */}
                                  <div
                                    className="grid gap-2"
                                    style={{
                                      gridTemplateColumns: "repeat(4, 1fr)",
                                    }}
                                  >
                                    {item.subItems.map((subItem) => {
                                      const IconComponent = subItem.icon;
                                      return (
                                        <Link
                                          key={subItem.name}
                                          href={withSlash(subItem.href)}
                                          className="group relative flex flex-col items-center text-center transition-all duration-300"
                                          style={{
                                            fontFamily: "Inter, sans-serif",
                                            textDecoration: "none",
                                            background: "transparent",
                                            borderRadius: "14px",
                                            padding: "16px 10px",
                                            transition:
                                              "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                          }}
                                          onMouseEnter={(e) => {
                                            e.currentTarget.style.background = `linear-gradient(180deg, ${subItem.color}15 0%, transparent 100%)`;
                                            e.currentTarget.style.transform =
                                              "translateY(-4px)";
                                          }}
                                          onMouseLeave={(e) => {
                                            e.currentTarget.style.background =
                                              "transparent";
                                            e.currentTarget.style.transform =
                                              "translateY(0)";
                                          }}
                                        >
                                          {/* Icon Container */}
                                          <div
                                            className="flex items-center justify-center transition-all duration-300 "
                                            style={{
                                              width: "48px",
                                              height: "48px",
                                              borderRadius: "14px",
                                              background: `linear-gradient(135deg, ${subItem.color}20 0%, ${subItem.color}08 100%)`,
                                              border: `1px solid ${subItem.color}30`,
                                              marginBottom: "10px",
                                              boxShadow: `0 4px 20px ${subItem.color}15`,
                                            }}
                                          >
                                            <IconComponent
                                              style={{
                                                width: "22px",
                                                height: "22px",
                                                color: subItem.color,
                                                transition: "all 0.3s ease",
                                              }}
                                              className=" transition-transform duration-300"
                                            />
                                          </div>

                                          {/* Service Name */}
                                          <span
                                            className="transition-all duration-300"
                                            style={{
                                              fontFamily:
                                                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                                              fontSize: "12px",
                                              fontWeight: "500",
                                              lineHeight: "1.3",
                                              color:
                                                "rgba(255, 255, 255, 0.75)",
                                            }}
                                          >
                                            {subItem.name}
                                          </span>

                                          {/* Hover indicator line */}
                                          <div
                                            className="absolute bottom-2 left-1/2 -translate-x-1/2 w-0 h-[2px] rounded-full transition-all duration-300 group-hover:w-8"
                                            style={{
                                              background: subItem.color,
                                            }}
                                          />
                                        </Link>
                                      );
                                    })}
                                  </div>

                                  {/* Footer CTA */}
                                  <div
                                    className="mt-4 pt-4 flex items-center justify-between"
                                    style={{
                                      borderTop:
                                        "1px solid rgba(255, 255, 255, 0.06)",
                                    }}
                                  >
                                    <p
                                      style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: "13px",
                                        color: "rgba(255, 255, 255, 0.5)",
                                        margin: 0,
                                        marginTop: "10px",
                                      }}
                                    >{ct("shared/header:4", "Need something custom?")}</p>
                                    <Link
                                      href={withSlash(ct("shared/header:5", "/contact-us"))}
                                      className="group flex items-center gap-2 transition-all duration-300"
                                      style={{
                                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                                        fontSize: "13px",
                                        fontWeight: "600",
                                        textDecoration: "none",
                                        color: "#3B82F6",
                                        marginTop: "10px",
                                        padding: "8px 16px",
                                        borderRadius: "10px",
                                        background: "rgba(59, 130, 246, 0.1)",
                                        border:
                                          "1px solid rgba(59, 130, 246, 0.2)",
                                      }}
                                      onMouseEnter={(e) => {
                                        e.currentTarget.style.background =
                                          "rgba(59, 130, 246, 0.15)";
                                        e.currentTarget.style.borderColor =
                                          "rgba(59, 130, 246, 0.3)";
                                      }}
                                      onMouseLeave={(e) => {
                                        e.currentTarget.style.background =
                                          "rgba(59, 130, 246, 0.1)";
                                        e.currentTarget.style.borderColor =
                                          "rgba(59, 130, 246, 0.2)";
                                      }}
                                    >
                                      <span>{ct("shared/header:6", "Contact Us")}</span>
                                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      // Regular navigation items
                      return (
                        <Link
                          key={item.name}
                          href={withSlash(item.href)}
                          onClick={(e) => handleNavClick(e, item.href)}
                          className="transition-all duration-300 group whitespace-nowrap"
                          style={{
                            color: isActive
                              ? "#3A82F7"
                              : "rgba(255, 255, 255, 0.9)",
                            fontFamily: "Inter, sans-serif",
                            fontSize: "14px",
                            fontWeight: isActive ? "700" : "500",
                            letterSpacing: "0.3px",
                            padding: "8px 14px",
                            borderRadius: "25px",
                            background: isActive
                              ? "rgba(58, 130, 247, 0.15)"
                              : "transparent",
                            textDecoration: "none",
                            fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                          }}
                          onMouseEnter={(e) => {
                            if (!isActive) {
                              e.currentTarget.style.background =
                                "rgba(255, 255, 255, 0.08)";
                              e.currentTarget.style.color = "#FFFFFF";
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isActive) {
                              e.currentTarget.style.background = "transparent";
                              e.currentTarget.style.color =
                                "rgba(255, 255, 255, 0.9)";
                            }
                          }}
                        >
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </nav>

                {/* Get Started Button - Agency Intro Style */}
                <div
                  className="get-started-desktop"
                  style={{ display: "flex", flexShrink: 0, marginLeft: "auto" }}
                >
                  <button
                    onClick={openModal}
                    className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
                    style={{
                      height: "48px",
                      padding: "0 16px",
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
                      className="cta-text relative z-10 font-semibold transition-colors duration-700 group-hover:text-white"
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        lineHeight: "20px",
                        color: "#000000",
                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto,Inter, sans-serif",
                      }}
                    >{ct("shared/header:7", "Get Started")}</span>
                    <div
                      className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180 "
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
                          className="transition-colors duration-800 group-hover:stroke-[#3444DA]"
                          style={{
                            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
                          }}
                        />
                      </svg>
                    </div>
                  </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                  aria-label={ct("shared/header:8", "Toggle menu")}
                  onClick={() => setOpen(!open)}
                  className="mobile-menu-btn"
                  style={{
                    marginLeft: "auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: open
                      ? "linear-gradient(135deg, #3A82F7, #2563EB)"
                      : "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(58, 130, 247, 0.2)",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!open) {
                      e.currentTarget.style.background =
                        "rgba(58, 130, 247, 0.15)";
                      e.currentTarget.style.borderColor =
                        "rgba(58, 130, 247, 0.4)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!open) {
                      e.currentTarget.style.background =
                        "rgba(255, 255, 255, 0.05)";
                      e.currentTarget.style.borderColor =
                        "rgba(58, 130, 247, 0.2)";
                    }
                  }}
                >
                  {open ? (
                    <X size={20} style={{ color: "#FFFFFF" }} />
                  ) : (
                    <Menu size={20} style={{ color: "#FFFFFF" }} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            display: open ? "block" : "none",
            zIndex: 40,
            transition: "all 0.3s ease-in-out",
            opacity: open ? 1 : 0,
            pointerEvents: open ? "auto" : "none",
            maxHeight: "calc(100vh - 100px)",
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <div
            style={{
              margin: "0 auto",
              maxWidth: "1440px",
              padding: "0 12px",
              marginTop: "12px",
            }}
          >
            <div
              style={{
                borderRadius: "20px",
                backdropFilter: "blur(30px)",
                WebkitBackdropFilter: "blur(30px)",
                border: "1px solid rgba(58, 130, 247, 0.15)",
                boxShadow:
                  "0 30px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(58, 130, 247, 0.08)",
                overflow: "hidden",
                background:
                  "linear-gradient(135deg, rgba(10, 10, 20, 0.98) 0%, rgba(20, 25, 45, 0.98) 100%)",
                maxHeight: "calc(100vh - 130px)",
                overflowY: "auto",
                overflowX: "hidden",
              }}
            >
              {/* Top gradient accent */}
              <div
                style={{
                  height: "2px",
                  background:
                    "linear-gradient(90deg, transparent, #3A82F7, #8B5CF6, transparent)",
                }}
              />
              <div
                style={{
                  padding: "20px",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gap: "6px",
                  }}
                >
                  {navigation.map((item) => {
                    const isActive = getIsActive(item);

                    // Handle Services with submenu
                    if (item.subItems) {
                      return (
                        <div key={item.name}>
                          <button
                            onClick={() =>
                              setMobileServicesOpen(!mobileServicesOpen)
                            }
                            style={{
                              width: "100%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "14px 16px",
                              borderRadius: "12px",
                              fontSize: "15px",
                              fontWeight: "500",
                              color: mobileServicesOpen
                                ? "#3A82F7"
                                : "rgba(255, 255, 255, 0.9)",
                              backgroundColor: mobileServicesOpen
                                ? "rgba(58, 130, 247, 0.1)"
                                : "transparent",
                              border: "none",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                            }}
                          >
                            <span>{item.name}</span>
                            <ChevronDown
                              size={18}
                              style={{
                                transition: "transform 0.3s ease",
                                transform: mobileServicesOpen
                                  ? "rotate(180deg)"
                                  : "rotate(0deg)",
                              }}
                            />
                          </button>

                          {/* Mobile Services Submenu */}
                          {mobileServicesOpen && (
                            <div
                              style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: "8px",
                                padding: "12px",
                                marginTop: "8px",
                                background: "rgba(255, 255, 255, 0.02)",
                                borderRadius: "14px",
                                border: "1px solid rgba(255, 255, 255, 0.05)",
                              }}
                            >
                              {item.subItems.map((subItem) => {
                                const IconComponent = subItem.icon;
                                return (
                                  <Link
                                    key={subItem.name}
                                    href={withSlash(subItem.href)}
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "10px",
                                      padding: "10px",
                                      borderRadius: "10px",
                                      backgroundColor: "transparent",
                                      color: "rgba(255, 255, 255, 0.85)",
                                      textDecoration: "none",
                                      fontSize: "10px",
                                      fontWeight: "300",
                                      // lineHeight: "1.5",
                                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                                      transition: "all 0.2s ease",
                                    }}
                                    onClick={() => setOpen(false)}
                                  >
                                    {/* Icon */}
                                    <div
                                      style={{
                                        width: "32px",
                                        height: "32px",
                                        borderRadius: "8px",
                                        background: `linear-gradient(135deg, ${subItem.color}20 0%, ${subItem.color}08 100%)`,
                                        border: `1px solid ${subItem.color}30`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                      }}
                                    >
                                      <IconComponent
                                        style={{
                                          width: "16px",
                                          height: "16px",
                                          color: subItem.color,
                                        }}
                                      />
                                    </div>
                                    <span style={{ lineHeight: "1.2rem" }}>
                                      {subItem.name}
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    }

                    // Regular menu items
                    return (
                      <Link
                        key={item.name}
                        href={withSlash(item.href)}
                        onClick={(e) => {
                          handleNavClick(e, item.href);
                          setOpen(false);
                        }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "14px 16px",
                          borderRadius: "12px",
                          fontSize: "15px",
                          fontWeight: "500",
                          color: isActive
                            ? "#3A82F7"
                            : "rgba(255, 255, 255, 0.9)",
                          backgroundColor: isActive
                            ? "rgba(58, 130, 247, 0.1)"
                            : "transparent",
                          textDecoration: "none",
                          transition: "all 0.2s ease",
                          // fontFamily: "Inter, sans-serif",
                          fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                        }}
                      >
                        <span>{item.name}</span>
                        {isActive && (
                          <div
                            style={{
                              width: "6px",
                              height: "6px",
                              borderRadius: "50%",
                              background:
                                "linear-gradient(135deg, #3A82F7, #8B5CF6)",
                            }}
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>

                {/* Mobile Get Started Button */}
                <div
                  style={{
                    marginTop: "16px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <button
                    onClick={() => {
                      setOpen(false);
                      openModal();
                    }}
                    className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
                    style={{
                      height: "52px",
                      padding: "0 20px",
                      gap: "4px",
                      backgroundColor: "#FFFFFF",
                      borderRadius: "27px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                      border: "none",
                      textDecoration: "none",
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
                      className="cta-text relative z-10 font-semibold transition-colors duration-700 group-hover:text-white"
                      style={{
                        fontSize: "15px",
                        fontWeight: 600,
                        lineHeight: "20px",
                        color: "#000000",
                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      }}
                    >{ct("shared/header:9", "Get Started")}</span>
                    <div
                      className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180 "
                      style={{
                        width: "44px",
                        height: "44px",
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
                        width="44"
                        height="44"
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
              </div>
            </div>
          </div>
        </div>
      </header>

      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct("shared/header:10", "General Inquiry")}
      />
    </>
  );
}
