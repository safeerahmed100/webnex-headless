"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Preloader } from "@/components/shared/preloader";
import { Providers } from "@/components/shared/providers";
import { CookieConsent } from "@/components/shared/cookie-consent";
import { PromoBanner } from "@/components/shared/promo-banner";
import { Phone, Mail, Copy, Check, X, ExternalLink } from "lucide-react";

export function ClientLayout({ children }) {
  const [contentLoading, setContentLoading] = useState(true);
  const [isWidgetOpen, setIsWidgetOpen] = useState(false);
  const [copiedText, setCopiedText] = useState("");

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const contactOptions = [
    {
      id: "tollfree",
      label: "Toll-Free Support",
      value: "(888) 832-0605",
      link: "tel:+18888320605",
      type: "tel",
    },
    {
      id: "direct",
      label: "Direct Line",
      value: "(716) 274-3800",
      link: "tel:+17162743800",
      type: "tel",
    },
    {
      id: "whatsapp",
      label: "WhatsApp Support",
      value: "+1 (716) 438-6732",
      link: "https://wa.me/17164386732",
      type: "whatsapp",
    },
    {
      id: "email",
      label: "General Inquiry",
      value: "info@webnexdesigns.com",
      link: "mailto:info@webnexdesigns.com",
      type: "email",
    },
  ];

  return (
    <>
      {/* SEO: the page is always rendered, so its text is in the static HTML
          that search engines read. The preloader covers it during the intro,
          then the page is re-mounted (new key) so its entrance animations
          play exactly as before. */}
      {/* No scrollbar during the intro, like before. */}
      {contentLoading ? <style>{"html,body{overflow:hidden}"}</style> : null}
      <AnimatePresence>
        {contentLoading ? (
          <Preloader
            key="preloader"
            onComplete={() => setContentLoading(false)}
          />
        ) : null}
      </AnimatePresence>
        <motion.div
          key={contentLoading ? "content-behind-preloader" : "content"}
          initial={{ opacity: 0 }}
          animate={{ opacity: contentLoading ? 0 : 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ position: "relative", minHeight: "100vh" }}
          aria-hidden={contentLoading ? true : undefined}
        >
          <Providers>
            {children}
            <PromoBanner />
            <CookieConsent />
          </Providers>

          {/* Floating Call Button & Popover Widget */}
          <div
            style={{
              position: "fixed",
              bottom: "clamp(20px, 4vw, 30px)",
              left: "clamp(20px, 4vw, 30px)",
              zIndex: 999,
            }}
          >
            <style>{`
              @keyframes callPulse {
                0% { box-shadow: 0 0 0 0 rgba(58, 130, 247, 0.6), 0 0 0 10px rgba(58, 130, 247, 0.4); }
                100% { box-shadow: 0 0 0 15px rgba(58, 130, 247, 0), 0 0 0 30px rgba(58, 130, 247, 0); }
              }
              .floating-call-btn:hover .call-tooltip {
                opacity: 1;
                transform: translateX(12px) translateY(-50%);
                pointer-events: auto;
              }
            `}</style>

            <AnimatePresence>
              {isWidgetOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  style={{
                    position: "absolute",
                    bottom: "75px",
                    left: 0,
                    width: "290px",
                    background: "rgba(8, 8, 16, 0.96)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(58, 130, 247, 0.3)",
                    borderRadius: "20px",
                    boxShadow:
                      "0 20px 50px rgba(0, 0, 0, 0.6), 0 0 40px rgba(58, 130, 247, 0.15)",
                    padding: "20px",
                    color: "#FFFFFF",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "16px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#3A82F7",
                        letterSpacing: "0.5px",
                        textTransform: "uppercase",
                      }}
                    >
                      Get In Touch
                    </span>
                    <button
                      onClick={() => setIsWidgetOpen(false)}
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "none",
                        borderRadius: "50%",
                        width: "24px",
                        height: "24px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "rgba(255,255,255,0.6)",
                        cursor: "pointer",
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {contactOptions.map((opt) => (
                      <div
                        key={opt.id}
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.05)",
                          borderRadius: "12px",
                          padding: "10px 12px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "4px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "11px",
                            color: "rgba(255,255,255,0.4)",
                            fontWeight: 500,
                          }}
                        >
                          {opt.label}
                        </span>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <a
                            href={opt.link}
                            style={{
                              fontSize: "13px",
                              color: "#FFFFFF",
                              fontWeight: 600,
                              textDecoration: "none",
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.color = "#3A82F7")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.color = "#FFFFFF")
                            }
                          >
                            {opt.value}
                            <ExternalLink size={11} style={{ opacity: 0.5 }} />
                          </a>

                          <button
                            onClick={() => copyToClipboard(opt.value, opt.id)}
                            style={{
                              background: "transparent",
                              border: "none",
                              color:
                                copiedText === opt.id
                                  ? "#3A82F7"
                                  : "rgba(255,255,255,0.4)",
                              cursor: "pointer",
                              padding: "4px",
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              fontSize: "11px",
                              fontWeight: 500,
                            }}
                          >
                            {copiedText === opt.id ? (
                              <Check size={13} />
                            ) : (
                              <Copy size={13} />
                            )}
                            {copiedText === opt.id && "Copied"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setIsWidgetOpen(!isWidgetOpen)}
              className="floating-call-btn group"
              style={{
                width: "clamp(48px, 5vw, 56px)",
                height: "clamp(48px, 5vw, 56px)",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #3A82F7 0%, #002244 100%)",
                border: "2px solid rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                cursor: "pointer",
                boxShadow: "0 8px 30px rgba(58, 130, 247, 0.4)",
                animation: isWidgetOpen ? "none" : "callPulse 2s infinite",
                transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "scale(1.08) translateY(-3px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 35px rgba(58, 130, 247, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1) translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 30px rgba(58, 130, 247, 0.4)";
              }}
            >
              {isWidgetOpen ? (
                <X size={20} className="transition-transform duration-300" />
              ) : (
                <Phone
                  size={22}
                  className="group-hover:rotate-12 transition-transform duration-300"
                  style={{ strokeWidth: 2.5 }}
                />
              )}

              {/* Tooltip Label */}
              {!isWidgetOpen && (
                <div
                  className="call-tooltip hidden sm:flex"
                  style={{
                    position: "absolute",
                    left: "100%",
                    top: "50%",
                    transform: "translateX(0) translateY(-50%)",
                    opacity: 0,
                    pointerEvents: "none",
                    background: "rgba(10,10,20,0.95)",
                    border: "1px solid rgba(58, 130, 247, 0.3)",
                    padding: "8px 16px",
                    borderRadius: "30px",
                    whiteSpace: "nowrap",
                    color: "#FFFFFF",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                    transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                  }}
                >
                  Contact Us
                </div>
              )}
            </button>
          </div>
        </motion.div>
    </>
  );
}
