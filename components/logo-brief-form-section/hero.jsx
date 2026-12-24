"use client";
import React from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { InquiryModal } from "@/components/shared/inquiry-modal";
import { formEndpoint } from "@/lib/forms";
import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

import { BackgroundMedia } from "@/components/shared/media";

export function Hero() {
  const ct = useCt();
  const blue = "#3A82F7";
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Multi-step state
  const [step, setStep] = React.useState(1);

  // Step 1 (Company Foundation) state
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [businessEmail, setBusinessEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [industry, setIndustry] = React.useState("");
  const [audience, setAudience] = React.useState("");

  // Form submission state
  const [loading, setLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState("");
  const [dragActive, setDragActive] = React.useState(false);

  // Step 2 (Design Vision) state
  const [brandColors, setBrandColors] = React.useState("");
  const TYPO_OPTIONS__d = [
    { key: "modern-sans", title: ct("logo-brief-form-section/hero:80", "Modern Sans"), sub: ct("logo-brief-form-section/hero:81", "Contemporary") },
    { key: "display-bold", title: ct("logo-brief-form-section/hero:82", "Display Bold"), sub: ct("logo-brief-form-section/hero:83", "Statement") },
    { key: "classic-serif", title: ct("logo-brief-form-section/hero:84", "Classic Serif"), sub: ct("logo-brief-form-section/hero:85", "Traditional") },
    { key: "script-elegant", title: ct("logo-brief-form-section/hero:86", "Script Elegant"), sub: ct("logo-brief-form-section/hero:87", "Sophisticated") },
    { key: "handwritten", title: ct("logo-brief-form-section/hero:88", "Handwritten"), sub: ct("logo-brief-form-section/hero:89", "Personal") },
    { key: "geometric", title: ct("logo-brief-form-section/hero:90", "Geometric"), sub: ct("logo-brief-form-section/hero:91", "Structured") },
    { key: "humanist", title: ct("logo-brief-form-section/hero:92", "Humanist"), sub: ct("logo-brief-form-section/hero:93", "Friendly") },
    { key: "monospace", title: ct("logo-brief-form-section/hero:94", "Monospace"), sub: ct("logo-brief-form-section/hero:95", "Technical") },
    { key: "innovation", title: ct("logo-brief-form-section/hero:96", "Innovation"), sub: ct("logo-brief-form-section/hero:97", "Contemporary") },
    { key: "condensed", title: ct("logo-brief-form-section/hero:98", "Condensed"), sub: ct("logo-brief-form-section/hero:99", "Efficient") },
  ];
  const TYPO_OPTIONS = useContentList("logo-brief-form-section/hero:1", TYPO_OPTIONS__d);
  const [selectedTypographies, setSelectedTypographies] = React.useState(
    new Set(["modern-sans"]), // default selection like screenshot
  );
  const toggleTypography = (key) => {
    setSelectedTypographies((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const LOGO_OPTIONS__d = [
    {
      key: "wordmark",
      title: ct("logo-brief-form-section/hero:100", "WORDMARK"),
      sub: ct("logo-brief-form-section/hero:101", "Typography-focused brand identity"),
    },
    { key: "lettermark", title: ct("logo-brief-form-section/hero:102", "LETTERMARK"), sub: ct("logo-brief-form-section/hero:103", "Monogram-based elegance") },
    { key: "pictorial", title: ct("logo-brief-form-section/hero:104", "PICTORIAL"), sub: ct("logo-brief-form-section/hero:105", "Iconic visual storytelling") },
    { key: "abstract", title: ct("logo-brief-form-section/hero:106", "ABSTRACT"), sub: ct("logo-brief-form-section/hero:107", "Conceptual design innovation") },
    { key: "mascot", title: ct("logo-brief-form-section/hero:108", "MASCOT"), sub: ct("logo-brief-form-section/hero:109", "Character-driven branding") },
    { key: "emblem", title: ct("logo-brief-form-section/hero:110", "EMBLEM"), sub: ct("logo-brief-form-section/hero:111", "Heritage and authority") },
  ];
  const LOGO_OPTIONS = useContentList("logo-brief-form-section/hero:2", LOGO_OPTIONS__d);
  const [logoStyle, setLogoStyle] = React.useState("lettermark");
  const [inspiration, setInspiration] = React.useState("");
  const [referenceText, setReferenceText] = React.useState("");
  const [uploads, setUploads] = React.useState([]);
  const onFilesChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length) setUploads((prev) => [...prev, ...files]);
  };
  const [brandTagline, setBrandTagline] = React.useState("");
  const [specialNotes, setSpecialNotes] = React.useState("");

  // Handle file drop
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const files = e.dataTransfer?.files;
    if (files) onFilesChange({ target: { files } });
  };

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

      // Convert files to base64
      const attachments = [];
      for (const file of uploads) {
        try {
          const reader = new FileReader();
          const base64 = await new Promise((resolve, reject) => {
            reader.onload = () => {
              const result = reader.result;
              if (typeof result === "string") {
                resolve(result.split(",")[1]);
              } else {
                reject(new Error("Invalid file read result"));
              }
            };
            reader.onerror = () => reject(new Error("File read error"));
            reader.readAsDataURL(file);
          });
          attachments.push({
            filename: file.name,
            content: base64,
            encoding: "base64",
          });
        } catch (fileError) {
          console.error("File conversion error:", fileError);
        }
      }

      // Prepare form data
      const formData = {
        firstName,
        lastName,
        businessEmail,
        phone,
        company,
        industry,
        audience,
        brandColors,
        selectedTypographies: Array.from(selectedTypographies),
        logoStyle,
        inspiration,
        referenceText,
        brandTagline,
        specialNotes,
        clientEmail: businessEmail,
        clientName: `${firstName} ${lastName}`,
        captchaToken: token,
        attachments,
      };

      // Send to API
      const response = await fetch(formEndpoint("logo-brief"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccessMessage(
          "✅ Thank you! Your brief has been submitted successfully. Check your email for confirmation.",
        );
        // Keep on Step 3 to show success message, then reset after 3 seconds
        setTimeout(() => {
          setFirstName("");
          setLastName("");
          setBusinessEmail("");
          setPhone("");
          setCompany("");
          setIndustry("");
          setAudience("");
          setBrandColors("");
          setSelectedTypographies(new Set(["modern-sans"]));
          setLogoStyle("lettermark");
          setInspiration("");
          setReferenceText("");
          setBrandTagline("");
          setSpecialNotes("");
          setUploads([]);
          setStep(1);
          setSuccessMessage("");
        }, 3000);
      } else {
        setErrorMessage(
          result.message || "Failed to submit. Please try again.",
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
          ck="logo-brief-form-section/hero:3"
          tag="h2"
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
          }}>{ct("logo-brief-form-section/hero:4", "Logo Design Brief")}</HeadingTag>

        {/* Gradient Button */}
        <div style={{ marginTop: "1.2rem" }}>
          <button
            onClick={openModal}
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
            >{ct("logo-brief-form-section/hero:5", "Book a Call")}</span>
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
                  style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }}
                />
              </svg>
            </div>
          </button>
        </div>
      </section>

      {/* ==== Lower Content ==== */}

      {/* ==== New Centered Steps + Form (replacing lower content) ==== */}
      <section
        style={{
          width: "100%",
          maxWidth: 1040,
          margin: "0 auto",
          padding: "40px 16px 64px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {/* Steps */}
        <div
          className="logo-brief-steps-container"
          style={{
            display: "flex",
            direction: "row",
            // gap: 56,
            // alignItems: "center",
            width: "100%",
            justifyContent: "space-between",
            // flexWrap: "wrap",
          }}
        >
          {/* Step 1 */}
          <div
            className={`logo-brief-step-item${step === 1 ? " active" : ""}`}
            onClick={() => setStep(1)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 9999,
                display: "grid",
                placeItems: "center",
                background: step === 1 ? blue : "#1A1A1A",
                boxShadow: "0 10px 30px rgba(0,0,0,.35)",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="34"
                height="34"
                viewBox="0 0 66 66"
                fill="none"
                aria-hidden
              >
                <path
                  d="M10.56 2.64V7.92H5.28V63.36H60.72V18.48H39.6V7.92H34.32V2.64H10.56ZM13.2 5.28H31.68V10.56H36.96V60.72H25.08V51.48H19.8V60.72H7.92V10.56H13.2V5.28ZM13.2 13.2V15.84H15.84V13.2H13.2ZM18.48 13.2V15.84H21.12V13.2H18.48ZM23.76 13.2V15.84H26.4V13.2H23.76ZM29.04 13.2V15.84H31.68V13.2H29.04ZM13.2 19.8V25.08H15.84V19.8H13.2ZM18.48 19.8V25.08H21.12V19.8H18.48ZM23.76 19.8V25.08H26.4V19.8H23.76ZM29.04 19.8V25.08H31.68V19.8H29.04ZM39.6 21.12H58.08V60.72H39.6V21.12ZM42.24 23.76V26.4H44.88V23.76H42.24ZM47.52 23.76V26.4H50.16V23.76H47.52ZM52.8 23.76V26.4H55.44V23.76H52.8ZM13.2 27.72V33H15.84V27.72H13.2ZM18.48 27.72V33H21.12V27.72H18.48ZM23.76 27.72V33H26.4V27.72H23.76ZM29.04 27.72V33H31.68V27.72H29.04ZM42.24 29.04V31.68H44.88V29.04H42.24ZM47.52 29.04V31.68H50.16V29.04H47.52ZM52.8 29.04V31.68H55.44V29.04H52.8ZM42.24 34.32V36.96H44.88V34.32H42.24ZM47.52 34.32V36.96H50.16V34.32H47.52ZM52.8 34.32V36.96H55.44V34.32H52.8ZM13.2 35.64V40.92H15.84V35.64H13.2ZM18.48 35.64V40.92H21.12V35.64H18.48ZM23.76 35.64V40.92H26.4V35.64H23.76ZM29.04 35.64V40.92H31.68V35.64H29.04ZM42.24 39.6V42.24H44.88V39.6H42.24ZM47.52 39.6V42.24H50.16V39.6H47.52ZM52.8 39.6V42.24H55.44V39.6H52.8ZM13.2 43.56V48.84H15.84V43.56H13.2ZM18.48 43.56V48.84H21.12V43.56H18.48ZM23.76 43.56V48.84H26.4V43.56H23.76ZM29.04 43.56V48.84H31.68V43.56H29.04ZM42.24 44.88V47.52H44.88V44.88H42.24ZM47.52 44.88V47.52H50.16V44.88H47.52ZM52.8 44.88V47.52H55.44V44.88H52.8ZM42.24 50.16V52.8H44.88V50.16H42.24ZM47.52 50.16V52.8H50.16V50.16H47.52ZM52.8 50.16V52.8H55.44V50.16H52.8ZM13.2 51.48V58.08H15.84V51.48H13.2ZM29.04 51.48V58.08H31.68V51.48H29.04ZM42.24 55.44V58.08H44.88V55.44H42.24ZM47.52 55.44V58.08H50.16V55.44H47.52ZM52.8 55.44V58.08H55.44V55.44H52.8Z"
                  fill="white"
                />
              </svg>
            </div>
            <div
              style={{
                textAlign: "center",
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  letterSpacing: ".6px",
                  fontWeight: 900,
                  textTransform: "uppercase",
                }}
              >{ct("logo-brief-form-section/hero:6", "Company Foundation")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("logo-brief-form-section/hero:7", "Step 1")}</div>
            </div>
          </div>

          {/* Step 2 */}
          <div
            className={`logo-brief-step-item${step === 2 ? " active" : ""}`}
            onClick={() => setStep(2)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 9999,
                display: "grid",
                placeItems: "center",
                background: step === 2 ? blue : "#1A1A1A",
                boxShadow: "0 10px 30px rgba(0,0,0,.35)",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="34"
                height="34"
                viewBox="0 0 66 66"
                fill="none"
                aria-hidden
              >
                <g clipPath="url(#clip0)">
                  <path
                    d="M56.5254 56.472C57.831 55.1666 57.831 53.0427 56.5258 51.7373C55.8936 51.1053 55.0526 50.7567 54.1582 50.7567C53.2644 50.7567 52.4234 51.1053 51.7909 51.738C50.486 53.0427 50.486 55.1667 51.7912 56.4718C53.0967 57.7768 55.2204 57.7768 56.5254 56.472Z"
                    fill="white"
                  />
                  <path
                    d="M62.3675 14.767C65.5721 11.3329 65.5061 6.2729 62.3695 3.13636C60.8165 1.58327 58.7518 0.727905 56.5554 0.727905C54.4571 0.727905 52.4798 1.51034 50.9531 2.93451L2.43352 51.4441C2.18232 51.637 1.9867 51.923 1.93973 52.2661L0.351113 63.8698C0.30275 64.2235 0.422613 64.5792 0.674916 64.8316C0.890333 65.0468 1.18117 65.1656 1.48173 65.1656C1.53314 65.1656 1.58487 65.1621 1.63661 65.1551L13.2398 63.566C13.5832 63.5192 13.8691 63.3234 14.0433 63.0534L62.3675 14.767ZM56.5554 3.01011C58.1421 3.01011 59.6337 3.62802 60.7556 4.75002C62.7959 6.79008 63.0391 9.95742 61.4852 12.2661L53.2389 4.02013C54.2109 3.36321 55.3562 3.01011 56.5554 3.01011Z"
                    fill="white"
                  />
                  <path
                    d="M18.5876 29.4976L20.6699 27.4153L4.00688 10.7522L10.8061 3.9528L14.0299 7.17697L11.6909 9.51568L13.5375 11.3622L15.8765 9.02362L17.7561 10.9031L15.4171 13.242L17.2638 15.0883L19.603 12.7497L21.4824 14.6295L18.022 18.0891L19.8691 19.9358L23.329 16.4758L25.6208 18.7674L23.2817 21.1068L25.1284 22.9531L27.4674 20.6141L29.5513 18.5335L11.847 0.829497C11.272 0.254344 10.3399 0.254344 9.76494 0.829497L0.883541 9.71101C0.308351 10.2861 0.308351 11.2183 0.883541 11.7933L18.5876 29.4976Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0">
                    <rect width="66" height="66" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <div
              style={{
                textAlign: "center",
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  letterSpacing: ".6px",
                  fontWeight: 900,
                  textTransform: "uppercase",
                }}
              >{ct("logo-brief-form-section/hero:8", "Design Vision")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("logo-brief-form-section/hero:9", "Step 2")}</div>
            </div>
          </div>

          {/* Step 3 */}
          <div
            className={`logo-brief-step-item${step === 3 ? " active" : ""}`}
            onClick={() => setStep(3)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 9999,
                display: "grid",
                placeItems: "center",
                background: step === 3 ? blue : "#1A1A1A",
                boxShadow: "0 10px 30px rgba(0,0,0,.35)",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="34"
                height="34"
                viewBox="0 0 66 66"
                fill="none"
                aria-hidden
              >
                <path
                  d="M23.4806 46.1116C23.0516 46.0243 22.6179 46.2153 22.394 46.5901C21.2743 48.9943 18.6791 50.3426 16.0675 49.8782C15.589 47.2666 16.9467 44.6619 19.3604 43.5588C19.8412 43.2642 19.9991 42.6348 19.7045 42.1516C19.5466 41.89 19.2755 41.7085 18.9714 41.6684C15.2542 40.9683 11.4451 42.2859 8.94894 45.131C6.00018 49.1805 4.88998 54.2837 5.89411 59.1936C5.96718 59.6297 6.30661 59.9691 6.74032 60.0398C7.91416 60.2307 9.10215 60.3227 10.2949 60.3227C14.6178 60.5631 18.8394 58.9532 21.9178 55.9078C24.0157 53.4234 24.8854 50.1281 24.2914 46.9318C24.2419 46.4911 23.912 46.1375 23.4782 46.0479Z"
                  fill="white"
                />
                <path
                  d="M60.7632 5.19192C60.3601 4.79356 59.5328 4.98213 59.5328 4.98213C58.036 4.8077 56.5251 4.72049 55.0142 4.71577C45.2227 4.61442 35.7966 8.4306 28.836 15.3158C27.9874 16.169 27.186 17.0647 26.4317 18.0005C23.127 16.4684 19.3415 16.3293 15.9307 17.6116C10.54 19.931 7.39088 26.538 4.78391 33.336C4.57884 33.8639 4.84284 34.4579 5.37083 34.6607C5.71025 34.7903 6.0874 34.7337 6.37261 34.5098C10.0639 31.7685 14.9007 31.1038 19.1954 32.7443L17.9154 37.3737C17.7976 37.8074 17.9767 38.2623 18.3562 38.5028C21.8118 41.0862 24.8784 44.1481 27.4618 47.5942C27.7046 47.9784 28.1642 48.1575 28.5979 48.0373L33.2249 46.7668C34.9197 51.0709 34.2526 55.9431 31.4595 59.6273C31.1106 60.0704 31.186 60.7186 31.6268 61.0651C31.912 61.2914 32.2986 61.348 32.6357 61.216C39.4312 58.602 46.0383 55.4576 48.3459 50.0857C49.6282 46.6773 49.4938 42.8988 47.9664 39.5941C48.8974 38.8257 49.7861 38.0101 50.637 37.1521C58.6064 29.0436 62.4226 17.7271 60.9895 6.44827C60.9895 6.44827 61.1686 5.61856 60.7632 5.21314Z"
                  fill="white"
                />
              </svg>
            </div>
            <div
              style={{
                textAlign: "center",
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  letterSpacing: ".6px",
                  fontWeight: 900,
                  textTransform: "uppercase",
                }}
              >{ct("logo-brief-form-section/hero:10", "Brand Essence")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("logo-brief-form-section/hero:11", "Step 3")}</div>
            </div>
          </div>
        </div>

        {/* Centered Form Card */}
        {step === 1 && (
          <div
            className="card logo-brief-form-card"
            style={{
              width: "100%",
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 22,
              padding: "32px 24px 36px",
              boxShadow: "0 20px 80px rgba(0,0,0,.6)",
              marginTop: 16,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <HeadingTag
                ck="logo-brief-form-section/hero:12"
                tag="h3"
                className="logo-brief-title"
                style={{
                  margin: 0,
                  letterSpacing: ".8px",
                  textTransform: "uppercase",
                  color: blue,
                  fontWeight: 900,
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}>{ct("logo-brief-form-section/hero:13", "Company Foundation")}</HeadingTag>
              <p
                className="logo-brief-subtitle"
                style={{
                  margin: "6px 0 0",
                  color: "#cfcfcf",
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >{ct(
                "logo-brief-form-section/hero:14",
                "Let's understand your brand's core identity"
              )}</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* First / Last Name */}
              <div
                className="twoCol"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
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
                  >{ct("logo-brief-form-section/hero:15", "FIRST NAME")}</label>
                  <input
                    id="firstName"
                    name="firstName"
                    placeholder={ct("logo-brief-form-section/hero:16", "Your First Name")}
                    style={inputStyle}
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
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
                  >{ct("logo-brief-form-section/hero:17", "LAST NAME")}</label>
                  <input
                    id="lastName"
                    name="lastName"
                    placeholder={ct("logo-brief-form-section/hero:18", "Your Last Name")}
                    style={inputStyle}
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Business Email */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="businessEmail"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("logo-brief-form-section/hero:19", "BUSINESS EMAIL")}</label>
                <input
                  id="businessEmail"
                  name="businessEmail"
                  placeholder={ct("logo-brief-form-section/hero:20", "your.email@example.com")}
                  style={inputStyle}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  required
                />
              </div>

              {/* Phone + Company */}
              <div
                className="twoCol"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginBottom: 16,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <label
                    htmlFor="phone"
                    style={{
                      display: "block",
                      fontSize: 12,
                      opacity: 0.8,
                      marginBottom: 8,
                      color: "#fff",
                    }}
                  >{ct("logo-brief-form-section/hero:21", "PHONE NUMBER")}</label>
                  <input
                    id="phone"
                    name="phone"
                    placeholder={ct("logo-brief-form-section/hero:22", "+1 (555) 000-0000")}
                    style={inputStyle}
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div style={{ minWidth: 0 }}>
                  <label
                    htmlFor="company"
                    style={{
                      display: "block",
                      fontSize: 12,
                      opacity: 0.8,
                      marginBottom: 8,
                      color: "#fff",
                    }}
                  >{ct("logo-brief-form-section/hero:23", "COMPANY NAME")}</label>
                  <input
                    id="company"
                    name="company"
                    placeholder={ct("logo-brief-form-section/hero:24", "Your Amazing Company Name")}
                    style={inputStyle}
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
              </div>

              {/* Industry */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="industry"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("logo-brief-form-section/hero:25", "INDUSTRY/SECTOR")}</label>
                <input
                  id="industry"
                  name="industry"
                  placeholder={ct("logo-brief-form-section/hero:26", "Technology, Healthcare, Finance, etc.")}
                  style={inputStyle}
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                />
              </div>

              {/* Target Audience */}
              <div style={{ marginBottom: 22 }}>
                <label
                  htmlFor="audience"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("logo-brief-form-section/hero:27", "TARGET AUDIENCE")}</label>
                <textarea
                  id="audience"
                  name="audience"
                  rows={5}
                  placeholder={ct(
                    "logo-brief-form-section/hero:28",
                    "Describe Your Ideal Customers - Their Demographics, Interests, And Preferences"
                  )}
                  style={{
                    ...inputStyle,
                    height: "auto",
                    padding: "12px 16px",
                    lineHeight: 1.6,
                    resize: "vertical",
                  }}
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                />
              </div>

              {/* Continue Button */}
              <div style={{ display: "grid", placeItems: "center" }}>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  style={{
                    height: 56,
                    minWidth: 280,
                    padding: "0 24px",
                    borderRadius: 16,
                    border: "1px solid rgba(255,255,255,0.06)",
                    background:
                      "linear-gradient(180deg, rgba(32,32,32,1) 0%, rgba(18,18,18,1) 100%)",
                    color: blue,
                    fontWeight: 900,
                    fontSize: 18,
                    letterSpacing: ".8px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    boxShadow:
                      "inset 0 1px 0 rgba(255,255,255,.06), 0 10px 30px rgba(0,0,0,.45)",
                  }}
                >{ct("logo-brief-form-section/hero:29", "CONTINUE")}</button>
              </div>
            </form>
            <style jsx>{`
              @media (max-width: 860px) {
                .twoCol {
                  grid-template-columns: 1fr !important;
                }
              }
            `}</style>
          </div>
        )}

        {step === 2 && (
          <div
            className="card logo-brief-form-card"
            style={{
              width: "100%",
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 22,
              padding: "32px 24px 36px",
              boxShadow: "0 20px 80px rgba(0,0,0,.6)",
              marginTop: 16,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <HeadingTag
                ck="logo-brief-form-section/hero:30"
                tag="h3"
                className="logo-brief-title"
                style={{
                  margin: 0,
                  fontSize: 28,
                  letterSpacing: ".8px",
                  textTransform: "uppercase",
                  color: blue,
                  fontWeight: 900,
                  lineHeight: 1.3,
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}>{ct("logo-brief-form-section/hero:31", "Design Vision")}</HeadingTag>
              <p
                className="logo-brief-subtitle"
                style={{
                  margin: "6px 0 0",
                  color: "#cfcfcf",
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >{ct("logo-brief-form-section/hero:32", "Shape your brand's visual personality")}</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* Brand Colors */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="brandColors"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("logo-brief-form-section/hero:33", "BRAND COLORS")}</label>
                <input
                  id="brandColors"
                  name="brandColors"
                  placeholder={ct(
                    "logo-brief-form-section/hero:34",
                    "Choose colors that embody your brand's personality"
                  )}
                  style={inputStyle}
                  type="text"
                  value={brandColors}
                  onChange={(e) => setBrandColors(e.target.value)}
                />
              </div>

              {/* Typography Style */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 8 }}>{ct("logo-brief-form-section/hero:35", "TYPOGRAPHY STYLE")}</div>
                <div
                  className="typo-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                    gap: 12,
                  }}
                >
                  {TYPO_OPTIONS.map((t) => {
                    const selected = selectedTypographies.has(t.key);
                    return (
                      <button
                        type="button"
                        key={t.key}
                        onClick={() => toggleTypography(t.key)}
                        style={{
                          position: "relative",
                          textAlign: "left",
                          borderRadius: 12,
                          border: "1px solid rgba(255,255,255,0.06)",
                          background: selected ? blue : "#fff",
                          color: selected ? "#fff" : "#0c0c0c",
                          height: 100,
                          padding: "12px 14px",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,.04)",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            right: 8,
                            top: 8,
                            width: 16,
                            height: 16,
                            borderRadius: 4,
                            border: "1.5px solid #d0d0d0",
                            background: selected ? "#ffffff" : "transparent",
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          <div
                            style={{
                              width: 8,
                              height: 8,
                              borderRadius: 2,
                              background: selected ? "#0c0c0c" : "transparent",
                            }}
                          />
                        </div>
                        <div
                          style={{
                            fontSize: 24,
                            fontWeight: 800,
                            lineHeight: 1,
                            marginBottom: 6,
                          }}
                        >{ct("logo-brief-form-section/hero:36", "Aa")}</div>
                        <div style={{ fontSize: 13, fontWeight: 800 }}>
                          {t.title}
                        </div>
                        <div style={{ fontSize: 11, opacity: 0.8 }}>
                          {t.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Logo Style */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 8 }}>{ct("logo-brief-form-section/hero:37", "LOGO STYLE")}</div>
                <div
                  className="logo-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: 16,
                  }}
                >
                  {LOGO_OPTIONS.map((l) => {
                    const sel = logoStyle === l.key;
                    return (
                      <button
                        type="button"
                        key={l.key}
                        onClick={() => setLogoStyle(l.key)}
                        style={{
                          textAlign: "center",
                          borderRadius: 12,
                          border: "1px solid rgba(255,255,255,0.06)",
                          background: sel ? blue : "#fff",
                          color: sel ? "#fff" : "#0c0c0c",
                          height: 120,
                          padding: "18px 14px",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,.04)",
                        }}
                      >
                        <div
                          style={{
                            fontSize: 18,
                            fontWeight: 900,
                            letterSpacing: ".4px",
                          }}
                        >
                          {l.title}
                        </div>
                        <div
                          style={{ fontSize: 12, opacity: 0.85, marginTop: 6 }}
                        >
                          {l.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Inspiration & References */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="inspiration"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("logo-brief-form-section/hero:38", "INSPIRATION & REFERENCES")}</label>
                <textarea
                  id="inspiration"
                  name="inspiration"
                  rows={3}
                  placeholder={ct(
                    "logo-brief-form-section/hero:39",
                    "Share links to logos you admire and explain what you love about them"
                  )}
                  style={{
                    ...inputStyle,
                    height: "auto",
                    padding: "12px 16px",
                    lineHeight: 1.6,
                    resize: "vertical",
                  }}
                  value={inspiration}
                  onChange={(e) => setInspiration(e.target.value)}
                />
              </div>

              {/* Reference Materials */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="referenceText"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("logo-brief-form-section/hero:40", "REFERENCE MATERIALS")}</label>
                <input
                  id="referenceText"
                  name="referenceText"
                  placeholder={ct(
                    "logo-brief-form-section/hero:41",
                    "Upload brand guidelines, mood boards, or inspiration images"
                  )}
                  style={inputStyle}
                  type="text"
                  value={referenceText}
                  onChange={(e) => setReferenceText(e.target.value)}
                />

                {/* Dropzone */}
                <div
                  className="logo-brief-dropzone"
                  style={{
                    marginTop: 12,
                    border: "2px dashed rgba(255,255,255,0.12)",
                    borderRadius: 14,
                    height: 180,
                    display: "grid",
                    placeItems: "center",
                    color: "#e0e0e0",
                    background: "rgba(0,0,0,0.2)",
                    padding: "20px 16px",
                  }}
                >
                  <div style={{ textAlign: "center" }}>
                    <div style={{ marginBottom: 10 }}>
                      <div
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: 9999,
                          display: "grid",
                          placeItems: "center",
                          background: "rgba(255,255,255,0.06)",
                          margin: "0 auto",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="46"
                          height="46"
                          viewBox="0 0 46 46"
                          fill="none"
                        >
                          <path
                            d="M29.2257 33.8281L24.6385 29.2793C22.425 27.084 21.3181 25.9865 20.0482 25.5853C18.9311 25.2324 17.7305 25.2454 16.6213 25.6224C15.3602 26.0511 14.2774 27.1723 12.1119 29.4146L1.12125 40.2703M29.2257 33.8281L30.1646 32.8972C32.3808 30.6994 33.4888 29.6006 34.7604 29.1993C35.8785 28.8465 37.08 28.8605 38.1899 29.2389C39.4516 29.669 40.5343 30.7932 42.6994 33.0413L45 35.3569M29.2257 33.8281L40.2562 44.8804M1.12125 40.2703C1.20658 40.9633 1.35189 41.5111 1.59947 41.997C2.12676 43.0318 2.96815 43.8733 4.00306 44.4005C5.17956 45 6.7197 45 9.8 45H36.2C37.9993 45 39.2734 45 40.2562 44.8804M1.12125 40.2703C0.999999 39.2858 1 38.0081 1 36.2V9.8C1 6.71972 1 5.17956 1.59947 4.00306C2.12676 2.96815 2.96815 2.12676 4.00306 1.59947C5.17956 1 6.7197 1 9.8 1H36.2C39.2803 1 40.8206 1 41.997 1.59947C43.0318 2.12676 43.8733 2.96815 44.4005 4.00306C45 5.17956 45 6.71972 45 9.8V35.3569M45 35.3569V36.2C45 39.2803 45 40.8206 44.4005 41.997C43.8733 43.0318 43.0318 43.8733 41.997 44.4005C41.5078 44.6499 40.9556 44.7954 40.2562 44.8804M36.75 14.7497C36.75 17.7874 34.2876 20.2497 31.25 20.2497C28.2124 20.2497 25.75 17.7874 25.75 14.7497C25.75 11.7121 28.2124 9.2497 31.25 9.2497C34.2876 9.2497 36.75 11.7121 36.75 14.7497Z"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>

                    <input
                      id="refFiles"
                      type="file"
                      accept=".png,.jpg,.jpeg,.pdf"
                      multiple
                      onChange={onFilesChange}
                      style={{ display: "none" }}
                    />
                    <div className="logo-brief-upload-row">
                      <label
                        htmlFor="refFiles"
                        style={{
                          padding: "8px 14px",
                          borderRadius: 10,
                          background: blue,
                          color: "#fff",
                          fontWeight: 800,
                          cursor: "pointer",
                        }}
                      >{ct("logo-brief-form-section/hero:42", "UPLOAD FILE")}</label>
                      <span style={{ marginLeft: 8, opacity: 0.85 }}>{ct("logo-brief-form-section/hero:43", "or drag and drop")}</span>
                    </div>

                    <div style={{ marginTop: 10, fontSize: 12, opacity: 0.85 }}>{ct("logo-brief-form-section/hero:44", "PNG, JPG, PDF UP TO 10MB EACH")}</div>
                  </div>
                </div>
              </div>

              {/* Selected Files List */}
              {uploads.length > 0 && (
                <div
                  style={{
                    marginTop: 16,
                    padding: 12,
                    borderRadius: 8,
                    background: "rgba(58, 130, 247, 0.1)",
                    border: `1px solid ${blue}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      marginBottom: 8,
                      color: blue,
                      textTransform: "uppercase",
                    }}
                  >
                    ✓ {uploads.length}{ct("logo-brief-form-section/hero:45", " File")}{uploads.length !== 1 ? ct("logo-brief-form-section/hero:46", "s") : ""}{" "}{ct("logo-brief-form-section/hero:47", "Selected")}</div>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>
                    {uploads.map((file, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "6px 0",
                          borderBottom:
                            idx < uploads.length - 1
                              ? "1px solid rgba(255,255,255,0.1)"
                              : "none",
                        }}
                      >
                        <span>{file.name}</span>
                        <span style={{ opacity: 0.6 }}>
                          {(file.size / 1024).toFixed(1)}{ct("logo-brief-form-section/hero:48", " KB")}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setUploads([])}
                    style={{
                      marginTop: 8,
                      padding: "4px 12px",
                      borderRadius: 6,
                      border: "1px solid rgba(255,255,255,0.2)",
                      background: "transparent",
                      color: "#ef4444",
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: "pointer",
                      textTransform: "uppercase",
                    }}
                  >{ct("logo-brief-form-section/hero:49", "Clear All")}</button>
                </div>
              )}

              {/* Continue to Step 3 */}
              <div
                className="logo-brief-button-container"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 16,
                  marginTop: 8,
                }}
              >
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="logo-brief-back-button"
                  style={{
                    height: 56,
                    minWidth: 140,
                    padding: "0 24px",
                    borderRadius: 16,
                    border: "1px solid rgba(255,255,255,0.15)",
                    background: "transparent",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 16,
                    letterSpacing: ".8px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >{ct("logo-brief-form-section/hero:50", "BACK")}</button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  style={{
                    height: 56,
                    minWidth: 140,
                    padding: "0 24px",
                    borderRadius: 16,
                    border: "1px solid rgba(255,255,255,0.06)",
                    background:
                      "linear-gradient(180deg, rgba(32,32,32,1) 0%, rgba(18,18,18,1) 100%)",
                    color: blue,
                    fontWeight: 900,
                    fontSize: 18,
                    letterSpacing: ".8px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    boxShadow:
                      "inset 0 1px 0 rgba(255,255,255,.06), 0 10px 30px rgba(0,0,0,.45)",
                  }}
                >{ct("logo-brief-form-section/hero:51", "CONTINUE")}</button>
              </div>
            </form>

            {/* Responsive tweaks for step 2 grids */}
            <style jsx>{`
              @media (max-width: 1120px) {
                .typo-grid {
                  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
                }
              }
              @media (max-width: 900px) {
                .typo-grid {
                  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
                }
                .logo-grid {
                  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
                }
              }
              @media (max-width: 640px) {
                .typo-grid {
                  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
                }
                .logo-grid {
                  grid-template-columns: 1fr !important;
                }
              }
            `}</style>
          </div>
        )}

        {step === 3 && (
          <div
            className="card logo-brief-form-card"
            style={{
              width: "100%",
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 22,
              padding: "32px 24px 36px",
              boxShadow: "0 20px 80px rgba(0,0,0,.6)",
              marginTop: 16,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <HeadingTag
                ck="logo-brief-form-section/hero:52"
                tag="h3"
                className="logo-brief-title"
                style={{
                  margin: 0,
                  fontSize: 28,
                  letterSpacing: ".8px",
                  textTransform: "uppercase",
                  color: blue,
                  fontWeight: 900,
                  lineHeight: 1.3,
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}>{ct("logo-brief-form-section/hero:53", "Brand Essence")}</HeadingTag>
              <p
                className="logo-brief-subtitle"
                style={{
                  margin: "6px 0 0",
                  color: "#cfcfcf",
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >{ct(
                "logo-brief-form-section/hero:54",
                "The finishing touches that make it yours"
              )}</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* Brand Tagline */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="tagline"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("logo-brief-form-section/hero:55", "BRAND TAGLINE")}</label>
                <input
                  id="tagline"
                  name="tagline"
                  placeholder={ct("logo-brief-form-section/hero:56", "Your memorable brand slogan")}
                  style={inputStyle}
                  type="text"
                  value={brandTagline}
                  onChange={(e) => setBrandTagline(e.target.value)}
                />
              </div>

              {/* Special Considerations */}
              <div style={{ marginBottom: 22 }}>
                <label
                  htmlFor="specialNotes"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("logo-brief-form-section/hero:57", "SPECIAL CONSIDERATIONS")}</label>
                <input
                  id="specialNotes"
                  name="specialNotes"
                  placeholder={ct(
                    "logo-brief-form-section/hero:58",
                    "Any specific requirements, cultural considerations, or unique elements we should know about"
                  )}
                  style={inputStyle}
                  type="text"
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                />
              </div>

              {/* Submit */}
              <div
                className="logo-brief-button-container"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 16,
                }}
              >
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="logo-brief-back-button"
                  style={{
                    height: 56,
                    minWidth: 140,
                    padding: "0 24px",
                    borderRadius: 16,
                    border: "1px solid rgba(255,255,255,0.15)",
                    background: "transparent",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 16,
                    letterSpacing: ".8px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >{ct("logo-brief-form-section/hero:59", "BACK")}</button>
                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={loading}
                  style={{
                    height: 56,
                    minWidth: 140,
                    padding: "0 24px",
                    borderRadius: 16,
                    border: "1px solid rgba(255,255,255,0.06)",
                    background:
                      "linear-gradient(180deg, rgba(32,32,32,1) 0%, rgba(18,18,18,1) 100%)",
                    color: blue,
                    fontWeight: 900,
                    fontSize: 18,
                    letterSpacing: ".8px",
                    textTransform: "uppercase",
                    cursor: loading ? "not-allowed" : "pointer",
                    opacity: loading ? 0.6 : 1,
                    boxShadow:
                      "inset 0 1px 0 rgba(255,255,255,.06), 0 10px 30px rgba(0,0,0,.45)",
                  }}
                >
                  {loading ? ct("logo-brief-form-section/hero:60", "SUBMITTING...") : ct("logo-brief-form-section/hero:61", "SUBMIT BRIEF")}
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
        )}
      </section>

      {
        /* Old lower content disabled */ false && (
          <section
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
                ck="logo-brief-form-section/hero:62"
                tag="h2"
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
                <span style={{ color: "#fff", display: "block" }}>{ct("logo-brief-form-section/hero:63", "Let’s Talk")}</span>
                <span style={{ color: blue, display: "block" }}>{ct("logo-brief-form-section/hero:64", "About Your")}</span>
                <span style={{ color: blue, display: "block" }}>{ct("logo-brief-form-section/hero:65", "Brand")}</span>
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
                "logo-brief-form-section/hero:66",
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
                onSubmit={(e) => e.preventDefault()}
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
                    >{ct("logo-brief-form-section/hero:67", "FIRST NAME")}</label>
                    <input
                      id="firstName"
                      name="firstName"
                      placeholder={ct("logo-brief-form-section/hero:68", "Your First Name")}
                      style={inputStyle}
                      type="text"
                      autoComplete="given-name"
                      required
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
                    >{ct("logo-brief-form-section/hero:69", "LAST NAME")}</label>
                    <input
                      id="lastName"
                      name="lastName"
                      placeholder={ct("logo-brief-form-section/hero:70", "Your Last Name")}
                      style={inputStyle}
                      type="text"
                      autoComplete="family-name"
                      required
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
                  >{ct("logo-brief-form-section/hero:71", "EMAIL")}</label>
                  <input
                    id="email"
                    name="email"
                    placeholder={ct("logo-brief-form-section/hero:72", "your.email@example.com")}
                    style={inputStyle}
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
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
                  >{ct("logo-brief-form-section/hero:73", "PHONE")}</label>
                  <input
                    id="phone"
                    name="phone"
                    placeholder={ct("logo-brief-form-section/hero:74", "+1 (555) 000-0000")}
                    style={inputStyle}
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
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
                  >{ct("logo-brief-form-section/hero:75", "YOUR MESSAGE")}</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder={ct(
                      "logo-brief-form-section/hero:76",
                      "Tell us about your project or inquiry..."
                    )}
                    rows={4}
                    style={{
                      ...inputStyle,
                      height: "auto",
                      padding: "12px 16px",
                      lineHeight: 1.5,
                      resize: "vertical",
                    }}
                    required
                  />
                </div>

                {/* Button */}
                <div style={{ display: "grid", placeItems: "center" }}>
                  <button
                    type="submit"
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
                      cursor: "pointer",
                    }}
                    aria-label={ct("logo-brief-form-section/hero:77", "Send Message")}
                  >{ct("logo-brief-form-section/hero:78", "Send Message")}</button>
                </div>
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
        )
      }
      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct("logo-brief-form-section/hero:79", "Strategy Call")}
      />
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
