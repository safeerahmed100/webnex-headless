"use client";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { X } from "lucide-react";
import { formEndpoint } from "@/lib/forms";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function InquiryModal({ isOpen, onClose, packageName, packagePrice }) {
  const ct = useCt();
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      let token = "local-dev-token";
      const isLocalhost =
        typeof window !== "undefined" &&
        (window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1");

      if (!isLocalhost && executeRecaptcha) {
        try {
          token = await executeRecaptcha("submit");
        } catch (captchaError) {
          console.warn("reCAPTCHA error:", captchaError);
          token = "no-token";
        }
      }

      const formData = {
        name,
        email,
        contactNumber,
        projectDescription,
        packageName: packageName || "General Inquiry",
        packagePrice: packagePrice || "Custom Quote",
        clientEmail: email,
        clientName: name,
        captchaToken: token,
      };

      const response = await fetch(formEndpoint("package-inquiry"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccessMessage(
          "✅ Thank you! Your inquiry has been sent successfully. We'll get back to you soon!"
        );
        setTimeout(() => {
          onClose();
          // Reset form after closing
          setName("");
          setEmail("");
          setContactNumber("");
          setProjectDescription("");
          setSuccessMessage("");
        }, 3000);
      } else {
        setErrorMessage(
          result.message || "Failed to send inquiry. Please try again."
        );
      }
    } catch (error) {
      console.error("Submit error:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "An error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.75)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 99999,
            padding: "20px",
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 760,
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.98) 0%, rgba(18,18,18,0.98) 100%)",
              borderRadius: 22,
              padding: "28px 28px 32px",
              boxShadow: "0 20px 80px rgba(0,0,0,.8)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxSizing: "border-box",
              overflow: "hidden",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              className="focus:outline-none"
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                width: "36px",
                height: "36px",
                minWidth: "36px",
                maxWidth: "36px",
                minHeight: "36px",
                maxHeight: "36px",
                padding: "0px",
                margin: "0px",
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "#FFFFFF",
                zIndex: 100000,
                boxSizing: "border-box",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.25)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
              }}
              aria-label={ct("shared/inquiry-modal:1", "Close Modal")}
            >
              <X size={18} color="#FFFFFF" />
            </button>

            {/* Modal heading */}
            <HeadingTag
              ck="shared/inquiry-modal:2"
              tag="h2"
              style={{
                color: "#3A82F7",
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                fontSize: "clamp(24px, 4vw, 32px)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.02em",
                margin: "0 0 8px 0",
              }}>
              {packageName || ct("shared/inquiry-modal:3", "General Inquiry")}
            </HeadingTag>

            <p
              style={{
                color: "rgba(255, 255, 255, 0.7)",
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                fontWeight: 400,
                margin: "0 0 24px 0",
              }}
            >{ct(
              "shared/inquiry-modal:4",
              "Fill out the form below to book a strategy call with us"
            )}</p>

            {/* Package details preview if applicable */}
            {packageName && packagePrice && (
              <div
                style={{
                  background: "rgba(58, 130, 247, 0.08)",
                  border: "1px solid rgba(58, 130, 247, 0.2)",
                  borderRadius: 12,
                  padding: "12px 16px",
                  marginBottom: 20,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    color: "#fff",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 600,
                  }}
                >{ct("shared/inquiry-modal:5", "Selected Package: ")}{packageName}
                </span>
                <span
                  style={{
                    color: "#3A82F7",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {packagePrice}
                </span>
              </div>
            )}

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              {/* Name field */}
              <div>
                <label
                  style={{
                    display: "block",
                    color: "rgba(255,255,255,0.8)",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 6,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >{ct("shared/inquiry-modal:6", "Name")}</label>
                <input
                  type="text"
                  required
                  placeholder={ct("shared/inquiry-modal:7", "Your Full Name")}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    color: "#000",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    boxSizing: "border-box",
                    outline: "none",
                  }}
                />
              </div>

              {/* Email field */}
              <div>
                <label
                  style={{
                    display: "block",
                    color: "rgba(255,255,255,0.8)",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 6,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >{ct("shared/inquiry-modal:8", "Email")}</label>
                <input
                  type="email"
                  required
                  placeholder={ct("shared/inquiry-modal:9", "your.email@example.com")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    color: "#000",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    boxSizing: "border-box",
                    outline: "none",
                  }}
                />
              </div>

              {/* Contact Number field */}
              <div>
                <label
                  style={{
                    display: "block",
                    color: "rgba(255,255,255,0.8)",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 6,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >{ct("shared/inquiry-modal:10", "Contact Number")}</label>
                <input
                  type="tel"
                  required
                  placeholder={ct("shared/inquiry-modal:11", "+1 (555) 000-0000")}
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    color: "#000",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    boxSizing: "border-box",
                    outline: "none",
                  }}
                />
              </div>

              {/* Project Description field */}
              <div>
                <label
                  style={{
                    display: "block",
                    color: "rgba(255,255,255,0.8)",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 6,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >{ct("shared/inquiry-modal:12", "Project Description")}</label>
                <textarea
                  required
                  rows={4}
                  placeholder={ct("shared/inquiry-modal:13", "Tell us about your project...")}
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    color: "#000",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    boxSizing: "border-box",
                    outline: "none",
                    resize: "vertical",
                  }}
                />
              </div>

              {/* Success / Error messages */}
              {successMessage && (
                <div
                  style={{
                    background: "rgba(34, 197, 94, 0.15)",
                    border: "1px solid rgba(34, 197, 94, 0.3)",
                    borderRadius: 8,
                    padding: 12,
                    color: "#4ade80",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 14,
                  }}
                >
                  {successMessage}
                </div>
              )}

              {errorMessage && (
                <div
                  style={{
                    background: "rgba(239, 68, 68, 0.15)",
                    border: "1px solid rgba(239, 68, 68, 0.3)",
                    borderRadius: 8,
                    padding: 12,
                    color: "#f87171",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 14,
                  }}
                >
                  {errorMessage}
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  marginTop: 8,
                  padding: "14px 28px",
                  background: "#3A82F7",
                  border: "none",
                  borderRadius: 10,
                  color: "#fff",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  fontSize: 16,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.7 : 1,
                  transition: "all 0.2s ease",
                  boxShadow: "0 4px 20px rgba(58, 130, 247, 0.4)",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.background = "#2563eb";
                    e.currentTarget.style.boxShadow =
                      "0 6px 24px rgba(58, 130, 247, 0.6)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.currentTarget.style.background = "#3A82F7";
                    e.currentTarget.style.boxShadow =
                      "0 4px 20px rgba(58, 130, 247, 0.4)";
                  }
                }}
              >
                {loading ? ct("shared/inquiry-modal:14", "Sending...") : ct("shared/inquiry-modal:15", "Submit Inquiry")}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  if (!mounted) return null;
  return createPortal(modalContent, document.body);
}
