"use client";
import React from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

import { formEndpoint } from "@/lib/forms";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { BackgroundMedia } from "@/components/shared/media";

export function Hero() {
  const ct = useCt();
  const blue = "#3A82F7";
  const { executeRecaptcha } = useGoogleReCaptcha();

  // Form state
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState("");

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      // Get reCAPTCHA token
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
      } else if (isLocalhost) {
        console.log("Running on localhost - skipping reCAPTCHA");
      }

      // Prepare form data
      const formData = {
        firstName,
        lastName,
        email,
        phone,
        message,
        clientEmail: email,
        clientName: `${firstName} ${lastName}`,
        captchaToken: token,
      };

      // Send to API
      const response = await fetch(formEndpoint("contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccessMessage(
          "✅ Thank you! Your message has been sent successfully. We'll get back to you soon!",
        );
        // Reset form after 3 seconds
        setTimeout(() => {
          setFirstName("");
          setLastName("");
          setEmail("");
          setPhone("");
          setMessage("");
          setSuccessMessage("");
        }, 3000);
      } else {
        setErrorMessage(
          result.message || "Failed to send message. Please try again.",
        );
      }
    } catch (error) {
      console.error("Submit error:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "An error occurred. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100svh",
        background:
          "radial-gradient(1000px 600px at 50% -10%, #16162f 0%, #0b0b1a 35%, #000 75%)",
        color: "#fff",
        overflow: "hidden",
        fontFamily: `Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
      }}
    >
      {/* Load Boldonse */}

      {/* ==== Top Center Section ==== */}
      <section
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "18rem", // ensures text never cuts off
          paddingBottom: "2.5rem",
          textAlign: "center",
        }}
      >
        {/* Blurred animated background */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "min(1200px, 100vw)",
              height: "min(1200px, 150vw)",

              // reduced blur for visibility
              filter: "blur(55px) saturate(140%)",

              // slightly increased for clearer visibility
              opacity: 0.75,

              transform: "translateY(-5%)",
              mixBlendMode: "screen"
            }}><BackgroundMedia
              src="/Website/DigitalMarketingServices/d8e6eb6b345ada088e2448947c483ab41-glow.mp4"
              fit="contain"
              position="center" /></div>
        </div>

        <HeadingTag
          ck="contact-us-section/hero:1"
          tag="h1"
          className="contact-us-hero-subtitle"
          style={{
            textTransform: "uppercase",
            fontWeight: 900,
            letterSpacing: ".4px",
            lineHeight: 1.8,
            fontSize: "50px",
            color: blue,
            marginTop: "0.4rem",
            fontFamily:
              "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            marginBottom: "0.3rem",
          }}>{ct("contact-us-section/hero:2", "Contact Us")}</HeadingTag>

        {/* Gradient Button */}
        <div style={{ marginTop: "1.2rem" }}>
          <button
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
              whiteSpace: "nowrap",
              background:
                "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3444DA 50%, #3444DA 100%)",
              backgroundSize: "300% 300%",
              backgroundPosition: "0% 0%",
              transition:
                "all 0.7s cubic-bezier(0.4, 0, 0.2, 1), background-position 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundPosition = "100% 100%";
              const arrowDiv =
                e.currentTarget.querySelector(".arrow-container");
              if (arrowDiv) arrowDiv.style.backgroundPosition = "100% 100%";
              const textSpan = e.currentTarget.querySelector(".view-all-text");
              if (textSpan) textSpan.style.color = "#FFFFFF";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundPosition = "0% 0%";
              const arrowDiv =
                e.currentTarget.querySelector(".arrow-container");
              if (arrowDiv) arrowDiv.style.backgroundPosition = "0% 0%";
              const textSpan = e.currentTarget.querySelector(".view-all-text");
              if (textSpan) textSpan.style.color = "#000000";
            }}
          >
            <span
              className="view-all-text relative z-10 transition-colors duration-700 group-hover:text-white"
              style={{
                fontSize: "18px",
                fontWeight: 700,
                lineHeight: "22px",
                color: "#000000",
              }}
            >{ct("contact-us-section/hero:3", "Book a Call")}</span>
            <div
              className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-90 "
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
                  style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }}
                />
              </svg>
            </div>
          </button>
        </div>
      </section>

      {/* ==== Lower Content ==== */}

      <section
        className="contact-us-form-section"
        style={{
          background: "#000",
          color: "#fff",
          maxWidth: 1240,
          marginInline: "auto",
          padding: "4rem 2rem 6rem",
          display: "grid",
          gridTemplateColumns: "1.05fr .95fr",
          gap: "clamp(20px, 4vw, 64px)",
          alignItems: "center",
        }}
      >
        {/* LEFT: TEXT BLOCK */}
        <div>
          {/* Kicker (small intro line like the screenshot has above the grid) */}

          {/* Big stacked headline: “LET’S TALK / ABOUT YOUR / BRAND” */}
          <HeadingTag
            ck="contact-us-section/hero:4"
            tag="h2"
            className="contact-us-section-title"
            style={{
              margin: "0 0 16px 0",
              fontSize: "64px",
              lineHeight: 1.5,
              textTransform: "uppercase",
              letterSpacing: ".4px",
              fontWeight: 900,
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}>
            <span
              style={{ color: "#fff", display: "block", marginBottom: "10px" }}
            >{ct("contact-us-section/hero:5", "Let’s Talk")}</span>
            <span
              style={{ color: blue, display: "block", marginBottom: "10px" }}
            >{ct("contact-us-section/hero:6", "About Your")}</span>
            <span style={{ color: blue, display: "block" }}>{ct("contact-us-section/hero:7", "Brand")}</span>
          </HeadingTag>

          {/* Paragraph like in screenshot */}
          <p
            style={{
              color: "#d3d3d3",
              fontSize: 16,
              lineHeight: 1.85,
              maxWidth: 620,
              marginTop: 16,
              fontFamily:
                "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >{ct(
            "contact-us-section/hero:8",
            "We work with you to build powerful brands that are in line with your vision and goals. Our team of creative designers and strategists will respond to your questions and assist you in discussing customized brand development options."
          )}</p>
        </div>

        {/* RIGHT: FORM CARD */}
        <div style={{ position: "relative" }}>
          {/* Glow behind the card */}
          <div
            style={{
              position: "absolute",
              inset: "-40px -40px -40px -40px",
              pointerEvents: "none",
              filter: "blur(90px)",
              background:
                "radial-gradient(60% 60% at 50% 40%, rgba(45,124,255,.22), rgba(0,0,0,0))",
            }}
          />

          <form
            onSubmit={handleSubmit}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 760, // keep card bounded
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              borderRadius: 22,
              padding: "28px 28px 32px",
              boxShadow: "0 20px 80px rgba(0,0,0,.6)",
              border: "1px solid rgba(255,255,255,0.06)",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            {/* First / Last Name */}
            <div
              className="twoCol"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", // prevents overflow
                gap: 16,
                marginBottom: 16,
              }}
            >
              <div style={{ minWidth: 0 }}>
                <label
                  htmlFor="firstName"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("contact-us-section/hero:9", "FIRST NAME")}</label>
                <input
                  id="firstName"
                  name="firstName"
                  placeholder={ct("contact-us-section/hero:10", "Your First Name")}
                  style={inputStyle}
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <label
                  htmlFor="lastName"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("contact-us-section/hero:11", "LAST NAME")}</label>
                <input
                  id="lastName"
                  name="lastName"
                  placeholder={ct("contact-us-section/hero:12", "Your Last Name")}
                  style={inputStyle}
                  type="text"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label
                htmlFor="email"
                style={{
                  display: "block",
                  fontSize: 12,
                  opacity: 0.8,
                  marginBottom: 8,
                  color: "#fff",
                }}
              >{ct("contact-us-section/hero:13", "EMAIL")}</label>
              <input
                id="email"
                name="email"
                placeholder={ct("contact-us-section/hero:14", "your.email@example.com")}
                style={inputStyle}
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Phone */}
            <div style={{ marginBottom: 16 }}>
              <label
                htmlFor="phone"
                style={{
                  display: "block",
                  fontSize: 12,
                  opacity: 0.8,
                  marginBottom: 8,
                  color: "#fff",
                }}
              >{ct("contact-us-section/hero:15", "PHONE")}</label>
              <input
                id="phone"
                name="phone"
                placeholder={ct("contact-us-section/hero:16", "+1 (555) 000-0000")}
                style={inputStyle}
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {/* Message */}
            <div style={{ marginBottom: 22 }}>
              <label
                htmlFor="message"
                style={{
                  display: "block",
                  fontSize: 12,
                  opacity: 0.8,
                  marginBottom: 8,
                  color: "#fff",
                }}
              >{ct("contact-us-section/hero:17", "YOUR MESSAGE")}</label>
              <textarea
                id="message"
                name="message"
                placeholder={ct("contact-us-section/hero:18", "Tell us about your project or inquiry...")}
                rows={4}
                style={{
                  ...inputStyle,
                  height: "auto",
                  padding: "12px 16px",
                  lineHeight: 1.5,
                  resize: "vertical",
                }}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {/* Button */}
            <div style={{ display: "grid", placeItems: "center" }}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%", // fit card width
                  maxWidth: 560,
                  height: 64,
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,0.06)",
                  background:
                    "linear-gradient(180deg, rgba(32,32,32,1) 0%, rgba(18,18,18,1) 100%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,.06), 0 10px 30px rgba(0,0,0,.45)",
                  color: blue,
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: ".6px",
                  textTransform: "uppercase",
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.6 : 1,
                }}
                aria-label={ct("contact-us-section/hero:19", "Send Message")}
              >
                {loading ? ct("contact-us-section/hero:20", "SENDING...") : ct("contact-us-section/hero:21", "SEND MESSAGE")}
              </button>
            </div>

            {/* Success/Error Messages */}
            {successMessage && (
              <div
                style={{
                  marginTop: 16,
                  padding: 16,
                  borderRadius: 12,
                  background: "rgba(34, 197, 94, 0.1)",
                  border: "1px solid rgba(34, 197, 94, 0.3)",
                  color: "#22c55e",
                  fontSize: 14,
                  textAlign: "center",
                }}
              >
                {successMessage}
              </div>
            )}
            {errorMessage && (
              <div
                style={{
                  marginTop: 16,
                  padding: 16,
                  borderRadius: 12,
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  color: "#ef4444",
                  fontSize: 14,
                  textAlign: "center",
                }}
              >
                {errorMessage}
              </div>
            )}
          </form>
        </div>

        {/* Responsive tweaks */}
        <style jsx>{`
          @media (max-width: 980px) {
            section {
              grid-template-columns: 1fr !important;
            }
          }
          @media (max-width: 860px) {
            .twoCol {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

    </main>
  );
}
const inputStyle = {
  width: "100%",
  height: 48,
  padding: "0 16px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.08)",
  background: "#fff",
  outline: "none",
  color: "rgba(12,12,12,0.9)",
  fontSize: 14,
  lineHeight: 1.2,
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
  caretColor: "#2D7CFF",
  transition: "border-color .2s ease, box-shadow .2s ease",
  boxSizing: "border-box", // <-- prevents overflow
  display: "block", // <-- prevents inline overflow
};

const headingStyle = (blue) => ({
  margin: 0,
  marginBottom: 10,
  fontSize: 15,
  lineHeight: 1.8,
  textTransform: "uppercase",
  letterSpacing: ".4px",
  fontWeight: 900,
  color: blue,
  fontFamily:
    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
});

const bodyStyle = {
  margin: 0,
  fontSize: 20,
  lineHeight: 1.6,
  color: "#eaeaea",
  fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
};

const linkStyle = {
  color: "#eaeaea",
  textDecoration: "none",
};

/* ---- Icons (inline SVGs) ---- */
function PinIcon({ color = "#2D7CFF", size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ flex: "0 0 auto", marginTop: 4 }}
    >
      <path
        d="M12 22s7-7.24 7-12a7 7 0 10-14 0c0 4.76 7 12 7 12z"
        stroke={color}
        strokeWidth="1.8"
        fill="none"
      />
      <circle cx="12" cy="10" r="2.6" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}

function PhoneIcon({ color = "#2D7CFF", size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M6.6 2.5l2.4 3.9a2 2 0 01-.3 2.4l-1.2 1.3a14 14 0 006.7 6.7l1.3-1.2a2 2 0 012.4-.3l3.9 2.4c.7.4.9 1.3.5 2l-.8 1.4c-.5.9-1.5 1.4-2.5 1.3A20.5 20.5 0 013 6.4c0-1 .5-2 1.3-2.5l1.4-.8c.7-.4 1.6-.2 2 .5z"
        stroke={color}
        strokeWidth="1.8"
      />
    </svg>
  );
}

function WhatsAppIcon({ color = "#2D7CFF", size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M20 12a8 8 0 10-14.8 4.6L4 22l5.6-1.2A8 8 0 0020 12z"
        stroke={color}
        strokeWidth="1.8"
        fill="none"
      />
      <path
        d="M8.8 9.7c.2-.6.5-.7 1-.5.3.1.7.3 1 .6.2.2.3.5.2.8-.1.3-.4.8-.5 1 .4.7 1.1 1.4 1.9 1.9.2-.1.7-.4 1-.5.3-.1.6 0 .8.2.3.3.5.7.6 1 .2.5.1.8-.5 1-1 .3-2.3.1-3.6-.8-1.4-.9-2.6-2.3-2.9-3.4-.2-.9-.1-1.3 0-1.3z"
        fill={color}
      />
    </svg>
  );
}

function MailIcon({ color = "#2D7CFF", size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2.2"
        stroke={color}
        strokeWidth="1.8"
        fill="none"
      />
      <path d="M4 7l8 6 8-6" stroke={color} strokeWidth="1.8" fill="none" />
    </svg>
  );
}
