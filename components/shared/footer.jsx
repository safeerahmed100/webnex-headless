"use client";
import Link from "next/link";
import Image from "next/image";
import { openCookieConsent } from "@/components/shared/cookie-consent";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  X,
} from "lucide-react";

import { useContentList, useCt } from "@/components/content/content-provider";

const quickLinks__d = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about-us" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact-us" },
  { name: "Mobile App Brief Form", href: "/mobile-app-brief-form" },
  { name: "Website Design Brief Form", href: "/website-design-brief-form" },
  { name: "Logo Design Brief Form", href: "/logo-brief-form" },
];

const services__d = [
  { name: "Digital Marketing", href: "/services/digital-marketing" },
  // { name: "App Design", href: "/services/app-design" },
  { name: "Copywriting", href: "/services/copywriting" },
  { name: "E-Commerce", href: "/services/ecommerce" },

  { name: "Website Development", href: "/services/website-development" },
  { name: "Merchandise Design", href: "/services/merchandise-design" },
  { name: "Mobile App Development", href: "/services/app-development" },

  { name: "Branding Services", href: "/services/branding-services" },
];

const socialLinks__d = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/webnexdesigns",
    icon: Facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/webnexdesigns/",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/webnexdesigns",
    icon: Linkedin,
  },
  { name: "X", href: "https://x.com/skyhigh_designs", icon: X },
];

