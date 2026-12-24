"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { formEndpoint } from "@/lib/forms";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function Newsletter() {
  const ct = useCt();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch(formEndpoint("newsletter"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage("Welcome aboard! Check your inbox for a confirmation.");
        setEmail("");
        setTimeout(() => {
          setStatus("idle");
          setMessage("");
        }, 6000);
      } else {
        setStatus("error");
        setMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <section
      id="newsletter"
      className="newsletter-section relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #16213e 100%)",
        paddingTop: "clamp(60px, 10vw, 120px)",
        paddingBottom: "clamp(60px, 10vw, 120px)",
      }}
    >
      {/* Scoped styles */}
      <style>{`
        @keyframes nl-glow-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
        @keyframes nl-border-rotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes nl-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .newsletter-section .nl-input {
          font-family: Inter, sans-serif;
          font-size: 15px;
          color: #fff;
          background: transparent;
          border: none;
          outline: none;
          width: 100%;
          caret-color: #3A82F7;
        }
        .newsletter-section .nl-input::placeholder {
          color: rgba(255, 255, 255, 0.3);
          font-family: Inter, sans-serif;
        }
        .newsletter-section .nl-input-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 60px;
          padding: 5px 5px 5px 24px;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .newsletter-section .nl-input-wrap:focus-within {
          border-color: rgba(58, 130, 247, 0.35);
          box-shadow: 0 0 0 4px rgba(58, 130, 247, 0.08);
        }

        /* ─── Desktop: content LEFT, image RIGHT ─── */
        @media (min-width: 768px) {
          .newsletter-section .nl-layout {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            gap: 48px !important;
          }
          .newsletter-section .nl-content-col {
            order: 1 !important;
            flex: 1 !important;
            min-width: 0 !important;
            text-align: left !important;
          }
          .newsletter-section .nl-image-col {
            order: 2 !important;
            flex: 1.1 !important;
            min-width: 0 !important;
            display: flex !important;
            justify-content: center !important;
          }
          .newsletter-section .nl-content-col .nl-trust-row {
            justify-content: flex-start !important;
          }
        }

        /* ─── Mobile: stack — image top, content below ─── */
        @media (max-width: 767px) {
          .newsletter-section .nl-layout {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 32px !important;
          }
          .newsletter-section .nl-image-col {
            order: 1 !important;
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
          }
          .newsletter-section .nl-content-col {
            order: 2 !important;
            width: 100% !important;
            text-align: center !important;
          }
          .newsletter-section .nl-input-wrap {
            flex-direction: column !important;
            padding: 16px !important;
            border-radius: 20px !important;
            gap: 12px !important;
          }
          .newsletter-section .nl-email-icon-wrap {
            display: none !important;
          }
          .newsletter-section .nl-get-started-btn {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>

      {/* === Background === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "900px",
            height: "500px",
            background:
              "radial-gradient(ellipse, rgba(52, 68, 218, 0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "nl-glow-pulse 5s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "25%",
            left: "-5%",
            width: "350px",
            height: "350px",
            background:
              "radial-gradient(circle, rgba(58, 130, 247, 0.04) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            right: "-5%",
            width: "300px",
            height: "300px",
            background:
              "radial-gradient(circle, rgba(124, 58, 237, 0.04) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.015,
            backgroundImage:
              "radial-gradient(circle, rgba(58, 130, 247, 0.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Top & bottom glow lines */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent 5%, rgba(58, 130, 247, 0.2) 35%, rgba(124, 58, 237, 0.15) 50%, rgba(58, 130, 247, 0.2) 65%, transparent 95%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent 5%, rgba(58, 130, 247, 0.2) 35%, rgba(124, 58, 237, 0.15) 50%, rgba(58, 130, 247, 0.2) 65%, transparent 95%)",
        }}
      />

      {/* === Content === */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="nl-layout">
          {/* ─── Image Column (Desktop: Right, Mobile: Top) ─── */}
          <motion.div
            className="nl-image-col relative"
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            {/* Ambient Image Glow */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(58, 130, 247, 0.25) 0%, transparent 70%)",
                filter: "blur(50px)",
              }}
            />

            <div
              className="relative z-10"
              style={{ animation: "nl-float 5s ease-in-out infinite" }}
            >
              <Image
                src={ct("sections/newsletter:1", "/Images/123131313.webp")}
                alt={ct("sections/newsletter:2", "Webnex Designs Newsletter")}
                width={850}
                height={850}
                className="w-full h-auto object-contain"
                style={{ maxWidth: "780px" }} />
            </div>
          </motion.div>

          {/* ─── Content Column (Desktop: Left, Mobile: Bottom) ─── */}
          <motion.div
            className="nl-content-col"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 mb-5"
              style={{
                background: "rgba(58, 130, 247, 0.08)",
                border: "1px solid rgba(58, 130, 247, 0.18)",
                borderRadius: "50px",
                padding: "6px 16px",
              }}
            >
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#3A82F7",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                }}
              >{ct("sections/newsletter:3", "Newsletter")}</span>
            </div>

            {/* Heading */}
            <HeadingTag
              ck="sections/newsletter:4"
              tag="h2"
              className="uppercase mb-3"
              style={{
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
                fontSize: "clamp(28px, 4.5vw, 56px)",
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: 1.1,
                letterSpacing: "-0.5px",
              }}>{ct("sections/newsletter:5", "STAY IN THE ")}<span style={{ color: "#3A82F7" }}>{ct("sections/newsletter:6", "LOOP")}</span>
            </HeadingTag>

            {/* Subtitle */}
            <p
              className="mb-8"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "clamp(14px, 1.2vw, 17px)",
                color: "rgba(255, 255, 255, 0.5)",
                lineHeight: 1.7,
                maxWidth: "520px",
              }}
            >{ct(
              "sections/newsletter:7",
              "Join our community for exclusive design insights, industry trends, and project updates. Premium content delivered straight to your inbox."
            )}</p>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <div className="nl-input-wrap" style={{ maxWidth: "520px" }}>
                {/* Email icon */}
                <div className="nl-email-icon-wrap flex-shrink-0">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="3" />
                    <path d="M22 7l-10 6L2 7" />
                  </svg>
                </div>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder={ct("sections/newsletter:8", "Enter your email address")}
                  disabled={status === "loading" || status === "success"}
                  className="nl-input flex-1 py-3"
                />

                {/* ─── Get Started–style Subscribe Button ─── */}
                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className="nl-get-started-btn group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden flex-shrink-0"
                  style={{
                    height: "48px",
                    padding: "0 16px",
                    gap: "4px",
                    borderRadius: "27px",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    border: "none",
                    whiteSpace: "nowrap",
                    background:
                      "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3444DA 50%, #3444DA 100%)",
                    backgroundSize: "300% 300%",
                    backgroundPosition: "0% 0%",
                    transition:
                      "all 0.7s cubic-bezier(0.4, 0, 0.2, 1), background-position 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                    cursor:
                      status === "loading" || status === "success"
                        ? "not-allowed"
                        : "pointer",
                    opacity:
                      status === "loading" || status === "success" ? 0.6 : 1,
                  }}
                  onMouseEnter={(e) => {
                    if (status === "loading" || status === "success") return;
                    e.currentTarget.style.backgroundPosition = "100% 100%";
                    const arrowDiv =
                      e.currentTarget.querySelector(".arrow-container");
                    if (arrowDiv)
                      arrowDiv.style.backgroundPosition = "100% 100%";
                    const textSpan = e.currentTarget.querySelector(".cta-text");
                    if (textSpan) textSpan.style.color = "#FFFFFF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundPosition = "0% 0%";
                    const arrowDiv =
                      e.currentTarget.querySelector(".arrow-container");
                    if (arrowDiv) arrowDiv.style.backgroundPosition = "0% 0%";
                    const textSpan = e.currentTarget.querySelector(".cta-text");
                    if (textSpan) textSpan.style.color = "#000000";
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
                  >
                    {status === "loading"
                      ? ct("sections/newsletter:9", "Sending...")
                      : status === "success"
                        ? ct("sections/newsletter:10", "Subscribed!")
                        : ct("sections/newsletter:11", "Subscribe")}
                  </span>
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
                    {status === "loading" ? (
                      <svg
                        className="animate-spin"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="rgba(255,255,255,0.25)"
                          strokeWidth="3"
                        />
                        <path
                          d="M12 2a10 10 0 0 1 10 10"
                          stroke="#fff"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : status === "success" ? (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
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
                    )}
                  </div>
                </button>
              </div>
            </form>

            {/* Status Message */}
            <AnimatePresence mode="wait">
              {message && (
                <motion.p
                  key={message}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    fontWeight: 500,
                    color:
                      status === "success"
                        ? "#4ade80"
                        : status === "error"
                          ? "#f87171"
                          : "rgba(255,255,255,0.5)",
                  }}
                >
                  {status === "success" && "✓ "}
                  {status === "error" && "✕ "}
                  {message}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Trust row */}
            <div className="nl-trust-row flex items-center gap-[8] mt-[6px] flex-wrap justify-center">
              {[
                { icon: "🔒", label: ct("sections/newsletter:12", "Privacy Respected") },
                { icon: "📧", label: ct("sections/newsletter:13", "Unsubscribe Anytime") },
                { icon: "✨", label: ct("sections/newsletter:14", "Exclusive Insights") },
              ].map((item, i) => (
                <span
                  key={i}
                  className="flex items-center gap-[2px]"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "8px",
                    fontWeight: 500,
                    color: "rgba(255, 255, 255, 0.3)",
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                  }}
                >
                  <span style={{ fontSize: "11px" }}>{item.icon}</span>
                  {item.label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
