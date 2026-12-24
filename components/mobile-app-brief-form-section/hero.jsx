"use client";
import React from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { InquiryModal } from "@/components/shared/inquiry-modal";
import { formEndpoint } from "@/lib/forms";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { BackgroundMedia } from "@/components/shared/media";

export default function Hero() {
  const ct = useCt();
  const blue = "#3A82F7";
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Multi-step state
  const [step, setStep] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState("");

  // Step 1 form state
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [businessEmail, setBusinessEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [industry, setIndustry] = React.useState("");

  // Step 2 form state
  const [appType, setAppType] = React.useState("");
  const [appPurpose, setAppPurpose] = React.useState("");
  const [designMaterials, setDesignMaterials] = React.useState("");
  const [appFeatures, setAppFeatures] = React.useState("");
  const [budget, setBudget] = React.useState("");
  const [timeline, setTimeline] = React.useState("");

  // Step 2 (Design Vision) state
  const [brandColors, setBrandColors] = React.useState("");
  const TYPO_OPTIONS = [
    { key: "modern-sans", title: "Modern Sans", sub: "Contemporary" },
    { key: "display-bold", title: "Display Bold", sub: "Statement" },
    { key: "classic-serif", title: "Classic Serif", sub: "Traditional" },
    { key: "script-elegant", title: "Script Elegant", sub: "Sophisticated" },
    { key: "handwritten", title: "Handwritten", sub: "Personal" },
    { key: "geometric", title: "Geometric", sub: "Structured" },
    { key: "humanist", title: "Humanist", sub: "Friendly" },
    { key: "monospace", title: "Monospace", sub: "Technical" },
    { key: "innovation", title: "Innovation", sub: "Contemporary" },
    { key: "condensed", title: "Condensed", sub: "Efficient" },
  ];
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

  const LOGO_OPTIONS = [
    {
      key: "wordmark",
      title: "WORDMARK",
      sub: "Typography-focused brand identity",
    },
    { key: "lettermark", title: "LETTERMARK", sub: "Monogram-based elegance" },
    { key: "pictorial", title: "PICTORIAL", sub: "Iconic visual storytelling" },
    { key: "abstract", title: "ABSTRACT", sub: "Conceptual design innovation" },
    { key: "mascot", title: "MASCOT", sub: "Character-driven branding" },
    { key: "emblem", title: "EMBLEM", sub: "Heritage and authority" },
  ];
  const [logoStyle, setLogoStyle] = React.useState("lettermark");
  const [inspiration, setInspiration] = React.useState("");
  const [referenceText, setReferenceText] = React.useState("");
  const [uploads, setUploads] = React.useState([]);
  const [dragActive, setDragActive] = React.useState(false);

  const onProjectFilesSelected = (files) => {
    const fileArray = Array.from(files || []);
    if (fileArray.length) setUploads((prev) => [...prev, ...fileArray]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const files = e.dataTransfer?.files;
    if (files) onProjectFilesSelected(files);
  };

  const handleSubmit = async () => {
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
      } else {
        console.warn("executeRecaptcha not available");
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
        appType,
        appPurpose,
        designMaterials,
        appFeatures,
        budget,
        timeline,
        clientEmail: businessEmail,
        clientName: `${firstName} ${lastName}`,
        captchaToken: token,
        attachments,
      };

      // Send to API
      const response = await fetch(formEndpoint("mobile-app-brief"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccessMessage(
          "✅ Thank you! Your brief has been submitted successfully. Check your email for confirmation.",
        );
        // Keep on Step 2 to show success message, then reset after 3 seconds
        setTimeout(() => {
          setFirstName("");
          setLastName("");
          setBusinessEmail("");
          setPhone("");
          setCompany("");
          setIndustry("");
          setAppType("");
          setAppPurpose("");
          setDesignMaterials("");
          setAppFeatures("");
          setBudget("");
          setTimeline("");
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

  const [brandTagline, setBrandTagline] = React.useState("");
  const [specialNotes, setSpecialNotes] = React.useState("");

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
              filter: "blur(55px) saturate(140%)",
              opacity: 0.75,
              transform: "translateY(-5%)",
              mixBlendMode: "screen"
            }}><BackgroundMedia
              src="/Website/DigitalMarketingServices/d8e6eb6b345ada088e2448947c483ab41-glow.mp4"
              fit="contain"
              position="center" /></div>
        </div>

        <HeadingTag
          ck="mobile-app-brief-form-section/hero:1"
          tag="h2"
          style={{
            textTransform: "uppercase",
            fontWeight: 900,
            letterSpacing: ".4px",
            lineHeight: 1.2,
            fontSize: "50px",
            color: blue,
            marginTop: "0.4rem",
            fontFamily:
              "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            marginBottom: "0.3rem",
          }}>{ct("mobile-app-brief-form-section/hero:2", "Mobile App Brief")}</HeadingTag>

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
            >{ct("mobile-app-brief-form-section/hero:3", "Book a Call")}</span>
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
          className="mobile-app-brief-steps-container"
          style={{
            display: "flex",
            direction: "row",
            width: "100%",
            justifyContent: "space-around",
          }}
        >
          {/* Step 1 */}
          <div
            className={`mobile-app-brief-step-item${step === 1 ? " active" : ""}`}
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
              >{ct("mobile-app-brief-form-section/hero:4", "Company Foundation")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("mobile-app-brief-form-section/hero:5", "Step 1")}</div>
            </div>
          </div>

          {/* Step 2 */}
          <div
            className={`mobile-app-brief-step-item${step === 2 ? " active" : ""}`}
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
              >{ct("mobile-app-brief-form-section/hero:6", "App Requirements")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("mobile-app-brief-form-section/hero:7", "Step 2")}</div>
            </div>
          </div>
        </div>

        {/* Step 1 Form */}
        {step === 1 && (
          <div
            className="card website-brief-form-card"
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
                ck="mobile-app-brief-form-section/hero:8"
                tag="h3"
                className="website-brief-title"
                style={{
                  margin: 0,
                  letterSpacing: ".8px",
                  textTransform: "uppercase",
                  color: blue,
                  fontWeight: 900,
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}>{ct("mobile-app-brief-form-section/hero:9", "Company Foundation")}</HeadingTag>
              <p
                className="website-brief-subtitle"
                style={{
                  margin: "6px 0 0",
                  color: "#cfcfcf",
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >{ct(
                "mobile-app-brief-form-section/hero:10",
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
                      lineHeight: 1.4,
                    }}
                  >{ct("mobile-app-brief-form-section/hero:11", "FIRST NAME")}</label>
                  <input
                    id="firstName"
                    name="firstName"
                    placeholder={ct("mobile-app-brief-form-section/hero:12", "Your First Name")}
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
                      lineHeight: 1.4,
                    }}
                  >{ct("mobile-app-brief-form-section/hero:13", "LAST NAME")}</label>
                  <input
                    id="lastName"
                    name="lastName"
                    placeholder={ct("mobile-app-brief-form-section/hero:14", "Your Last Name")}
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
                    lineHeight: 1.4,
                  }}
                >{ct("mobile-app-brief-form-section/hero:15", "COMPANY EMAIL")}</label>
                <input
                  id="businessEmail"
                  name="businessEmail"
                  placeholder={ct("mobile-app-brief-form-section/hero:16", "your.email@example.com")}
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
                      lineHeight: 1.4,
                    }}
                  >{ct("mobile-app-brief-form-section/hero:17", "PHONE NUMBER")}</label>
                  <input
                    id="phone"
                    name="phone"
                    placeholder={ct("mobile-app-brief-form-section/hero:18", "+1 (555) 000-0000")}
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
                      lineHeight: 1.4,
                    }}
                  >{ct("mobile-app-brief-form-section/hero:19", "COMPANY NAME")}</label>
                  <input
                    id="company"
                    name="company"
                    placeholder={ct("mobile-app-brief-form-section/hero:20", "Your Amazing Company Name")}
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
                    lineHeight: 1.4,
                  }}
                >{ct("mobile-app-brief-form-section/hero:21", "INDUSTRY/SECTOR")}</label>
                <input
                  id="industry"
                  name="industry"
                  placeholder={ct(
                    "mobile-app-brief-form-section/hero:22",
                    "Technology, Healthcare, Finance, etc."
                  )}
                  style={inputStyle}
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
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
                >{ct("mobile-app-brief-form-section/hero:23", "CONTINUE")}</button>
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

        {/* Step 2 Form */}
        {step === 2 && (
          <div
            className="card website-brief-form-card"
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
                ck="mobile-app-brief-form-section/hero:24"
                tag="h3"
                className="website-brief-title"
                style={{
                  margin: 0,
                  letterSpacing: ".8px",
                  textTransform: "uppercase",
                  color: blue,
                  fontWeight: 900,
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}>{ct("mobile-app-brief-form-section/hero:25", "APP REQUIREMENTS")}</HeadingTag>
              <p
                className="website-brief-subtitle"
                style={{
                  margin: "6px 0 0",
                  color: "#cfcfcf",
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >{ct(
                "mobile-app-brief-form-section/hero:26",
                "Tell us about your mobile app needs"
              )}</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* App Type */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="appType"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                    lineHeight: 1.4,
                  }}
                >{ct(
                  "mobile-app-brief-form-section/hero:27",
                  "WHAT TYPE OF MOBILE APP DO YOU NEED?"
                )}</label>
                <input
                  id="appType"
                  name="appType"
                  placeholder={ct(
                    "mobile-app-brief-form-section/hero:28",
                    "e.g., iOS, Android, Hybrid, Web App"
                  )}
                  style={inputStyle}
                  type="text"
                  value={appType}
                  onChange={(e) => setAppType(e.target.value)}
                />
              </div>

              {/* Main Purpose */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="appPurpose"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                    lineHeight: 1.4,
                  }}
                >{ct(
                  "mobile-app-brief-form-section/hero:29",
                  "WHAT IS THE MAIN PURPOSE OR GOAL OF YOUR APP?"
                )}</label>
                <textarea
                  id="appPurpose"
                  name="appPurpose"
                  rows={4}
                  placeholder={ct(
                    "mobile-app-brief-form-section/hero:30",
                    "Describe the core function or value your app provides."
                  )}
                  value={appPurpose}
                  onChange={(e) => setAppPurpose(e.target.value)}
                  style={{
                    ...inputStyle,
                    height: "auto",
                    padding: "12px 16px",
                    lineHeight: 1.6,
                    resize: "vertical",
                  }}
                />
              </div>

              {/* Design/Branding Materials */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="designMaterials"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                    lineHeight: 1.4,
                  }}
                >{ct(
                  "mobile-app-brief-form-section/hero:31",
                  "DO YOU HAVE ANY DESIGN OR BRANDING MATERIALS?"
                )}</label>
                <textarea
                  id="designMaterials"
                  name="designMaterials"
                  rows={4}
                  placeholder={ct(
                    "mobile-app-brief-form-section/hero:32",
                    "List or describe any existing materials."
                  )}
                  value={designMaterials}
                  onChange={(e) => setDesignMaterials(e.target.value)}
                  style={{
                    ...inputStyle,
                    height: "auto",
                    padding: "12px 16px",
                    lineHeight: 1.6,
                    resize: "vertical",
                  }}
                />
              </div>

              {/* Features */}
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="appFeatures"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                    lineHeight: 1.4,
                  }}
                >{ct(
                  "mobile-app-brief-form-section/hero:33",
                  "WHAT FEATURES DO YOU WANT IN YOUR APP?"
                )}</label>
                <textarea
                  id="appFeatures"
                  name="appFeatures"
                  rows={4}
                  placeholder={ct(
                    "mobile-app-brief-form-section/hero:34",
                    "List the main features (e.g., login, payments, push notifications, chat, etc.)"
                  )}
                  value={appFeatures}
                  onChange={(e) => setAppFeatures(e.target.value)}
                  style={{
                    ...inputStyle,
                    height: "auto",
                    padding: "12px 16px",
                    lineHeight: 1.6,
                    resize: "vertical",
                  }}
                />
              </div>

              {/* Budget + Timeline */}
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
                    htmlFor="budget"
                    style={{
                      display: "block",
                      fontSize: 12,
                      opacity: 0.8,
                      marginBottom: 8,
                      color: "#fff",
                      lineHeight: 1.4,
                    }}
                  >{ct("mobile-app-brief-form-section/hero:35", "ESTIMATED BUDGET")}</label>
                  <input
                    id="budget"
                    name="budget"
                    placeholder={ct("mobile-app-brief-form-section/hero:36", "e.g., $5,000 - $10,000")}
                    style={inputStyle}
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  />
                </div>
                <div style={{ minWidth: 0 }}>
                  <label
                    htmlFor="timeline"
                    style={{
                      display: "block",
                      fontSize: 12,
                      opacity: 0.8,
                      marginBottom: 8,
                      color: "#fff",
                      lineHeight: 1.4,
                    }}
                  >{ct("mobile-app-brief-form-section/hero:37", "EXPECTED TIMELINE")}</label>
                  <input
                    id="timeline"
                    name="timeline"
                    placeholder={ct("mobile-app-brief-form-section/hero:38", "E.g., 3 Months, ASAP")}
                    style={inputStyle}
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  />
                </div>
              </div>

              {/* Upload Reference Files */}
              <div style={{ marginBottom: 24 }}>
                <div
                  className="website-brief-label-container"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginBottom: 8,
                  }}
                >
                  <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct("mobile-app-brief-form-section/hero:39", "UPLOAD REFERENCE FILES")}</label>
                  <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                    "mobile-app-brief-form-section/hero:40",
                    "Brand guidelines, content documents, or inspiration images"
                  )}</div>
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={handleDrop}
                  style={{
                    border: `2px dashed ${
                      dragActive ? blue : "rgba(255,255,255,0.18)"
                    }`,
                    borderRadius: 16,
                    minHeight: 176,
                    display: "grid",
                    placeItems: "center",
                    padding: 16,
                    background:
                      "linear-gradient(180deg, rgba(24,24,24,0.8) 0%, rgba(16,16,16,0.8) 100%)",
                  }}
                >
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        width: 88,
                        height: 88,
                        borderRadius: 9999,
                        display: "grid",
                        placeItems: "center",
                        background: blue,
                        boxShadow: "0 10px 30px rgba(0,0,0,.35)",
                        margin: "0 auto 10px",
                      }}
                    >
                      <svg
                        width="46"
                        height="46"
                        viewBox="0 0 46 46"
                        fill="none"
                      >
                        <rect
                          x="3"
                          y="8"
                          width="40"
                          height="30"
                          rx="3"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <circle
                          cx="31"
                          cy="16"
                          r="4"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <path
                          d="M10 33l6-6 6 6 10-10 6 6"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div style={{ marginBottom: 8 }}>
                      <button
                        type="button"
                        onClick={() =>
                          document
                            .getElementById("project-files-input")
                            ?.click()
                        }
                        style={{
                          height: 40,
                          padding: "0 16px",
                          borderRadius: 10,
                          border: `1px solid ${blue}`,
                          background: blue,
                          color: "#0b0b0b",
                          fontWeight: 800,
                          letterSpacing: ".4px",
                          cursor: "pointer",
                        }}
                      >{ct("mobile-app-brief-form-section/hero:41", "UPLOAD FILE")}</button>
                    </div>
                    <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("mobile-app-brief-form-section/hero:42", "or drag and drop")}</div>
                    <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>{ct("mobile-app-brief-form-section/hero:43", "PNG, JPG, PDF UP TO 10MB EACH")}</div>
                  </div>
                  <input
                    id="project-files-input"
                    type="file"
                    accept="image/png,image/jpeg,application/pdf"
                    multiple
                    onChange={(e) => onProjectFilesSelected(e.target.files)}
                    style={{ display: "none" }}
                  />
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
                      ✓ {uploads.length}{ct("mobile-app-brief-form-section/hero:44", " File")}{uploads.length !== 1 ? ct("mobile-app-brief-form-section/hero:45", "s") : ""}{" "}{ct("mobile-app-brief-form-section/hero:46", "Selected")}</div>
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
                            {(file.size / 1024).toFixed(1)}{ct("mobile-app-brief-form-section/hero:47", " KB")}</span>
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
                    >{ct("mobile-app-brief-form-section/hero:48", "Clear All")}</button>
                  </div>
                )}
              </div>

              {/* Success/Error Messages */}
              {successMessage && (
                <div
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    background: "rgba(34, 197, 94, 0.1)",
                    border: "1px solid rgba(34, 197, 94, 0.3)",
                    color: "#22c55e",
                    fontSize: 14,
                    marginBottom: 16,
                    textAlign: "center",
                  }}
                >
                  {successMessage}
                </div>
              )}
              {errorMessage && (
                <div
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    background: "rgba(239, 68, 68, 0.1)",
                    border: "1px solid rgba(239, 68, 68, 0.3)",
                    color: "#ef4444",
                    fontSize: 14,
                    marginBottom: 16,
                    textAlign: "center",
                  }}
                >
                  {errorMessage}
                </div>
              )}

              {/* Submit Button */}
              <div
                className="website-brief-button-container"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 16,
                  marginTop: 24,
                }}
              >
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="website-brief-back-button"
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
                >{ct("mobile-app-brief-form-section/hero:49", "BACK")}</button>
                <button
                  type="button"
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
                  {loading ? ct("mobile-app-brief-form-section/hero:50", "SUBMITTING...") : ct("mobile-app-brief-form-section/hero:51", "SUBMIT BRIEF")}
                </button>
              </div>
            </form>

            {/* Responsive tweaks */}
            <style jsx>{`
              @media (max-width: 860px) {
                .twoCol {
                  grid-template-columns: 1fr !important;
                }
              }
            `}</style>
          </div>
        )}
      </section>
      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct("mobile-app-brief-form-section/hero:52", "Strategy Call")}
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
  boxSizing: "border-box",
  display: "block",
};