export function Footer() {
  const ct = useCt();
  const quickLinks = useContentList("shared/footer:1", quickLinks__d);
  const services = useContentList("shared/footer:2", services__d);
  const socialLinks = useContentList("shared/footer:3", socialLinks__d);
  return (
    <footer
      id="contact"
      className="relative bg-black border-t border-white/10 overflow-hidden"
      style={{ background: "#000000" }}
    >
      <div className="flex p-[80] flex-col">
        <div>
          <div className="flex  flex-row">
            <div className="flex flex-1">
              <div className="flex-col">
                <div>
                  <Image
                    src={ct("shared/footer:4", "/Images/logo.png")}
                    alt={ct("shared/footer:5", "WEBNEX DESIGNS")}
                    width={150}
                    height={40}
                    className="h-[100px] lg:h-[120px] w-auto object-contain"
                    priority
                  />
                </div>
                <div>
                  <div
                    className="text-white text-sm mt-[10px]"
                    style={{
                      lineHeight: "1.5",
                      // letterSpacing: "-0.1em",
                    }}
                  >{ct(
                    "shared/footer:6",
                    "A team focused on digital marketing services in the USA, bringing together creative thinking, practical ideas, and a clear approach to every project. Every piece of work is developed with attention to detail, consistency, and the identity of each brand."
                  )}</div>
                </div>
                <div>
                  <div className="flex gap-[4] mt-[4] justify-center md:justify-start">
                    {socialLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        className="hover:text-white transition-colors p-[40]"
                        style={{ color: "#3A82F7" }}
                      >
                        <link.icon />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Trust & Review Badges */}
                <div className="mt-[8px] flex flex-col gap-[4] items-center md:items-start w-full">
                  <div className="flex flex-wrap  justify-around md:justify-around gap-[4] w-full">
                    <a
                      href={ct("shared/footer:7", "https://search.google.com/local/writereview?placeid=")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 px-4.5 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/20 transition-all duration-300"
                      title={ct("shared/footer:8", "Review us on Google")}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        className="flex-shrink-0"
                      >
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.22-.67-.35-1.37-.35-2.09z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      <span className="text-[13px] font-bold text-[#3A82F7] group-hover:text-white transition-colors tracking-wide font-sans">{ct("shared/footer:9", "Google")}</span>
                    </a>
                    <a
                      href={ct("shared/footer:10", "https://www.trustpilot.com/review/webnexdesigns.com")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 px-4.5 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/20 transition-all duration-300"
                      title={ct("shared/footer:11", "Trustpilot")}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        className="flex-shrink-0"
                      >
                        <path
                          fill="#00B67A"
                          d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                        />
                      </svg>
                      <span className="text-[13px] font-bold text-[#3A82F7] group-hover:text-white transition-colors tracking-wide font-sans">{ct("shared/footer:12", "Trustpilot")}</span>
                    </a>
                    <a
                      href={ct("shared/footer:13", "https://clutch.co/profile/webnexdesigns")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 px-4.5 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/20 transition-all duration-300"
                      title={ct("shared/footer:14", "Clutch")}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        className="flex-shrink-0"
                      >
                        <circle cx="12" cy="12" r="10" fill="#EF4335" />
                        <circle
                          cx="12"
                          cy="12"
                          r="5"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="2.5"
                        />
                      </svg>
                      <span className="text-[13px] font-bold text-[#3A82F7] group-hover:text-white transition-colors tracking-wide font-sans">{ct("shared/footer:15", "Clutch")}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-1"></div>
            <div className="flex flex-3">
              <div className="flex-col mt-[10px]">
                <div>
                  <span
                    className="text-white text-sm mt-[4] uppercase flex-wrap"
                    style={{
                      fontFamily: "Boldonse, sans-serif",
                      fontSize: "clamp(32px, 5vw, 64px)",
                      fontWeight: 400,
                      lineHeight: "1.5",
                      letterSpacing: "-0.01em",
                    }}
                  >{ct("shared/footer:16", "let’s build the next big thing")}{" "}
                  </span>
                  <span
                    className="text-white text-sm mt-4 uppercase flex-wrap"
                    style={{
                      fontFamily: "Boldonse, sans-serif",
                      fontSize: "clamp(32px, 5vw, 64px)",
                      fontWeight: 400,
                      lineHeight: "1.5",
                      letterSpacing: "-0.02em",
                      color: "rgba(58, 130, 247, 1)",
                    }}
                  >{ct("shared/footer:17", "together")}</span>
                </div>
                <div className="flex flex-1">
                  <div className="flex flex-1 flex-row  w-full ">
                    <div className="flex-1 flex-col justify-center items-center">
                      <ul className="list-none p-[30] m-0">
                        <span
                          className="text-white text-sm mt-4  flex-wrap"
                          style={{
                            fontFamily: "Boldonse, sans-serif",
                            fontSize: "18px",
                            // fontWeight: 400,
                            lineHeight: "1.5",
                            letterSpacing: "-0.02em",
                          }}
                        >{ct("shared/footer:18", "Quick Links")}</span>

                        {quickLinks.map((link) => (
                          <li key={link.name} className="py-[5]">
                            <a
                              href={link.href}
                              className="text-white hover:text-blue-500 transition-colors no-underline"
                              style={{
                                color: "#FFFFFF",
                                lineHeight: "1.5",
                                letterSpacing: "-0.02em",
                              }}
                            >
                              {link.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex-1 flex-col">
                      <ul className="list-none p-0 m-0 p-[30]">
                        <span
                          className="text-white text-sm mt-4 flex-wrap"
                          style={{
                            fontFamily: "Boldonse, sans-serif",
                            fontSize: "18px",
                            // fontWeight: 400,
                            lineHeight: "1.5",
                            letterSpacing: "-0.02em",
                          }}
                        >{ct("shared/footer:19", "Services")}</span>
                        {services.map((service) => (
                          <li key={service.name} className="py-[5]">
                            <a
                              href={service.href}
                              className="text-white hover:text-blue-500 transition-colors no-underline"
                              style={{
                                color: "#FFFFFF",
                                lineHeight: "1.5",
                                letterSpacing: "-0.02em",
                              }}
                            >
                              {service.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex-1 flex-col location-section">
                      <div
                        className="flex location-wrapper"
                        style={{ gap: "12px" }}
                      >
                        <div
                          className="location-spacer"
                          style={{ minWidth: "18px", paddingTop: "4px" }}
                        >
                          {/* Icon column - empty space for alignment */}
                        </div>
                        <ul className="list-none p-0 m-0 p-[30] location-list">
                          <span
                            className="text-white text-sm mt-4  flex-wrap"
                            style={{
                              fontFamily: "Boldonse, sans-serif",
                              fontSize: "18px",
                              // fontWeight: 400,
                              lineHeight: "1.5",
                              letterSpacing: "-0.02em",
                            }}
                          >{ct("shared/footer:20", "Location")}</span>
                          {/* <li
                            className="py-[5] flex"
                            style={{ gap: "12px", alignItems: "flex-start" }}
                          >
                            <MapPin
                              size={18}
                              style={{
                                color: "#3A82F7",
                                flexShrink: 0,
                                minWidth: "18px",
                              }}
                            />
                            <a
                              href="#"
                              className="text-white hover:text-blue-500 transition-colors no-underline"
                              style={{
                                color: "#FFFFFF",
                                lineHeight: "1.5",
                                letterSpacing: "-0.02em",
                              }}
                            >
                              1309 Coffeen Avenue Ste 1200 Sheridan, WY 82801
                            </a>
                          </li> */}
                          <li
                            className="py-[5] flex"
                            style={{ gap: "12px", alignItems: "flex-start" }}
                          >
                            <MapPin
                              size={18}
                              style={{
                                color: "#3A82F7",
                                flexShrink: 0,
                                minWidth: "18px",
                              }}
                            />
                            <a
                              href="#"
                              className="text-white hover:text-blue-500 transition-colors no-underline"
                              style={{
                                color: "#FFFFFF",
                                lineHeight: "1.5",
                                letterSpacing: "-0.02em",
                              }}
                            >{ct("shared/footer:21", "151 Broadway Suite 310, Providence, RI 02903")}</a>
                          </li>
                          <li
                            className="py-[5] flex"
                            style={{ gap: "12px", alignItems: "flex-start" }}
                          >
                            <Phone
                              size={18}
                              style={{
                                color: "#3A82F7",
                                flexShrink: 0,
                                minWidth: "18px",
                              }}
                            />
                            <a
                              href={ct("shared/footer:22", "tel:+(888) 832-0605")}
                              className="text-white hover:text-blue-500 transition-colors no-underline"
                              style={{
                                color: "#FFFFFF",
                                lineHeight: "1.5",
                                letterSpacing: "-0.02em",
                              }}
                            >{ct("shared/footer:23", "(888) 832-0605")}</a>
                          </li>
                          <li
                            className="py-[5] flex"
                            style={{ gap: "12px", alignItems: "flex-start" }}
                          >
                            <Phone
                              size={18}
                              style={{
                                color: "#3A82F7",
                                flexShrink: 0,
                                minWidth: "18px",
                              }}
                            />
                            <a
                              href={ct("shared/footer:24", "tel:+(716) 274-3800")}
                              className="text-white hover:text-blue-500 transition-colors no-underline"
                              style={{
                                color: "#FFFFFF",
                                lineHeight: "1.5",
                                letterSpacing: "-0.02em",
                              }}
                            >{ct("shared/footer:25", "(716) 274-3800")}</a>
                          </li>
                          <li
                            className="py-[5] flex"
                            style={{ gap: "12px", alignItems: "flex-start" }}
                          >
                            <Mail
                              size={18}
                              style={{
                                color: "#3A82F7",
                                flexShrink: 0,
                                minWidth: "18px",
                              }}
                            />
                            <a
                              href={ct("shared/footer:26", "mailto:info@webnexdesigns.com")}
                              className="text-white hover:text-blue-500 transition-colors no-underline"
                              style={{
                                color: "#FFFFFF",
                                lineHeight: "1.5",
                                letterSpacing: "-0.02em",
                              }}
                            >{ct("shared/footer:27", "info@webnexdesigns.com")}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="flex flex-1"
            style={{
              marginTop: "auto",
              paddingTop: "32px",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <div className="flex justify-between flex-1 flex-row">
              <div>
                <div
                  className="text-white mt-4"
                  style={{
                    lineHeight: "1.5",
                    fontSize: "11px",
                    fontFamily: "Boldonse, sans-serif",
                    letterSpacing: "-0.02em",
                  }}
                >{ct("shared/footer:28", "© 2026 Webnex Designs. All rights reserved.")}</div>
              </div>
              <div className="flex justify-end flex-1 flex-row">
                <div className="flex  flex-col">
                  <div
                    className="text-white mt-4"
                    style={{
                      lineHeight: "1.5",
                      fontSize: "11px",
                      fontFamily: "Boldonse, sans-serif",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    <a
                      href={ct("shared/footer:29", "/terms-and-conditions")}
                      style={{
                        color: "inherit",
                        textDecoration: "none",
                        fontSize: "11px",
                        fontFamily: "Boldonse, sans-serif",
                        letterSpacing: "-0.02em",
                        transition: "color 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "#3A82F7")}
                      onMouseLeave={(e) => (e.target.style.color = "inherit")}
                    >{ct("shared/footer:30", "Terms & Conditions")}</a>{" "}
                    |{" "}
                    <a
                      href={ct("shared/footer:31", "/privacy-policy")}
                      style={{
                        color: "inherit",
                        textDecoration: "none",
                        fontSize: "11px",
                        fontFamily: "Boldonse, sans-serif",
                        letterSpacing: "-0.02em",
                        transition: "color 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "#3A82F7")}
                      onMouseLeave={(e) => (e.target.style.color = "inherit")}
                    >{ct("shared/footer:32", "Privacy Policy")}</a>{" "}
                    |{" "}
                    <a
                      href={ct("shared/footer:33", "/cookies-policy")}
                      style={{
                        color: "inherit",
                        textDecoration: "none",
                        fontSize: "11px",
                        fontFamily: "Boldonse, sans-serif",
                        letterSpacing: "-0.02em",
                        transition: "color 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "#3A82F7")}
                      onMouseLeave={(e) => (e.target.style.color = "inherit")}
                    >{ct("shared/footer:34", "Cookies Policy")}</a>{" "}
                    {/* |{" "}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        openCookieConsent();
                      }}
                      style={{
                        color: "inherit",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        font: "inherit",
                        padding: 0,
                        transition: "color 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "#3A82F7")}
                      onMouseLeave={(e) => (e.target.style.color = "inherit")}
                    >
                      Cookies Settings
                    </button> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
