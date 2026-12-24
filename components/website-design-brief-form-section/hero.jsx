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
  const [loading, setLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState("");

  // Step 1 (Company Foundation) state
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [businessEmail, setBusinessEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [website, setWebsite] = React.useState("");

  // Step 2 (Design Vision) state
  const [brandColors, setBrandColors] = React.useState("");
  const [projectGoals, setProjectGoals] = React.useState("");
  const [targetAudience, setTargetAudience] = React.useState("");

  const TYPO_OPTIONS__d = [
    { key: "modern-sans", title: ct("website-design-brief-form-section/hero:131", "Modern Sans"), sub: ct("website-design-brief-form-section/hero:132", "Contemporary") },
    { key: "display-bold", title: ct("website-design-brief-form-section/hero:133", "Display Bold"), sub: ct("website-design-brief-form-section/hero:134", "Statement") },
    { key: "classic-serif", title: ct("website-design-brief-form-section/hero:135", "Classic Serif"), sub: ct("website-design-brief-form-section/hero:136", "Traditional") },
    { key: "script-elegant", title: ct("website-design-brief-form-section/hero:137", "Script Elegant"), sub: ct("website-design-brief-form-section/hero:138", "Sophisticated") },
    { key: "handwritten", title: ct("website-design-brief-form-section/hero:139", "Handwritten"), sub: ct("website-design-brief-form-section/hero:140", "Personal") },
    { key: "geometric", title: ct("website-design-brief-form-section/hero:141", "Geometric"), sub: ct("website-design-brief-form-section/hero:142", "Structured") },
    { key: "humanist", title: ct("website-design-brief-form-section/hero:143", "Humanist"), sub: ct("website-design-brief-form-section/hero:144", "Friendly") },
    { key: "monospace", title: ct("website-design-brief-form-section/hero:145", "Monospace"), sub: ct("website-design-brief-form-section/hero:146", "Technical") },
    { key: "innovation", title: ct("website-design-brief-form-section/hero:147", "Innovation"), sub: ct("website-design-brief-form-section/hero:148", "Contemporary") },
    { key: "condensed", title: ct("website-design-brief-form-section/hero:149", "Condensed"), sub: ct("website-design-brief-form-section/hero:150", "Efficient") },
  ];
  const TYPO_OPTIONS = useContentList("website-design-brief-form-section/hero:1", TYPO_OPTIONS__d);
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
      key: "modern",
      title: ct("website-design-brief-form-section/hero:151", "MODERN"),
      sub: ct(
        "website-design-brief-form-section/hero:152",
        "Clean lines, ample white space, minimalist"
      ),
    },
    {
      key: "corporate",
      title: ct("website-design-brief-form-section/hero:153", "CORPORATE"),
      sub: ct(
        "website-design-brief-form-section/hero:154",
        "Professional, conservative, trustworthy"
      ),
    },
    {
      key: "creative",
      title: ct("website-design-brief-form-section/hero:155", "CREATIVE"),
      sub: ct(
        "website-design-brief-form-section/hero:156",
        "Artistic, unconventional, visually striking"
      ),
    },
    {
      key: "elegant",
      title: ct("website-design-brief-form-section/hero:157", "ELEGANT"),
      sub: ct(
        "website-design-brief-form-section/hero:158",
        "Sophisticated, luxurious, refined"
      ),
    },
    {
      key: "bold",
      title: ct("website-design-brief-form-section/hero:159", "BOLD"),
      sub: ct(
        "website-design-brief-form-section/hero:160",
        "Vibrant colors, strong typography, high contrast"
      ),
    },
  ];
  const LOGO_OPTIONS = useContentList("website-design-brief-form-section/hero:2", LOGO_OPTIONS__d);
  const [logoStyle, setLogoStyle] = React.useState("corporate");
  const [inspiration, setInspiration] = React.useState("");
  const [referenceText, setReferenceText] = React.useState("");
  const [uploads, setUploads] = React.useState([]);
  const onFilesChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length) setUploads((prev) => [...prev, ...files]);
  };
  const [brandTagline, setBrandTagline] = React.useState("");
  const [specialNotes, setSpecialNotes] = React.useState("");

  // Step 4 (Website Structure)
  const REQUIRED_PAGES__d = [
    { key: "home", label: ct("website-design-brief-form-section/hero:161", "Home") },
    { key: "services", label: ct("website-design-brief-form-section/hero:162", "Services/Products") },
    { key: "contact", label: ct("website-design-brief-form-section/hero:163", "Contact") },
    { key: "testimonials", label: ct("website-design-brief-form-section/hero:164", "Testimonials") },
    { key: "pricing", label: ct("website-design-brief-form-section/hero:165", "Pricing") },
    { key: "case-studies", label: ct("website-design-brief-form-section/hero:166", "Case Studies") },
    { key: "careers", label: ct("website-design-brief-form-section/hero:167", "Careers") },
    { key: "about", label: ct("website-design-brief-form-section/hero:168", "About Us") },
    { key: "blog", label: ct("website-design-brief-form-section/hero:169", "Blog") },
    { key: "portfolio", label: ct("website-design-brief-form-section/hero:170", "Portfolio/Gallery") },
    { key: "faq", label: ct("website-design-brief-form-section/hero:171", "FAQ") },
    { key: "team", label: ct("website-design-brief-form-section/hero:172", "Team") },
    { key: "events", label: ct("website-design-brief-form-section/hero:173", "Events") },
    { key: "resources", label: ct("website-design-brief-form-section/hero:174", "Resources") },
  ];
  const REQUIRED_PAGES = useContentList("website-design-brief-form-section/hero:3", REQUIRED_PAGES__d);
  const [selectedPages, setSelectedPages] = React.useState(new Set());
  const togglePage = (key) => {
    setSelectedPages((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };
  const [specialFeatures, setSpecialFeatures] = React.useState("");

  // Step 5 (Technical Requirements)
  const CMS_OPTIONS__d = [
    { value: "", label: ct("website-design-brief-form-section/hero:175", "Select an option") },
    { value: "none", label: ct("website-design-brief-form-section/hero:176", "None / Custom") },
    { value: "wordpress", label: ct("website-design-brief-form-section/hero:177", "WordPress") },
    { value: "webflow", label: ct("website-design-brief-form-section/hero:178", "Webflow") },
    { value: "shopify", label: ct("website-design-brief-form-section/hero:179", "Shopify") },
    { value: "other", label: ct("website-design-brief-form-section/hero:180", "Other / Not sure") },
  ];
  const CMS_OPTIONS = useContentList("website-design-brief-form-section/hero:4", CMS_OPTIONS__d);
  const HOSTING_OPTIONS__d = [
    { value: "", label: ct("website-design-brief-form-section/hero:181", "Select an option") },
    { value: "not-sure", label: ct(
      "website-design-brief-form-section/hero:182",
      "Not sure (recommend for me)"
    ) },
    { value: "shared", label: ct("website-design-brief-form-section/hero:183", "Shared hosting") },
    { value: "managed", label: ct("website-design-brief-form-section/hero:184", "Managed hosting") },
    { value: "cloud", label: ct("website-design-brief-form-section/hero:185", "Cloud (AWS/GCP/Azure)") },
  ];
  const HOSTING_OPTIONS = useContentList("website-design-brief-form-section/hero:5", HOSTING_OPTIONS__d);
  const MAINTENANCE_OPTIONS__d = [
    { value: "", label: ct("website-design-brief-form-section/hero:186", "Select an option") },
    { value: "self", label: ct("website-design-brief-form-section/hero:187", "I will maintain it") },
    { value: "support", label: ct("website-design-brief-form-section/hero:188", "Ongoing support plan") },
    { value: "on-demand", label: ct("website-design-brief-form-section/hero:189", "On-demand updates only") },
  ];
  const MAINTENANCE_OPTIONS = useContentList("website-design-brief-form-section/hero:6", MAINTENANCE_OPTIONS__d);
  const [cms, setCms] = React.useState("");
  const [hosting, setHosting] = React.useState("");
  const [maintenance, setMaintenance] = React.useState("");
  // Step 6 (Project Details)
  const BUDGET_OPTIONS__d = [
    { value: "", label: ct("website-design-brief-form-section/hero:190", "Select an option") },
    { value: "under-500", label: ct("website-design-brief-form-section/hero:191", "Under $500") },
    { value: "500-1k", label: ct("website-design-brief-form-section/hero:192", "$500 - $1,000") },
    { value: "1k-2k", label: ct("website-design-brief-form-section/hero:193", "$1,000 - $2,000") },
    { value: "2k-3k", label: ct("website-design-brief-form-section/hero:194", "2,000 - $3,000") },
    { value: "3k-4k", label: ct("website-design-brief-form-section/hero:195", "3,000 - $4,000") },
    { value: "4k-5k", label: ct("website-design-brief-form-section/hero:196", "$4,000 - $5,000") },
    { value: "not-sure", label: ct("website-design-brief-form-section/hero:197", "Not sure yet") },
  ];
  const BUDGET_OPTIONS = useContentList("website-design-brief-form-section/hero:7", BUDGET_OPTIONS__d);
  const [budget, setBudget] = React.useState("");
  const [timeline, setTimeline] = React.useState("");
  const [additionalRequirements, setAdditionalRequirements] =
    React.useState("");
  const [projectFiles, setProjectFiles] = React.useState([]);
  const [dragActive, setDragActive] = React.useState(false);
  const acceptTypes__d = ["image/png", "image/jpeg", "application/pdf"];
  const acceptTypes = useContentList("website-design-brief-form-section/hero:8", acceptTypes__d);
  const onProjectFilesSelected = (fileList) => {
    const incoming = Array.from(fileList || []);
    const filtered = incoming.filter(
      (f) => acceptTypes.includes(f.type) && f.size <= 10 * 1024 * 1024,
    );
    if (filtered.length) setProjectFiles((prev) => [...prev, ...filtered]);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    onProjectFilesSelected(e.dataTransfer?.files);
  };

  // Handle form submission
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
      }

      // Convert files to base64
      const attachments = [];
      for (const file of projectFiles) {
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
        website,
        brandColors,
        projectGoals,
        targetAudience,
        selectedTypographies: Array.from(selectedTypographies),
        logoStyle,
        inspiration,
        referenceText,
        selectedPages: Array.from(selectedPages),
        specialFeatures,
        cms,
        hosting,
        maintenance,
        budget,
        timeline,
        additionalRequirements,
        clientEmail: businessEmail,
        clientName: `${firstName} ${lastName}`,
        captchaToken: token,
        attachments,
      };

      // Send to API
      const response = await fetch(formEndpoint("website-brief"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccessMessage(
          "✅ Thank you! Your brief has been submitted successfully. Check your email for confirmation.",
        );
        // Keep on Step 6 to show success message, then reset after 3 seconds
        setTimeout(() => {
          setFirstName("");
          setLastName("");
          setBusinessEmail("");
          setPhone("");
          setCompany("");
          setWebsite("");
          setBrandColors("");
          setProjectGoals("");
          setTargetAudience("");
          setSelectedTypographies(new Set(["modern-sans"]));
          setLogoStyle("corporate");
          setInspiration("");
          setReferenceText("");
          setSelectedPages(new Set());
          setSpecialFeatures("");
          setCms("");
          setHosting("");
          setMaintenance("");
          setBudget("");
          setTimeline("");
          setAdditionalRequirements("");
          setProjectFiles([]);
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
      className="website-brief-main"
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
        className="website-brief-hero"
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
          ck="website-design-brief-form-section/hero:9"
          tag="h2"
          className="website-brief-subtitle"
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
          }}>{ct("website-design-brief-form-section/hero:10", "Website Design Brief")}</HeadingTag>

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
            >{ct("website-design-brief-form-section/hero:11", "Book a Call")}</span>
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
          className="steps website-brief-steps-container"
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
            onClick={() => setStep(1)}
            className={`website-brief-step-item ${step === 1 ? "active" : ""} ${
              step <= 2 ? "mobile-visible" : ""
            }`}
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
              >{ct("website-design-brief-form-section/hero:12", "Company Information")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("website-design-brief-form-section/hero:13", "Step 1")}</div>
            </div>
          </div>

          {/* Step 2 */}
          <div
            onClick={() => setStep(2)}
            className={`website-brief-step-item ${step === 2 ? "active" : ""} ${
              step <= 2 ? "mobile-visible" : ""
            }`}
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
                width="66"
                height="66"
                viewBox="0 0 66 66"
                fill="none"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M33 9L54 21V45L33 57L12 45V21L33 9ZM16.6666 26.0665L16.6667 42.3333L30.6666 50.3332V34.0666L16.6666 26.0665ZM49.3333 26.0667L35.3333 34.0666V50.3332L49.3333 42.3333L49.3333 26.0667ZM33 14.3333L19.2333 22.2L33 30.0667L46.7667 22.2L33 14.3333Z"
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
              >{ct("website-design-brief-form-section/hero:14", "Project Overview")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("website-design-brief-form-section/hero:15", "Step 2")}</div>
            </div>
          </div>

          {/* Step 3 */}
          <div
            onClick={() => setStep(3)}
            className={`website-brief-step-item ${step === 3 ? "active" : ""} ${
              step === 3 || step === 4 ? "mobile-visible" : ""
            }`}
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
                width="42"
                height="42"
                viewBox="0 0 42 42"
                fill="none"
              >
                <g clipPath="url(#clip0_2750_4016)">
                  <path
                    d="M35.9706 35.9367L35.9708 35.9365C36.8014 35.106 36.8014 33.7544 35.9708 32.9237C35.5686 32.5215 35.0333 32.2997 34.4642 32.2997C33.8954 32.2997 33.3602 32.5215 32.9577 32.9241C32.1273 33.7544 32.1273 35.106 32.9579 35.9365C33.7887 36.767 35.1401 36.767 35.9706 35.9367ZM33.6205 35.274C33.3952 35.0487 33.271 34.749 33.271 34.4301C33.271 34.1114 33.3951 33.8115 33.6205 33.5862C33.846 33.3609 34.1457 33.2367 34.4645 33.2367C34.7833 33.2367 35.0828 33.3609 35.3083 33.5862C35.7735 34.0516 35.7735 34.8086 35.3081 35.274C34.8428 35.7394 34.0859 35.7392 33.6205 35.274Z"
                    fill="white"
                  />
                  <path
                    d="M39.6885 9.39715C39.689 9.39655 39.6896 9.39615 39.6901 9.39564C39.6911 9.39464 39.692 9.39351 39.693 9.39251L39.8215 9.26406L39.8182 9.26082C41.7277 7.21183 41.6858 3.99183 39.6897 1.99585C38.7015 1.00752 37.3876 0.463196 35.9899 0.463196C34.6546 0.463196 33.3963 0.961106 32.4247 1.8674L32.4216 1.86427L32.293 1.99277C32.292 1.99384 32.2909 1.99475 32.2899 1.99582C32.2894 1.99631 32.289 1.99687 32.2885 1.99743L1.54867 32.7371L1.56064 32.7491C1.38882 32.8599 1.26433 33.0419 1.23444 33.2602L0.223502 40.6444C0.192725 40.8695 0.269002 41.0958 0.429559 41.2565C0.566642 41.3934 0.751722 41.469 0.942985 41.469C0.975699 41.469 1.00862 41.4668 1.04155 41.4623L8.4254 40.4511C8.64392 40.4213 8.82587 40.2967 8.93668 40.1249L8.94863 40.1369L39.6885 9.39715ZM35.9899 1.91551C36.9996 1.91551 37.9488 2.30872 38.6627 3.02272C39.9611 4.32094 40.1158 6.33652 39.127 7.80566L33.8794 2.55825C34.4979 2.14021 35.2267 1.91551 35.9899 1.91551ZM32.4216 3.91809L37.7676 9.26404L8.94863 38.083L6.93741 36.0719L30.0706 12.939L28.6858 11.5544L5.55286 34.6875L3.60254 32.7371L32.4216 3.91809ZM1.79211 39.8937L2.62464 33.8129L7.87266 39.061L1.79211 39.8937Z"
                    fill="white"
                  />
                  <path
                    d="M11.8289 18.7712L13.1539 17.4461L2.55019 6.84225L6.87694 2.51539L8.9285 4.56713L7.44002 6.05541L8.61513 7.23045L10.1036 5.74227L11.2997 6.93829L9.81124 8.42668L10.9864 9.6016L12.475 8.11343L13.671 9.30966L11.4689 11.5112L12.6443 12.6864L14.8461 10.4846L16.3045 11.9429L14.816 13.4316L15.9911 14.6065L17.4796 13.118L17.4806 13.1191L18.8057 11.794L7.53937 0.527831C7.17346 0.161825 6.58032 0.161825 6.21441 0.527831L0.562608 6.1797C0.196578 6.54564 0.196578 7.13886 0.562608 7.50478L11.8289 18.7712Z"
                    fill="white"
                  />
                  <path
                    d="M41.5086 34.4934C41.4917 34.4763 41.4742 34.4601 41.4564 34.4447L29.6664 22.655L26.1394 26.182L27.3121 27.3548L29.5141 25.1528L39.5192 35.1577L35.1922 39.4845L24.0145 28.3068L22.6895 29.6321L34.5296 41.4721C34.8956 41.8382 35.4887 41.8382 35.8547 41.4721L41.5068 35.8205C41.5073 35.8197 41.5079 35.8192 41.5087 35.8185C41.8747 35.4527 41.8747 34.8593 41.5086 34.4934Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_2750_4016">
                    <rect width="42" height="42" fill="white" />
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
              >{ct("website-design-brief-form-section/hero:16", "Design Preferences")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("website-design-brief-form-section/hero:17", "Step 3")}</div>
            </div>
          </div>
          {/* Step 4 */}
          <div
            onClick={() => setStep(4)}
            className={`website-brief-step-item ${step === 4 ? "active" : ""} ${
              step === 3 || step === 4 ? "mobile-visible" : ""
            }`}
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
                background: step === 4 ? blue : "#1A1A1A",
                boxShadow: "0 10px 30px rgba(0,0,0,.35)",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 56 56"
                fill="none"
              >
                <path
                  d="M55.5543 37.6152H0.44618C0.388738 37.6152 0.331851 37.6039 0.278772 37.582C0.225693 37.56 0.177463 37.5278 0.13684 37.4872C0.0962177 37.4466 0.0639991 37.3983 0.042027 37.3453C0.020055 37.2922 0.00876035 37.2353 0.00878912 37.1779C0.00876037 37.1204 0.0200542 37.0635 0.0420249 37.0105C0.0639957 36.9574 0.0962125 36.9091 0.136834 36.8685C0.177455 36.8279 0.225684 36.7957 0.278764 36.7737C0.331843 36.7517 0.388733 36.7404 0.44618 36.7405H55.5543C55.6118 36.7404 55.6687 36.7517 55.7217 36.7737C55.7748 36.7957 55.823 36.8279 55.8636 36.8685C55.9043 36.9092 55.9365 36.9574 55.9584 37.0105C55.9804 37.0635 55.9917 37.1204 55.9916 37.1779C55.9916 37.2353 55.9804 37.2922 55.9584 37.3452C55.9364 37.3983 55.9042 37.4465 55.8636 37.4871C55.823 37.5277 55.7748 37.56 55.7217 37.5819C55.6686 37.6039 55.6118 37.6152 55.5543 37.6152ZM28.0001 41.9872C27.0357 41.9872 26.2507 41.203 26.2507 40.2377C26.2507 39.2725 27.0357 38.4883 28.0001 38.4883C28.9646 38.4883 29.7497 39.2725 29.7497 40.2377C29.7497 41.203 28.9646 41.9872 28.0001 41.9872ZM28.0001 39.3631C27.5175 39.3631 27.1254 39.7559 27.1254 40.2377C27.1254 40.7195 27.5175 41.1124 28.0001 41.1124C28.4827 41.1124 28.8749 40.7195 28.8749 40.2377C28.8749 39.7559 28.4827 39.3631 28.0001 39.3631ZM20.5701 53.3603C20.5046 53.3602 20.44 53.3455 20.381 53.3171C20.3221 53.2887 20.2702 53.2475 20.2292 53.1965C20.1882 53.1454 20.1592 53.0859 20.1443 53.0221C20.1294 52.9584 20.1289 52.8922 20.143 52.8282L21.8924 44.9556C21.9446 44.7207 22.1769 44.5737 22.4144 44.6232C22.5276 44.6486 22.6261 44.7177 22.6884 44.8155C22.7507 44.9134 22.7717 45.0319 22.7468 45.1452L20.9973 53.0178C20.9757 53.1149 20.9215 53.2018 20.8439 53.2641C20.7662 53.3264 20.6696 53.3603 20.5701 53.3603ZM35.4302 53.3603C35.3307 53.3603 35.2341 53.3264 35.1565 53.2641C35.0789 53.2018 35.0248 53.1149 35.0032 53.0178L33.2539 45.1452C33.2289 45.0319 33.2498 44.9134 33.3121 44.8155C33.3743 44.7177 33.4729 44.6485 33.586 44.6232C33.8254 44.5737 34.0558 44.7207 34.1079 44.9556L35.8574 52.8282C35.8715 52.8922 35.8711 52.9584 35.8562 53.0222C35.8412 53.0859 35.8122 53.1455 35.7712 53.1966C35.7302 53.2476 35.6783 53.2888 35.6193 53.3172C35.5603 53.3455 35.4957 53.3603 35.4302 53.3603Z"
                  fill="white"
                />
                <path
                  d="M36.7475 53.3604H19.2528C19.1953 53.3604 19.1384 53.3491 19.0854 53.3271C19.0323 53.3052 18.984 53.273 18.9434 53.2323C18.9028 53.1917 18.8706 53.1435 18.8486 53.0904C18.8266 53.0373 18.8153 52.9804 18.8154 52.923C18.8154 52.8655 18.8267 52.8086 18.8486 52.7556C18.8706 52.7025 18.9028 52.6543 18.9434 52.6137C18.9841 52.573 19.0323 52.5408 19.0854 52.5189C19.1385 52.4969 19.1953 52.4856 19.2528 52.4857H36.7475C36.805 52.4857 36.8618 52.4969 36.9149 52.5189C36.968 52.5409 37.0162 52.5731 37.0568 52.6137C37.0974 52.6543 37.1296 52.7025 37.1516 52.7556C37.1736 52.8087 37.1848 52.8655 37.1848 52.923C37.1849 52.9804 37.1736 53.0373 37.1516 53.0904C37.1297 53.1435 37.0975 53.1917 37.0568 53.2323C37.0162 53.2729 36.968 53.3051 36.9149 53.3271C36.8619 53.3491 36.805 53.3604 36.7475 53.3604ZM52.9299 35.0047H3.0702C3.01276 35.0047 2.95587 34.9935 2.90279 34.9715C2.84971 34.9495 2.80148 34.9173 2.76086 34.8767C2.72024 34.8361 2.68802 34.7878 2.66605 34.7347C2.64408 34.6817 2.63278 34.6248 2.63281 34.5673V5.70118C2.63278 5.64374 2.64408 5.58685 2.66605 5.53377C2.68802 5.48069 2.72024 5.43246 2.76086 5.39184C2.80148 5.35122 2.84971 5.319 2.90279 5.29703C2.95587 5.27506 3.01276 5.26377 3.0702 5.26379H52.9299C53.1717 5.26379 53.3674 5.45947 53.3674 5.70118V34.5673C53.3674 34.6248 53.3561 34.6817 53.3341 34.7348C53.3122 34.7879 53.2799 34.8361 53.2393 34.8767C53.1987 34.9173 53.1504 34.9495 53.0973 34.9715C53.0443 34.9935 52.9874 35.0048 52.9299 35.0047ZM3.50759 34.1299H52.4926V6.13858H3.50759V34.1299Z"
                  fill="white"
                />
                <path
                  d="M52.93 43.7521H3.0703C1.38232 43.7521 0.00878906 42.3784 0.00878906 40.6906V5.70116C0.00878906 4.01318 1.38243 2.63965 3.0703 2.63965H52.93C54.6181 2.63965 55.9916 4.01329 55.9916 5.70116V40.6904C55.9916 42.3784 54.618 43.7521 52.93 43.7521ZM3.0703 3.51432C1.86412 3.51432 0.883461 4.49541 0.883461 5.70116V40.6904C0.883461 41.8965 1.86412 42.8772 3.0703 42.8772H52.93C54.1363 42.8772 55.1168 41.8965 55.1168 40.6904V5.70116C55.1168 4.49541 54.1363 3.51432 52.93 3.51432H3.0703Z"
                  fill="white"
                />
                <path
                  d="M52.93 45.4879H3.0703C1.35334 45.4879 0.00878912 44.1433 0.00878912 42.4264V40.6769C0.00876036 40.6195 0.0200542 40.5626 0.0420249 40.5095C0.0639957 40.4564 0.0962125 40.4082 0.136834 40.3676C0.177455 40.3269 0.225684 40.2947 0.278764 40.2727C0.331843 40.2508 0.388733 40.2395 0.44618 40.2395C0.503627 40.2395 0.560516 40.2508 0.613596 40.2727C0.666676 40.2947 0.714905 40.3269 0.755526 40.3676C0.796147 40.4082 0.828364 40.4564 0.850335 40.5095C0.872305 40.5626 0.883599 40.6195 0.88357 40.6769V42.4264C0.88357 43.653 1.84377 44.6131 3.07041 44.6131H52.9301C54.157 44.6131 55.1169 43.653 55.1169 42.4264V40.6906C55.1169 40.6331 55.1282 40.5762 55.1502 40.5231C55.1722 40.47 55.2044 40.4218 55.245 40.3812C55.2857 40.3406 55.3339 40.3084 55.387 40.2864C55.4401 40.2644 55.497 40.2531 55.5544 40.2532C55.6119 40.2532 55.6688 40.2645 55.7218 40.2864C55.7749 40.3084 55.8231 40.3406 55.8638 40.3812C55.9044 40.4219 55.9366 40.4701 55.9585 40.5232C55.9805 40.5762 55.9918 40.6331 55.9917 40.6906V42.4264C55.9916 44.1433 54.6471 45.4879 52.93 45.4879ZM4.81976 35.0047C4.76231 35.0047 4.70542 34.9935 4.65234 34.9715C4.59926 34.9495 4.55103 34.9173 4.51041 34.8767C4.46979 34.8361 4.43757 34.7878 4.4156 34.7347C4.39363 34.6817 4.38234 34.6248 4.38237 34.5673V5.70118C4.38234 5.64374 4.39363 5.58685 4.4156 5.53377C4.43757 5.48069 4.46979 5.43246 4.51041 5.39184C4.55103 5.35122 4.59926 5.319 4.65234 5.29703C4.70542 5.27506 4.76231 5.26377 4.81976 5.26379C4.8772 5.26377 4.93409 5.27506 4.98717 5.29703C5.04025 5.319 5.08848 5.35122 5.1291 5.39184C5.16973 5.43246 5.20194 5.48069 5.22391 5.53377C5.24588 5.58685 5.25718 5.64374 5.25715 5.70118V34.5673C5.25718 34.6248 5.24588 34.6817 5.22391 34.7347C5.20194 34.7878 5.16973 34.8361 5.1291 34.8767C5.08848 34.9173 5.04025 34.9495 4.98717 34.9715C4.93409 34.9935 4.8772 35.0047 4.81976 35.0047Z"
                  fill="white"
                />
                <path
                  d="M3.94498 8.76269H3.0702C2.82848 8.76269 2.63281 8.56713 2.63281 8.3253C2.63281 8.08347 2.82848 7.88791 3.0702 7.88791H3.94498C4.1867 7.88791 4.38238 8.08347 4.38238 8.3253C4.38238 8.56713 4.1867 8.76269 3.94498 8.76269ZM3.94498 11.3869H3.0702C2.82848 11.3869 2.63281 11.1913 2.63281 10.9495C2.63281 10.7078 2.82848 10.5121 3.0702 10.5121H3.94498C4.1867 10.5121 4.38238 10.7078 4.38238 10.9495C4.38238 11.1913 4.1867 11.3869 3.94498 11.3869ZM3.94498 14.0112H3.0702C2.82848 14.0112 2.63281 13.8156 2.63281 13.5738C2.63281 13.3319 2.82848 13.1364 3.0702 13.1364H3.94498C4.1867 13.1364 4.38238 13.3319 4.38238 13.5738C4.38238 13.8156 4.1867 14.0112 3.94498 14.0112ZM3.94498 16.6354H3.0702C2.82848 16.6354 2.63281 16.4397 2.63281 16.198C2.63281 15.9563 2.82848 15.7606 3.0702 15.7606H3.94498C4.1867 15.7606 4.38238 15.9563 4.38238 16.198C4.38238 16.4397 4.1867 16.6354 3.94498 16.6354ZM3.94498 19.2595H3.0702C2.82848 19.2595 2.63281 19.064 2.63281 18.8221C2.63281 18.5803 2.82848 18.3847 3.0702 18.3847H3.94498C4.1867 18.3847 4.38238 18.5803 4.38238 18.8221C4.38238 19.064 4.1867 19.2595 3.94498 19.2595ZM3.94498 21.8838H3.0702C3.01276 21.8838 2.95587 21.8725 2.90279 21.8505C2.84971 21.8285 2.80148 21.7963 2.76086 21.7557C2.72024 21.7151 2.68802 21.6669 2.66605 21.6138C2.64408 21.5607 2.63278 21.5038 2.63281 21.4464C2.63278 21.3889 2.64408 21.332 2.66605 21.2789C2.68802 21.2259 2.72024 21.1776 2.76086 21.137C2.80148 21.0964 2.84971 21.0642 2.90279 21.0422C2.95587 21.0202 3.01276 21.0089 3.0702 21.009H3.94498C4.00243 21.0089 4.05932 21.0202 4.1124 21.0422C4.16548 21.0642 4.21371 21.0964 4.25433 21.137C4.29495 21.1776 4.32717 21.2259 4.34914 21.2789C4.37111 21.332 4.3824 21.3889 4.38238 21.4464C4.38239 21.5038 4.37109 21.5607 4.34911 21.6138C4.32713 21.6668 4.29492 21.7151 4.2543 21.7557C4.21368 21.7963 4.16546 21.8285 4.11238 21.8505C4.05931 21.8725 4.00243 21.8838 3.94498 21.8838ZM3.94498 24.5079H3.0702C3.01276 24.5079 2.95587 24.4966 2.90279 24.4746C2.84971 24.4527 2.80148 24.4205 2.76086 24.3798C2.72024 24.3392 2.68802 24.291 2.66605 24.2379C2.64408 24.1848 2.63278 24.1279 2.63281 24.0705C2.63278 24.013 2.64408 23.9562 2.66605 23.9031C2.68802 23.85 2.72024 23.8018 2.76086 23.7611C2.80148 23.7205 2.84971 23.6883 2.90279 23.6663C2.95587 23.6444 3.01276 23.6331 3.0702 23.6331H3.94498C4.00243 23.6331 4.05932 23.6444 4.1124 23.6663C4.16548 23.6883 4.21371 23.7205 4.25433 23.7611C4.29495 23.8018 4.32717 23.85 4.34914 23.9031C4.37111 23.9562 4.3824 24.013 4.38238 24.0705C4.3824 24.1279 4.37111 24.1848 4.34914 24.2379C4.32717 24.291 4.29495 24.3392 4.25433 24.3798C4.21371 24.4205 4.16548 24.4527 4.1124 24.4746C4.05932 24.4966 4.00243 24.5079 3.94498 24.5079ZM3.94498 27.1321H3.0702C3.01276 27.1321 2.95587 27.1208 2.90279 27.0989C2.84971 27.0769 2.80148 27.0447 2.76086 27.0041C2.72024 26.9634 2.68802 26.9152 2.66605 26.8621C2.64408 26.8091 2.63278 26.7522 2.63281 26.6947C2.63278 26.6373 2.64408 26.5804 2.66605 26.5273C2.68802 26.4742 2.72024 26.426 2.76086 26.3854C2.80148 26.3448 2.84971 26.3125 2.90279 26.2906C2.95587 26.2686 3.01276 26.2573 3.0702 26.2573H3.94498C4.00243 26.2573 4.05932 26.2686 4.1124 26.2906C4.16548 26.3125 4.21371 26.3448 4.25433 26.3854C4.29495 26.426 4.32717 26.4742 4.34914 26.5273C4.37111 26.5804 4.3824 26.6373 4.38238 26.6947C4.38239 26.7522 4.37109 26.809 4.34911 26.8621C4.32713 26.9152 4.29492 26.9634 4.2543 27.004C4.21368 27.0447 4.16546 27.0769 4.11238 27.0988C4.05931 27.1208 4.00243 27.1321 3.94498 27.1321ZM3.94498 29.7563H3.0702C3.01276 29.7564 2.95587 29.7451 2.90279 29.7231C2.84971 29.7011 2.80148 29.6689 2.76086 29.6283C2.72024 29.5877 2.68802 29.5395 2.66605 29.4864C2.64408 29.4333 2.63278 29.3764 2.63281 29.319C2.63278 29.2615 2.64408 29.2046 2.66605 29.1516C2.68802 29.0985 2.72024 29.0503 2.76086 29.0096C2.80149 28.969 2.84972 28.9368 2.9028 28.9149C2.95587 28.8929 3.01276 28.8816 3.0702 28.8817H3.94498C4.00243 28.8816 4.05931 28.8929 4.11239 28.9149C4.16547 28.9368 4.2137 28.969 4.25432 29.0096C4.29495 29.0503 4.32717 29.0985 4.34914 29.1516C4.37111 29.2046 4.3824 29.2615 4.38238 29.319C4.3824 29.3764 4.37111 29.4333 4.34914 29.4864C4.32717 29.5395 4.29495 29.5877 4.25433 29.6283C4.21371 29.6689 4.16548 29.7011 4.1124 29.7231C4.05932 29.7451 4.00243 29.7564 3.94498 29.7563ZM3.94498 32.3806H3.0702C2.82848 32.3806 2.63281 32.1849 2.63281 31.9432C2.63281 31.7015 2.82848 31.5058 3.0702 31.5058H3.94498C4.1867 31.5058 4.38238 31.7015 4.38238 31.9432C4.38238 32.1849 4.1867 32.3806 3.94498 32.3806ZM10.9428 8.76269H7.44389C7.20217 8.76269 7.0065 8.56713 7.0065 8.3253C7.0065 8.08347 7.20206 7.88791 7.44389 7.88791H10.9428C11.1845 7.88791 11.3802 8.08347 11.3802 8.3253C11.3802 8.56713 11.1845 8.76269 10.9428 8.76269ZM24.9384 11.3869H14.4417C14.2 11.3869 14.0043 11.1913 14.0043 10.9495C14.0043 10.7078 14.1999 10.5121 14.4417 10.5121H24.9384C25.1803 10.5121 25.3758 10.7078 25.3758 10.9495C25.3758 11.1913 25.1803 11.3869 24.9384 11.3869ZM12.6923 11.3869H8.31856C8.07684 11.3869 7.88117 11.1913 7.88117 10.9495C7.88117 10.7078 8.07684 10.5121 8.31856 10.5121H12.6923C12.934 10.5121 13.1296 10.7078 13.1296 10.9495C13.1296 11.1913 12.934 11.3869 12.6923 11.3869ZM24.9384 14.0112H24.0638C23.822 14.0112 23.6264 13.8156 23.6264 13.5738C23.6264 13.3319 23.822 13.1364 24.0638 13.1364H24.9384C25.1803 13.1364 25.3758 13.3319 25.3758 13.5738C25.3758 13.8156 25.1803 14.0112 24.9384 14.0112ZM22.3143 14.0112H9.19334C8.95163 14.0112 8.75595 13.8156 8.75595 13.5738C8.75595 13.3319 8.95152 13.1364 9.19334 13.1364H22.3143C22.556 13.1364 22.7517 13.3319 22.7517 13.5738C22.7517 13.8156 22.556 14.0112 22.3143 14.0112ZM11.8175 19.2595H9.19334C8.95163 19.2595 8.75595 19.064 8.75595 18.8221C8.75595 18.5803 8.95152 18.3847 9.19334 18.3847H11.8176C12.0593 18.3847 12.255 18.5803 12.255 18.8221C12.255 19.064 12.0592 19.2595 11.8175 19.2595ZM24.9384 19.2595H13.567C13.3253 19.2595 13.1296 19.064 13.1296 18.8221C13.1296 18.5803 13.3253 18.3847 13.567 18.3847H24.9385C25.1804 18.3847 25.3759 18.5803 25.3759 18.8221C25.3759 19.064 25.1803 19.2595 24.9384 19.2595ZM24.9384 16.6354H10.068C9.8263 16.6354 9.63063 16.4397 9.63063 16.198C9.63063 15.9563 9.8263 15.7606 10.068 15.7606H24.9384C25.1803 15.7606 25.3758 15.9563 25.3758 16.198C25.3758 16.4397 25.1803 16.6354 24.9384 16.6354ZM24.9384 21.8838H21.4395C21.3821 21.8838 21.3252 21.8725 21.2721 21.8505C21.219 21.8285 21.1708 21.7963 21.1302 21.7557C21.0895 21.7151 21.0573 21.6669 21.0354 21.6138C21.0134 21.5607 21.0021 21.5038 21.0021 21.4464C21.0021 21.3889 21.0134 21.332 21.0354 21.2789C21.0573 21.2259 21.0895 21.1776 21.1302 21.137C21.1708 21.0964 21.219 21.0642 21.2721 21.0422C21.3252 21.0202 21.3821 21.0089 21.4395 21.009H24.9384C24.9959 21.0089 25.0528 21.0202 25.1058 21.0422C25.1589 21.0642 25.2071 21.0964 25.2478 21.137C25.2884 21.1776 25.3206 21.2259 25.3426 21.2789C25.3645 21.332 25.3758 21.3889 25.3758 21.4464C25.3758 21.5038 25.3645 21.5607 25.3426 21.6138C25.3206 21.6669 25.2884 21.7151 25.2478 21.7557C25.2071 21.7963 25.1589 21.8285 25.1058 21.8505C25.0528 21.8725 24.9959 21.8838 24.9384 21.8838ZM22.3143 24.5079H8.31856C8.26112 24.5079 8.20423 24.4966 8.15115 24.4746C8.09807 24.4527 8.04984 24.4205 8.00922 24.3798C7.9686 24.3392 7.93638 24.291 7.91441 24.2379C7.89244 24.1848 7.88114 24.1279 7.88117 24.0705C7.88114 24.013 7.89244 23.9562 7.91441 23.9031C7.93638 23.85 7.9686 23.8018 8.00922 23.7611C8.04984 23.7205 8.09807 23.6883 8.15115 23.6663C8.20423 23.6444 8.26112 23.6331 8.31856 23.6331H22.3143C22.3717 23.6331 22.4286 23.6444 22.4817 23.6663C22.5348 23.6883 22.583 23.7205 22.6236 23.7611C22.6643 23.8018 22.6965 23.85 22.7185 23.9031C22.7404 23.9562 22.7517 24.013 22.7517 24.0705C22.7517 24.1279 22.7404 24.1848 22.7185 24.2379C22.6965 24.291 22.6643 24.3392 22.6236 24.3798C22.583 24.4205 22.5348 24.4527 22.4817 24.4746C22.4286 24.4966 22.3717 24.5079 22.3143 24.5079ZM15.3165 29.7563H8.31867C8.26122 29.7564 8.20434 29.7451 8.15126 29.7231C8.09818 29.7011 8.04995 29.6689 8.00933 29.6283C7.9687 29.5877 7.93649 29.5395 7.91452 29.4864C7.89255 29.4333 7.88125 29.3764 7.88128 29.319C7.88125 29.2615 7.89255 29.2046 7.91452 29.1516C7.93649 29.0985 7.96871 29.0503 8.00933 29.0096C8.04995 28.969 8.09819 28.9368 8.15126 28.9149C8.20434 28.8929 8.26123 28.8816 8.31867 28.8817H15.3165C15.3739 28.8816 15.4308 28.8929 15.4839 28.9149C15.537 28.9368 15.5852 28.969 15.6258 29.0096C15.6664 29.0503 15.6987 29.0985 15.7206 29.1516C15.7426 29.2046 15.7539 29.2615 15.7539 29.319C15.7539 29.3764 15.7426 29.4333 15.7206 29.4864C15.6987 29.5395 15.6665 29.5877 15.6258 29.6283C15.5852 29.6689 15.537 29.7011 15.4839 29.7231C15.4308 29.7451 15.3739 29.7564 15.3165 29.7563ZM24.9384 27.1321H20.5648C20.5074 27.1321 20.4505 27.1208 20.3974 27.0989C20.3443 27.0769 20.2961 27.0447 20.2555 27.0041C20.2149 26.9634 20.1827 26.9152 20.1607 26.8621C20.1387 26.8091 20.1274 26.7522 20.1275 26.6947C20.1274 26.6373 20.1387 26.5804 20.1607 26.5273C20.1827 26.4742 20.2149 26.426 20.2555 26.3854C20.2961 26.3448 20.3443 26.3125 20.3974 26.2906C20.4505 26.2686 20.5074 26.2573 20.5648 26.2573H24.9384C24.9959 26.2573 25.0528 26.2686 25.1058 26.2906C25.1589 26.3125 25.2071 26.3448 25.2478 26.3854C25.2884 26.426 25.3206 26.4742 25.3426 26.5273C25.3645 26.5804 25.3758 26.6373 25.3758 26.6947C25.3758 26.7522 25.3645 26.8091 25.3426 26.8621C25.3206 26.9152 25.2884 26.9634 25.2478 27.0041C25.2071 27.0447 25.1589 27.0769 25.1058 27.0989C25.0528 27.1208 24.9959 27.1321 24.9384 27.1321ZM18.8154 27.1321H9.19334C9.1359 27.1321 9.07901 27.1208 9.02593 27.0989C8.97285 27.0769 8.92462 27.0447 8.884 27.0041C8.84338 26.9634 8.81116 26.9152 8.78919 26.8621C8.76722 26.8091 8.75592 26.7522 8.75595 26.6947C8.75592 26.6373 8.76722 26.5804 8.78919 26.5273C8.81116 26.4742 8.84338 26.426 8.884 26.3854C8.92462 26.3448 8.97285 26.3125 9.02593 26.2906C9.07901 26.2686 9.1359 26.2573 9.19334 26.2573H18.8154C18.8728 26.2573 18.9297 26.2686 18.9828 26.2906C19.0359 26.3125 19.0841 26.3448 19.1247 26.3854C19.1654 26.426 19.1976 26.4742 19.2195 26.5273C19.2415 26.5804 19.2528 26.6373 19.2528 26.6947C19.2528 26.7522 19.2415 26.8091 19.2195 26.8621C19.1976 26.9152 19.1654 26.9634 19.1247 27.0041C19.0841 27.0447 19.0359 27.0769 18.9828 27.0989C18.9297 27.1208 18.8728 27.1321 18.8154 27.1321ZM10.9428 32.3806H7.44389C7.20217 32.3806 7.0065 32.1849 7.0065 31.9432C7.0065 31.7015 7.20206 31.5058 7.44389 31.5058H10.9428C11.1845 31.5058 11.3802 31.7015 11.3802 31.9432C11.3802 32.1849 11.1845 32.3806 10.9428 32.3806ZM24.9384 24.5079H24.0638C24.0063 24.5079 23.9494 24.4966 23.8963 24.4746C23.8433 24.4527 23.795 24.4205 23.7544 24.3798C23.7138 24.3392 23.6816 24.291 23.6596 24.2379C23.6376 24.1848 23.6263 24.1279 23.6264 24.0705C23.6263 24.013 23.6376 23.9562 23.6596 23.9031C23.6816 23.85 23.7138 23.8018 23.7544 23.7611C23.795 23.7205 23.8433 23.6883 23.8963 23.6663C23.9494 23.6444 24.0063 23.6331 24.0638 23.6331H24.9384C24.9959 23.6331 25.0528 23.6444 25.1058 23.6663C25.1589 23.6883 25.2071 23.7205 25.2478 23.7611C25.2884 23.8018 25.3206 23.85 25.3426 23.9031C25.3645 23.9562 25.3758 24.013 25.3758 24.0705C25.3759 24.1279 25.3646 24.1848 25.3426 24.2379C25.3206 24.291 25.2884 24.3392 25.2478 24.3799C25.2072 24.4205 25.1589 24.4527 25.1059 24.4747C25.0528 24.4966 24.9959 24.5079 24.9384 24.5079ZM19.6901 21.8838H9.19334C9.1359 21.8838 9.07901 21.8725 9.02593 21.8505C8.97285 21.8285 8.92462 21.7963 8.884 21.7557C8.84338 21.7151 8.81116 21.6669 8.78919 21.6138C8.76722 21.5607 8.75592 21.5038 8.75595 21.4464C8.75592 21.3889 8.76722 21.332 8.78919 21.2789C8.81116 21.2259 8.84338 21.1776 8.884 21.137C8.92462 21.0964 8.97285 21.0642 9.02593 21.0422C9.07901 21.0202 9.1359 21.0089 9.19334 21.009H19.6902C19.7476 21.0089 19.8045 21.0202 19.8576 21.0422C19.9107 21.0642 19.9589 21.0964 19.9995 21.137C20.0401 21.1776 20.0724 21.2259 20.0943 21.2789C20.1163 21.332 20.1276 21.3889 20.1276 21.4464C20.1276 21.5038 20.1163 21.5607 20.0943 21.6138C20.0723 21.6669 20.0401 21.7151 19.9994 21.7557C19.9588 21.7963 19.9106 21.8286 19.8575 21.8505C19.8044 21.8725 19.7475 21.8838 19.6901 21.8838Z"
                  fill="white"
                />
                <path
                  d="M27.9999 35.0047C27.9424 35.0047 27.8856 34.9935 27.8325 34.9715C27.7794 34.9495 27.7312 34.9173 27.6905 34.8767C27.6499 34.8361 27.6177 34.7878 27.5957 34.7347C27.5738 34.6817 27.5625 34.6248 27.5625 34.5673V5.70118C27.5625 5.64374 27.5738 5.58685 27.5957 5.53377C27.6177 5.48069 27.6499 5.43246 27.6905 5.39184C27.7312 5.35122 27.7794 5.319 27.8325 5.29703C27.8856 5.27506 27.9424 5.26377 27.9999 5.26379C28.0573 5.26377 28.1142 5.27506 28.1673 5.29703C28.2204 5.319 28.2686 5.35122 28.3092 5.39185C28.3498 5.43247 28.382 5.4807 28.404 5.53378C28.4259 5.58686 28.4372 5.64374 28.4372 5.70118V34.5673C28.4372 34.6248 28.4259 34.6817 28.404 34.7347C28.382 34.7878 28.3498 34.836 28.3092 34.8767C28.2686 34.9173 28.2204 34.9495 28.1673 34.9715C28.1142 34.9934 28.0573 35.0047 27.9999 35.0047Z"
                  fill="white"
                />
                <path
                  d="M49.4307 29.7563C49.3579 29.7564 49.2863 29.7382 49.2223 29.7034C49.1583 29.6687 49.104 29.6185 49.0643 29.5574L43.7449 21.3743L38.4256 29.5574C38.2949 29.7615 38.0225 29.817 37.8209 29.6863C37.7237 29.6229 37.6556 29.5236 37.6316 29.41C37.6075 29.2965 37.6295 29.1781 37.6927 29.0807L43.3785 20.3333C43.5391 20.0848 43.9507 20.0848 44.1114 20.3333L49.7971 29.0807C49.8603 29.1781 49.8823 29.2965 49.8583 29.41C49.8343 29.5236 49.7662 29.6229 49.669 29.6863C49.5957 29.734 49.5128 29.7563 49.4307 29.7563Z"
                  fill="white"
                />
                <path
                  d="M34.5604 29.7564C34.4812 29.7564 34.4035 29.7349 34.3356 29.6942C34.2677 29.6535 34.2121 29.5952 34.1747 29.5254C34.1373 29.4556 34.1196 29.377 34.1234 29.2979C34.1273 29.2188 34.1525 29.1422 34.1964 29.0764L37.6953 23.8331C37.7352 23.7733 37.7894 23.7242 37.8528 23.6902C37.9163 23.6563 37.9872 23.6385 38.0592 23.6385C38.1312 23.6385 38.202 23.6563 38.2655 23.6902C38.329 23.7242 38.3831 23.7733 38.4231 23.8331L40.147 26.4171C40.2113 26.5137 40.2347 26.6318 40.2119 26.7455C40.1892 26.8592 40.1222 26.9592 40.0257 27.0236C39.8249 27.156 39.5535 27.1039 39.4193 26.9023L38.0593 24.8637L34.9242 29.5616C34.8843 29.6215 34.8302 29.6706 34.7667 29.7046C34.7032 29.7386 34.6324 29.7564 34.5604 29.7564ZM34.5604 23.6332C33.3541 23.6332 32.3735 22.6521 32.3735 21.4464C32.3735 20.2406 33.3541 19.2595 34.5604 19.2595C35.7665 19.2595 36.7472 20.2406 36.7472 21.4464C36.7473 22.6521 35.7666 23.6332 34.5604 23.6332ZM34.5604 20.1343C33.8369 20.1343 33.2483 20.7228 33.2483 21.4464C33.2483 22.1699 33.8369 22.7584 34.5604 22.7584C35.2839 22.7584 35.8724 22.1699 35.8724 21.4464C35.8724 20.7228 35.284 20.1343 34.5604 20.1343Z"
                  fill="white"
                />
                <path
                  d="M50.3056 29.7564H31.0615C30.8197 29.7564 30.624 29.5608 30.624 29.319V17.9475C30.624 17.89 30.6353 17.8331 30.6573 17.78C30.6792 17.7269 30.7115 17.6787 30.7521 17.6381C30.7927 17.5975 30.841 17.5652 30.8941 17.5433C30.9472 17.5213 31.0041 17.51 31.0615 17.5101H50.3055C50.363 17.51 50.4198 17.5213 50.4729 17.5433C50.526 17.5653 50.5742 17.5975 50.6148 17.6381C50.6554 17.6787 50.6876 17.727 50.7096 17.7801C50.7316 17.8331 50.7428 17.89 50.7428 17.9475V29.319C50.7429 29.3764 50.7316 29.4333 50.7097 29.4864C50.6877 29.5395 50.6555 29.5877 50.6149 29.6283C50.5743 29.669 50.5261 29.7012 50.473 29.7231C50.4199 29.7451 50.3631 29.7564 50.3056 29.7564ZM31.4988 28.8817H49.8682V18.3849H31.4988V28.8817Z"
                  fill="white"
                />
                <path
                  d="M50.3056 8.76269H31.0615C30.8197 8.76269 30.624 8.56713 30.624 8.3253C30.624 8.08347 30.8197 7.88791 31.0615 7.88791H50.3055C50.5473 7.88791 50.7428 8.08347 50.7428 8.3253C50.7428 8.56713 50.5473 8.76269 50.3056 8.76269Z"
                  fill="white"
                />
                <path
                  d="M50.3054 15.7606C50.248 15.7607 50.1911 15.7494 50.138 15.7274C50.085 15.7054 50.0367 15.6732 49.9961 15.6326C49.9555 15.592 49.9233 15.5437 49.9013 15.4907C49.8794 15.4376 49.8681 15.3807 49.8682 15.3232V8.32542C49.8682 8.0837 50.0636 7.88803 50.3054 7.88803C50.5473 7.88803 50.7427 8.08359 50.7427 8.32542V15.3232C50.7428 15.3807 50.7315 15.4376 50.7095 15.4906C50.6876 15.5437 50.6554 15.5919 50.6148 15.6326C50.5741 15.6732 50.5259 15.7054 50.4728 15.7274C50.4198 15.7494 50.3629 15.7607 50.3054 15.7606Z"
                  fill="white"
                />
                <path
                  d="M50.3056 15.7606H31.0615C30.8197 15.7606 30.624 15.5651 30.624 15.3232C30.624 15.0814 30.8197 14.8858 31.0615 14.8858H50.3055C50.5473 14.8858 50.7428 15.0814 50.7428 15.3232C50.7428 15.5651 50.5473 15.7606 50.3056 15.7606Z"
                  fill="white"
                />
                <path
                  d="M47.6814 12.2616H31.0615C30.8197 12.2616 30.624 12.066 30.624 11.8242C30.624 11.5824 30.8197 11.3868 31.0615 11.3868H47.6814C47.923 11.3868 48.1187 11.5824 48.1187 11.8242C48.1187 12.066 47.923 12.2616 47.6814 12.2616Z"
                  fill="white"
                />
                <path
                  d="M50.3056 32.3806H31.0615C30.8197 32.3806 30.624 32.1849 30.624 31.9432C30.624 31.7015 30.8197 31.5058 31.0615 31.5058H50.3055C50.5473 31.5058 50.7428 31.7015 50.7428 31.9432C50.7428 32.1849 50.5473 32.3806 50.3056 32.3806Z"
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
              >{ct("website-design-brief-form-section/hero:18", "Website Structure")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("website-design-brief-form-section/hero:19", "Step 4")}</div>
            </div>
          </div>
          {/* Step 5 */}
          <div
            onClick={() => setStep(5)}
            className={`website-brief-step-item ${step === 5 ? "active" : ""} ${
              step >= 5 ? "mobile-visible" : ""
            }`}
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
                background: step === 5 ? blue : "#1A1A1A",
                boxShadow: "0 10px 30px rgba(0,0,0,.35)",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="49"
                height="50"
                viewBox="0 0 49 50"
                fill="none"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M26.85 49C28.0806 49 29.1304 48.0904 29.3308 46.8503C29.5154 45.8471 30.2226 45.0273 31.174 44.7143C31.9491 44.4424 32.7071 44.1218 33.4434 43.7543C34.3196 43.2966 35.3706 43.3651 36.1828 43.9326C37.1657 44.6543 38.5159 44.5425 39.3721 43.6686L42.7024 40.2674C43.5987 39.352 43.7151 37.9089 42.9777 36.856C42.409 36.0074 42.3271 34.9134 42.7628 33.9863C43.05 33.3424 43.3032 32.6831 43.5215 32.0114C43.8342 30.953 44.6973 30.1603 45.7608 29.9543C47.0432 29.7451 47.99 28.6202 48 27.2937V23.0389C48.0068 21.5101 46.9255 20.2024 45.4485 19.9531C44.328 19.7354 43.3924 18.9517 42.9643 17.872C42.8367 17.568 42.7024 17.2663 42.5614 16.9669C41.992 15.8472 42.0706 14.4987 42.7662 13.456C43.6361 12.2213 43.5025 10.5249 42.4506 9.448L40.0033 6.94857C38.7962 5.71538 36.8925 5.55578 35.5047 6.57143L35.4275 6.62629C34.3912 7.33861 33.0725 7.46762 31.9226 6.96914C30.6925 6.51695 29.7857 5.4374 29.5357 4.12686L29.502 4.01029C29.2258 2.27533 27.7587 1.00072 26.0374 1H23.0831C21.3157 0.999178 19.8072 2.30481 19.518 4.08572L19.4643 4.32571C19.227 5.58115 18.3673 6.62018 17.1949 7.06857C16.0648 7.5639 14.7653 7.43454 13.7503 6.72572L13.5826 6.60229C12.1588 5.55431 10.201 5.71549 8.9597 6.98286L6.70714 9.28686C5.57811 10.4463 5.43625 12.2695 6.37143 13.5966C7.10415 14.7058 7.19746 16.1311 6.61658 17.3303L6.47197 17.6731C6.00162 18.844 4.98347 19.6926 3.76629 19.9291C2.17517 20.1942 1.00517 21.5951 1 23.2411V27.0571C1.00035 28.5088 2.02849 29.7472 3.43057 29.9851C4.58371 30.2111 5.52302 31.0638 5.87802 32.2069C6.03468 32.6639 6.20925 33.1213 6.40173 33.5783C6.84969 34.5829 6.75018 35.7534 6.1397 36.664C5.33433 37.8085 5.45932 39.3805 6.43513 40.3771L9.56054 43.5726C10.4544 44.4853 11.8641 44.6029 12.8908 43.8503C13.7482 43.252 14.8586 43.1862 15.778 43.6789C16.4332 44.0104 17.1057 44.3046 17.7923 44.56C18.7526 44.8984 19.4605 45.7377 19.6454 46.7577C19.8413 48.041 20.9187 48.9904 22.1903 49H26.85Z"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M17 25C17 29.4184 20.3578 33 24.5001 33C28.6423 33 32 29.4184 32 25C32 20.5817 28.6423 17 24.5001 17C20.3578 17 17 20.5817 17 25Z"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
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
              >{ct("website-design-brief-form-section/hero:20", "Technical Requirements")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("website-design-brief-form-section/hero:21", "Step 5")}</div>
            </div>
          </div>
          {/* Step 6 */}
          <div
            onClick={() => setStep(6)}
            className={`website-brief-step-item ${step === 6 ? "active" : ""} ${
              step >= 5 ? "mobile-visible" : ""
            }`}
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
                background: step === 6 ? blue : "#1A1A1A",
                boxShadow: "0 10px 30px rgba(0,0,0,.35)",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="44"
                height="44"
                viewBox="0 0 44 44"
                fill="none"
              >
                <g clipPath="url(#clip0_2750_4084)">
                  <path
                    d="M39.111 7.33334H4.88878C4.24047 7.33334 3.61872 7.59088 3.1603 8.0493C2.70187 8.50773 2.44434 9.12948 2.44434 9.77779V34.2222C2.44434 34.8705 2.70187 35.4923 3.1603 35.9507C3.61872 36.4091 4.24047 36.6667 4.88878 36.6667H39.111C39.7593 36.6667 40.3811 36.4091 40.8395 35.9507C41.2979 35.4923 41.5554 34.8705 41.5554 34.2222V9.77779C41.5554 9.12948 41.2979 8.50773 40.8395 8.0493C40.3811 7.59088 39.7593 7.33334 39.111 7.33334ZM39.111 34.2222H4.88878V9.77779H39.111V34.2222Z"
                    fill="white"
                  />
                  <path
                    d="M10.9996 17.1111H32.9996C33.3237 17.1111 33.6346 16.9823 33.8638 16.7531C34.093 16.5239 34.2218 16.213 34.2218 15.8889C34.2218 15.5647 34.093 15.2538 33.8638 15.0246C33.6346 14.7954 33.3237 14.6667 32.9996 14.6667H10.9996C10.6754 14.6667 10.3645 14.7954 10.1353 15.0246C9.90611 15.2538 9.77734 15.5647 9.77734 15.8889C9.77734 16.213 9.90611 16.5239 10.1353 16.7531C10.3645 16.9823 10.6754 17.1111 10.9996 17.1111Z"
                    fill="white"
                  />
                  <path
                    d="M10.9996 22H32.9996C33.3237 22 33.6346 21.8712 33.8638 21.642C34.093 21.4128 34.2218 21.1019 34.2218 20.7778C34.2218 20.4536 34.093 20.1427 33.8638 19.9135C33.6346 19.6843 33.3237 19.5555 32.9996 19.5555H10.9996C10.6754 19.5555 10.3645 19.6843 10.1353 19.9135C9.90611 20.1427 9.77734 20.4536 9.77734 20.7778C9.77734 21.1019 9.90611 21.4128 10.1353 21.642C10.3645 21.8712 10.6754 22 10.9996 22Z"
                    fill="white"
                  />
                  <path
                    d="M10.9996 26.8889H23.2218C23.5459 26.8889 23.8568 26.7601 24.086 26.5309C24.3152 26.3017 24.444 25.9908 24.444 25.6667C24.444 25.3425 24.3152 25.0316 24.086 24.8024C23.8568 24.5732 23.5459 24.4445 23.2218 24.4445H10.9996C10.6754 24.4445 10.3645 24.5732 10.1353 24.8024C9.90611 25.0316 9.77734 25.3425 9.77734 25.6667C9.77734 25.9908 9.90611 26.3017 10.1353 26.5309C10.3645 26.7601 10.6754 26.8889 10.9996 26.8889Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_2750_4084">
                    <rect width="44" height="44" fill="white" />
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
              >{ct("website-design-brief-form-section/hero:22", "Project Details")}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("website-design-brief-form-section/hero:23", "Step 6")}</div>
            </div>
          </div>
        </div>

        {/* Centered Form Card */}
        {step === 1 && (
          <div
            className="card website-brief-form-card"
            style={{
              width: "100%",
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24,
              padding: "40px 24px 44px",
              boxShadow: "0 25px 90px rgba(0,0,0,.7)",
              marginTop: 20,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <HeadingTag
                ck="website-design-brief-form-section/hero:24"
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
                }}>{ct("website-design-brief-form-section/hero:25", "Company Information")}</HeadingTag>
              <p style={{ margin: "6px 0 0", color: "#cfcfcf", fontSize: 14 }}>{ct("website-design-brief-form-section/hero:26", "Tell us about your business")}</p>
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
                  >{ct("website-design-brief-form-section/hero:27", "FIRST NAME")}</label>
                  <input
                    id="firstName"
                    name="firstName"
                    placeholder={ct("website-design-brief-form-section/hero:28", "Your First Name")}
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
                  >{ct("website-design-brief-form-section/hero:29", "LAST NAME")}</label>
                  <input
                    id="lastName"
                    name="lastName"
                    placeholder={ct("website-design-brief-form-section/hero:30", "Your Last Name")}
                    style={inputStyle}
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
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
                >{ct("website-design-brief-form-section/hero:31", "COMPANY EMAIL")}</label>
                <input
                  id="businessEmail"
                  name="businessEmail"
                  placeholder={ct("website-design-brief-form-section/hero:32", "your.email@example.com")}
                  style={inputStyle}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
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
                  >{ct("website-design-brief-form-section/hero:33", "PHONE NUMBER")}</label>
                  <input
                    id="phone"
                    name="phone"
                    placeholder={ct("website-design-brief-form-section/hero:34", "+1 (555) 000-0000")}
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
                  >{ct("website-design-brief-form-section/hero:35", "COMPANY NAME")}</label>
                  <input
                    id="company"
                    name="company"
                    placeholder={ct("website-design-brief-form-section/hero:36", "Your Amazing Company Name")}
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
                >{ct("website-design-brief-form-section/hero:37", "INDUSTRY/SECTOR")}</label>
                <input
                  id="industry"
                  name="industry"
                  placeholder={ct(
                    "website-design-brief-form-section/hero:38",
                    "Technology, Healthcare, Finance, etc."
                  )}
                  style={inputStyle}
                  type="text"
                />
              </div>

              {/* Current Website (if any) */}
              <div style={{ marginBottom: 22 }}>
                <label
                  htmlFor="website"
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("website-design-brief-form-section/hero:39", "CURRENT WEBSITE (IF ANY)")}</label>
                <input
                  id="website"
                  name="website"
                  placeholder={ct("website-design-brief-form-section/hero:40", "https://www.example.com/")}
                  style={inputStyle}
                  type="url"
                  autoComplete="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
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
                >{ct("website-design-brief-form-section/hero:41", "CONTINUE")}</button>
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
            className="card website-brief-form-card"
            style={{
              width: "100%",
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24,
              padding: "40px 24px 44px",
              boxShadow: "0 25px 90px rgba(0,0,0,.7)",
              marginTop: 20,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <HeadingTag
                ck="website-design-brief-form-section/hero:42"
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
                }}>{ct("website-design-brief-form-section/hero:43", "PROJECT OVERVIEW")}</HeadingTag>
              <p style={{ margin: "6px 0 0", color: "#cfcfcf", fontSize: 14 }}>{ct(
                "website-design-brief-form-section/hero:44",
                "Tell us about your website goals"
              )}</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* Project Goals */}
              <div style={{ marginBottom: 18 }}>
                <div
                  className="website-brief-label-container"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 12,
                    marginBottom: 8,
                  }}
                >
                  <label
                    htmlFor="projectGoals"
                    style={{
                      display: "block",
                      fontSize: 12,
                      opacity: 0.8,
                      color: "#fff",
                    }}
                  >{ct("website-design-brief-form-section/hero:45", "PROJECT GOALS")}</label>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>{ct(
                    "website-design-brief-form-section/hero:46",
                    "Be as specific as possible - what success looks like for this project"
                  )}</div>
                </div>
                <textarea
                  id="projectGoals"
                  name="projectGoals"
                  rows={4}
                  placeholder={ct(
                    "website-design-brief-form-section/hero:47",
                    "What do you want to achieve with this website? (e.g., generate leads, sell products, share information)"
                  )}
                  style={{
                    ...inputStyle,
                    height: "auto",
                    padding: "12px 16px",
                    lineHeight: 1.6,
                    resize: "vertical",
                  }}
                  value={projectGoals}
                  onChange={(e) => setProjectGoals(e.target.value)}
                />
              </div>

              {/* Target Audience */}
              <div style={{ marginBottom: 18 }}>
                <div
                  className="website-brief-label-container"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 12,
                    marginBottom: 8,
                  }}
                >
                  <label
                    htmlFor="targetAudience"
                    style={{
                      display: "block",
                      fontSize: 12,
                      opacity: 0.8,
                      color: "#fff",
                    }}
                  >{ct("website-design-brief-form-section/hero:48", "TARGET AUDIENCE")}</label>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>{ct(
                    "website-design-brief-form-section/hero:49",
                    "Who are you trying to reach with this website?"
                  )}</div>
                </div>
                <textarea
                  id="targetAudience"
                  name="targetAudience"
                  rows={3}
                  placeholder={ct(
                    "website-design-brief-form-section/hero:50",
                    "Describe your ideal customers (age, gender, interests, etc.)"
                  )}
                  style={{
                    ...inputStyle,
                    height: "auto",
                    padding: "12px 16px",
                    lineHeight: 1.6,
                    resize: "vertical",
                  }}
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                />
              </div>

              {/* Continue to Step 3 */}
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
                >{ct("website-design-brief-form-section/hero:51", "BACK")}</button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  style={{
                    height: 56,
                    padding: "0 24px",
                    minWidth: 140,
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
                >{ct("website-design-brief-form-section/hero:52", "CONTINUE")}</button>
              </div>
            </form>
          </div>
        )}

        {step === 3 && (
          <div
            className="card website-brief-form-card"
            style={{
              width: "100%",
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24,
              padding: "40px 24px 44px",
              boxShadow: "0 25px 90px rgba(0,0,0,.7)",
              marginTop: 20,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <HeadingTag
                ck="website-design-brief-form-section/hero:53"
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
                }}>{ct("website-design-brief-form-section/hero:54", "DESIGN PREFERENCES")}</HeadingTag>
              <p style={{ margin: "6px 0 0", color: "#cfcfcf", fontSize: 14 }}>{ct(
                "website-design-brief-form-section/hero:55",
                "Help us understand your visual style"
              )}</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* Preferred Colors with helper */}
              <div style={{ marginBottom: 16 }}>
                <div
                  className="website-brief-label-container"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: 16,
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <label
                    htmlFor="brandColors"
                    style={{
                      fontSize: 12,
                      opacity: 0.8,
                      color: "#fff",
                    }}
                  >{ct("website-design-brief-form-section/hero:56", "PREFERRED COLORS")}</label>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#fff",
                      opacity: 0.85,
                      textAlign: "right",
                    }}
                  >{ct(
                    "website-design-brief-form-section/hero:57",
                    "Use your brand colors or colors that reflect your brand personality"
                  )}</div>
                </div>
                <input
                  id="brandColors"
                  name="brandColors"
                  placeholder={ct("website-design-brief-form-section/hero:58", "Preferred Colors")}
                  style={{
                    ...inputStyle,
                    width: "100%",
                  }}
                  type="text"
                  value={brandColors}
                  onChange={(e) => setBrandColors(e.target.value)}
                />
              </div>

              {/* Preferred Font Styles */}
              <div style={{ marginBottom: 16 }}>
                <label
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 10,
                    color: "#fff",
                  }}
                >{ct("website-design-brief-form-section/hero:59", "PREFERRED FONT STYLES")}</label>
                <div
                  className="website-brief-typo-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, minmax(0,1fr))",
                    gap: 12,
                  }}
                >
                  {TYPO_OPTIONS.map((opt) => {
                    const selected = selectedTypographies.has(opt.key);
                    return (
                      <button
                        type="button"
                        key={opt.key}
                        onClick={() => toggleTypography(opt.key)}
                        style={{
                          position: "relative",
                          textAlign: "left",
                          padding: 16,
                          borderRadius: 16,
                          border: "1px solid rgba(255,255,255,0.08)",
                          background: selected ? blue : "#121212",
                          color: "#fff",
                          height: 110,
                          cursor: "pointer",
                        }}
                        aria-pressed={selected}
                      >
                        <div
                          style={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            width: 20,
                            height: 20,
                            borderRadius: 6,
                            border: "1px solid rgba(255,255,255,0.6)",
                            background: selected ? "#fff" : "transparent",
                          }}
                        />
                        <div
                          style={{
                            fontSize: 32,
                            fontWeight: 900,
                            marginBottom: 6,
                          }}
                        >{ct("website-design-brief-form-section/hero:60", "Aa")}</div>
                        <div style={{ fontSize: 14, fontWeight: 800 }}>
                          {opt.title}
                        </div>
                        <div style={{ opacity: 0.85, fontSize: 12 }}>
                          {opt.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Logo Style */}
              <div style={{ marginBottom: 16 }}>
                <label
                  style={{
                    display: "block",
                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 10,
                    color: "#fff",
                  }}
                >{ct("website-design-brief-form-section/hero:61", "LOGO STYLE")}</label>
                <div
                  className="website-brief-logo-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0,1fr))",
                    gap: 14,
                  }}
                >
                  {LOGO_OPTIONS.map((opt) => {
                    const selected = logoStyle === opt.key;
                    return (
                      <button
                        type="button"
                        key={opt.key}
                        onClick={() => setLogoStyle(opt.key)}
                        style={{
                          display: "grid",
                          placeItems: "center",
                          textAlign: "center",
                          height: 120,
                          borderRadius: 16,
                          border: selected
                            ? "1px solid rgba(255,255,255,0.18)"
                            : "1px solid rgba(255,255,255,0.08)",
                          background: selected ? blue : "#111",
                          color: "#fff",
                          padding: 12,
                          cursor: "pointer",
                        }}
                        aria-pressed={selected}
                      >
                        <div
                          style={{
                            fontSize: 22,
                            fontWeight: 900,
                            letterSpacing: ".5px",
                          }}
                        >
                          {opt.title}
                        </div>
                        <div style={{ fontSize: 12, opacity: 0.9 }}>
                          {opt.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Design Inspiration */}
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
                >{ct("website-design-brief-form-section/hero:62", "DESIGN INSPIRATION")}</label>
                <textarea
                  id="inspiration"
                  name="inspiration"
                  placeholder={ct(
                    "website-design-brief-form-section/hero:63",
                    "Describe your design inspiration, mood, or any specific styles you're drawn to"
                  )}
                  rows={3}
                  style={{
                    ...inputStyle,
                    height: "auto",
                    padding: "12px 16px",
                    lineHeight: 1.5,
                    resize: "vertical",
                  }}
                  value={inspiration}
                  onChange={(e) => setInspiration(e.target.value)}
                />
              </div>

              {/* Reference Websites */}
              <div style={{ marginBottom: 22 }}>
                <label
                  htmlFor="referenceText"
                  style={{
                    display: "block",

                    fontSize: 12,
                    opacity: 0.8,
                    marginBottom: 8,
                    color: "#fff",
                  }}
                >{ct("website-design-brief-form-section/hero:64", "REFERENCE WEBSITES")}</label>
                <textarea
                  id="referenceText"
                  name="referenceText"
                  placeholder={ct(
                    "website-design-brief-form-section/hero:65",
                    "Add websites you like with notes about what you like about them"
                  )}
                  rows={3}
                  style={{
                    ...inputStyle,
                    height: "auto",
                    padding: "12px 16px",
                    lineHeight: 1.5,
                    resize: "vertical",
                  }}
                  value={referenceText}
                  onChange={(e) => setReferenceText(e.target.value)}
                />
              </div>

              {/* Continue */}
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
                  onClick={() => setStep(2)}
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
                >{ct("website-design-brief-form-section/hero:66", "BACK")}</button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  style={{
                    height: 56,
                    padding: "0 24px",
                    minWidth: 140,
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
                >{ct("website-design-brief-form-section/hero:67", "CONTINUE")}</button>
              </div>
            </form>
          </div>
        )}

        {step === 4 && (
          <div
            className="card website-brief-form-card"
            style={{
              width: "100%",
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24,
              padding: "40px 24px 44px",
              boxShadow: "0 25px 90px rgba(0,0,0,.7)",
              marginTop: 20,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <HeadingTag
                ck="website-design-brief-form-section/hero:68"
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
                }}>{ct("website-design-brief-form-section/hero:69", "WEBSITE STRUCTURE")}</HeadingTag>
              <p style={{ margin: "6px 0 0", color: "#cfcfcf", fontSize: 14 }}>{ct(
                "website-design-brief-form-section/hero:70",
                "Tell us about your content needs"
              )}</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              <div
                className="website-brief-label-container"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct("website-design-brief-form-section/hero:71", "REQUIRED PAGES *")}</label>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                  "website-design-brief-form-section/hero:72",
                  "Check all pages you'll need (we can add more later)"
                )}</div>
              </div>

              <div
                className="website-brief-pages-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  marginBottom: 18,
                }}
              >
                {REQUIRED_PAGES.map((p) => {
                  const checked = selectedPages.has(p.key);
                  return (
                    <label
                      key={p.key}
                      className="website-brief-pages-item"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "10px 12px",
                        background: "#fff",
                        borderRadius: 12,
                        color: "#0d0d0d",
                        cursor: "pointer",
                        userSelect: "none",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePage(p.key)}
                        style={{ accentColor: "#2D7CFF" }}
                      />
                      <span
                        className="website-brief-pages-label"
                        style={{ fontWeight: 800 }}
                      >
                        {p.label}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div
                className="website-brief-label-container"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct(
                  "website-design-brief-form-section/hero:73",
                  "SPECIAL FEATURES/FUNCTIONALITY"
                )}</label>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                  "website-design-brief-form-section/hero:74",
                  "Any functionality beyond standard pages?"
                )}</div>
              </div>

              <textarea
                id="specialFeatures"
                rows={4}
                placeholder={ct(
                  "website-design-brief-form-section/hero:75",
                  "E.g., E-Commerce, Membership System, Booking System, Multilingual Support"
                )}
                value={specialFeatures}
                onChange={(e) => setSpecialFeatures(e.target.value)}
                style={{
                  ...inputStyle,
                  height: "auto",
                  padding: "12px 16px",
                  lineHeight: 1.5,
                  resize: "vertical",
                  marginBottom: 20,
                }}
              />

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
                  onClick={() => setStep(3)}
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
                >{ct("website-design-brief-form-section/hero:76", "BACK")}</button>
                <button
                  type="button"
                  onClick={() => setStep(5)}
                  style={{
                    height: 56,
                    padding: "0 24px",
                    minWidth: 140,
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
                >{ct("website-design-brief-form-section/hero:77", "CONTINUE")}</button>
              </div>
            </form>
          </div>
        )}

        {step === 5 && (
          <div
            className="card website-brief-form-card"
            style={{
              width: "100%",
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24,
              padding: "40px 24px 44px",
              boxShadow: "0 25px 90px rgba(0,0,0,.7)",
              marginTop: 20,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <HeadingTag
                ck="website-design-brief-form-section/hero:78"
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
                }}>{ct("website-design-brief-form-section/hero:79", "TECHNICAL REQUIREMENTS")}</HeadingTag>
              <p style={{ margin: "6px 0 0", color: "#cfcfcf", fontSize: 14 }}>{ct(
                "website-design-brief-form-section/hero:80",
                "Tell us about your technical needs"
              )}</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* CMS */}
              <div
                className="website-brief-label-container"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct("website-design-brief-form-section/hero:81", "CONTENT MANAGEMENT SYSTEM")}</label>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                  "website-design-brief-form-section/hero:82",
                  "Do you need to update content yourself regularly?"
                )}</div>
              </div>
              <div style={{ position: "relative", marginBottom: 16 }}>
                <select
                  value={cms}
                  onChange={(e) => setCms(e.target.value)}
                  style={{
                    ...inputStyle,
                    appearance: "none",
                    paddingRight: 42,
                  }}
                >
                  {CMS_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  style={{
                    position: "absolute",
                    right: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                  }}
                >
                  <path
                    d="M7.4808 15L0.202693 2.30026C0.070211 2.06766 0.0003132 1.80388 1.05019e-06 1.5353C-0.000311099 1.26672 0.0689674 1.00277 0.200909 0.769856C0.33285 0.536945 0.522824 0.343248 0.751819 0.208142C0.980814 0.0730366 1.2408 0.0012607 1.50575 5.20718e-06C1.76974 -0.000695018 2.02924 0.0692376 2.25803 0.202735C2.48683 0.336232 2.67683 0.528561 2.80883 0.76031C3.28877 1.59317 3.97557 2.28408 4.80083 2.76423C5.6261 3.24439 6.56103 3.49704 7.51257 3.49704C8.46411 3.49704 9.39905 3.24439 10.2243 2.76423C11.0496 2.28408 11.7364 1.59317 12.2163 0.76031C12.3503 0.528931 12.5416 0.337058 12.7713 0.203698C13.001 0.0703384 13.2611 0.000125083 13.5257 5.20718e-06C13.788 0.00678655 14.044 0.0825782 14.2686 0.21994C14.4932 0.357302 14.6788 0.551508 14.807 0.783503C14.9352 1.0155 15.0017 1.2773 15 1.54322C14.9982 1.80913 14.9283 2.07001 14.797 2.30026L7.4808 15Z"
                    fill="black"
                  />
                </svg>
              </div>

              {/* Hosting */}
              <div
                className="website-brief-label-container"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct("website-design-brief-form-section/hero:83", "HOSTING PREFERENCE")}</label>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                  "website-design-brief-form-section/hero:84",
                  "We can recommend reliable hosting solutions"
                )}</div>
              </div>
              <div style={{ position: "relative", marginBottom: 16 }}>
                <select
                  value={hosting}
                  onChange={(e) => setHosting(e.target.value)}
                  style={{
                    ...inputStyle,
                    appearance: "none",
                    paddingRight: 42,
                  }}
                >
                  {HOSTING_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  style={{
                    position: "absolute",
                    right: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                  }}
                >
                  <path
                    d="M7.4808 15L0.202693 2.30026C0.070211 2.06766 0.0003132 1.80388 1.05019e-06 1.5353C-0.000311099 1.26672 0.0689674 1.00277 0.200909 0.769856C0.33285 0.536945 0.522824 0.343248 0.751819 0.208142C0.980814 0.0730366 1.2408 0.0012607 1.50575 5.20718e-06C1.76974 -0.000695018 2.02924 0.0692376 2.25803 0.202735C2.48683 0.336232 2.67683 0.528561 2.80883 0.76031C3.28877 1.59317 3.97557 2.28408 4.80083 2.76423C5.6261 3.24439 6.56103 3.49704 7.51257 3.49704C8.46411 3.49704 9.39905 3.24439 10.2243 2.76423C11.0496 2.28408 11.7364 1.59317 12.2163 0.76031C12.3503 0.528931 12.5416 0.337058 12.7713 0.203698C13.001 0.0703384 13.2611 0.000125083 13.5257 5.20718e-06C13.788 0.00678655 14.044 0.0825782 14.2686 0.21994C14.4932 0.357302 14.6788 0.551508 14.807 0.783503C14.9352 1.0155 15.0017 1.2773 15 1.54322C14.9982 1.80913 14.9283 2.07001 14.797 2.30026L7.4808 15Z"
                    fill="black"
                  />
                </svg>
              </div>

              {/* Maintenance */}
              <div
                className="website-brief-label-container"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct("website-design-brief-form-section/hero:85", "MAINTENANCE PLAN")}</label>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                  "website-design-brief-form-section/hero:86",
                  "How would you like to handle updates and maintenance?"
                )}</div>
              </div>
              <div style={{ position: "relative", marginBottom: 22 }}>
                <select
                  value={maintenance}
                  onChange={(e) => setMaintenance(e.target.value)}
                  style={{
                    ...inputStyle,
                    appearance: "none",
                    paddingRight: 42,
                  }}
                >
                  {MAINTENANCE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  style={{
                    position: "absolute",
                    right: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                  }}
                >
                  <path
                    d="M7.4808 15L0.202693 2.30026C0.070211 2.06766 0.0003132 1.80388 1.05019e-06 1.5353C-0.000311099 1.26672 0.0689674 1.00277 0.200909 0.769856C0.33285 0.536945 0.522824 0.343248 0.751819 0.208142C0.980814 0.0730366 1.2408 0.0012607 1.50575 5.20718e-06C1.76974 -0.000695018 2.02924 0.0692376 2.25803 0.202735C2.48683 0.336232 2.67683 0.528561 2.80883 0.76031C3.28877 1.59317 3.97557 2.28408 4.80083 2.76423C5.6261 3.24439 6.56103 3.49704 7.51257 3.49704C8.46411 3.49704 9.39905 3.24439 10.2243 2.76423C11.0496 2.28408 11.7364 1.59317 12.2163 0.76031C12.3503 0.528931 12.5416 0.337058 12.7713 0.203698C13.001 0.0703384 13.2611 0.000125083 13.5257 5.20718e-06C13.788 0.00678655 14.044 0.0825782 14.2686 0.21994C14.4932 0.357302 14.6788 0.551508 14.807 0.783503C14.9352 1.0155 15.0017 1.2773 15 1.54322C14.9982 1.80913 14.9283 2.07001 14.797 2.30026L7.4808 15Z"
                    fill="black"
                  />
                </svg>
              </div>

              {/* Step 5 CONTINUE Button */}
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
                  onClick={() => setStep(4)}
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
                >{ct("website-design-brief-form-section/hero:87", "BACK")}</button>
                <button
                  type="button"
                  onClick={() => setStep(6)}
                  style={{
                    height: 56,
                    padding: "0 24px",
                    minWidth: 140,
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
                >{ct("website-design-brief-form-section/hero:88", "CONTINUE")}</button>
              </div>
            </form>
          </div>
        )}

        {step === 6 && (
          <div
            className="card website-brief-form-card"
            style={{
              width: "100%",
              background:
                "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(18,18,18,0.95) 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24,
              padding: "40px 24px 44px",
              boxShadow: "0 25px 90px rgba(0,0,0,.7)",
              marginTop: 20,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <HeadingTag
                ck="website-design-brief-form-section/hero:89"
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
                }}>{ct("website-design-brief-form-section/hero:90", "PROJECT DETAILS")}</HeadingTag>
              <p
                style={{
                  margin: "6px 0 0",
                  color: "#cfcfcf",
                  fontSize: 14,
                }}
              >{ct(
                "website-design-brief-form-section/hero:91",
                "Final information about your project"
              )}</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* Budget Range */}
              <div
                className="website-brief-label-container"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct("website-design-brief-form-section/hero:92", "BUDGET RANGE")}</label>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                  "website-design-brief-form-section/hero:93",
                  "This helps us propose the right solution for you"
                )}</div>
              </div>
              <div style={{ position: "relative", marginBottom: 16 }}>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  style={{
                    ...inputStyle,
                    appearance: "none",
                    paddingRight: 42,
                  }}
                >
                  {BUDGET_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  style={{
                    position: "absolute",
                    right: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                  }}
                >
                  <path
                    d="M7.4808 15L0.202693 2.30026C0.070211 2.06766 0.0003132 1.80388 1.05019e-06 1.5353C-0.000311099 1.26672 0.0689674 1.00277 0.200909 0.769856C0.33285 0.536945 0.522824 0.343248 0.751819 0.208142C0.980814 0.0730366 1.2408 0.0012607 1.50575 5.20718e-06C1.76974 -0.000695018 2.02924 0.0692376 2.25803 0.202735C2.48683 0.336232 2.67683 0.528561 2.80883 0.76031C3.28877 1.59317 3.97557 2.28408 4.80083 2.76423C5.6261 3.24439 6.56103 3.49704 7.51257 3.49704C8.46411 3.49704 9.39905 3.24439 10.2243 2.76423C11.0496 2.28408 11.7364 1.59317 12.2163 0.76031C12.3503 0.528931 12.5416 0.337058 12.7713 0.203698C13.001 0.0703384 13.2611 0.000125083 13.5257 5.20718e-06C13.788 0.00678655 14.044 0.0825782 14.2686 0.21994C14.4932 0.357302 14.6788 0.551508 14.807 0.783503C14.9352 1.0155 15.0017 1.2773 15 1.54322C14.9982 1.80913 14.9283 2.07001 14.797 2.30026L7.4808 15Z"
                    fill="black"
                  />
                </svg>
              </div>

              {/* Project Timeline */}
              <div
                className="website-brief-label-container"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct("website-design-brief-form-section/hero:94", "PROJECT TIMELINE")}</label>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                  "website-design-brief-form-section/hero:95",
                  "When do you need the website completed?"
                )}</div>
              </div>
              <input
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                placeholder={ct(
                  "website-design-brief-form-section/hero:96",
                  "e.g., 3 months, ASAP, specific launch date"
                )}
                style={{ ...inputStyle, marginBottom: 16 }}
              />

              {/* Additional Requirements */}
              <div
                className="website-brief-label-container"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct("website-design-brief-form-section/hero:97", "ADDITIONAL REQUIREMENTS")}</label>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                  "website-design-brief-form-section/hero:98",
                  "SEO needs, accessibility requirements, etc."
                )}</div>
              </div>
              <textarea
                value={additionalRequirements}
                onChange={(e) => setAdditionalRequirements(e.target.value)}
                placeholder={ct(
                  "website-design-brief-form-section/hero:99",
                  "Anything else we should know?"
                )}
                style={{
                  ...inputStyle,
                  height: 120,
                  padding: "12px 16px",
                  marginBottom: 16,
                  resize: "vertical",
                }}
              />

              {/* Upload Reference Files */}
              <div
                className="website-brief-label-container"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, opacity: 0.8, color: "#fff" }}>{ct("website-design-brief-form-section/hero:100", "UPLOAD REFERENCE FILES")}</label>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{ct(
                  "website-design-brief-form-section/hero:101",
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
                  marginBottom: 18,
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
                    <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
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
                        document.getElementById("project-files-input")?.click()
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
                    >{ct("website-design-brief-form-section/hero:102", "UPLOAD FILE")}</button>
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>{ct("website-design-brief-form-section/hero:103", "or drag and drop")}</div>
                  <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>{ct(
                    "website-design-brief-form-section/hero:104",
                    "PNG, JPG, PDF UP TO 10MB EACH"
                  )}</div>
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
              {projectFiles.length > 0 && (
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
                    ✓ {projectFiles.length}{ct("website-design-brief-form-section/hero:105", " File")}{projectFiles.length !== 1 ? ct("website-design-brief-form-section/hero:106", "s") : ""}{ct("website-design-brief-form-section/hero:107", " Selected")}</div>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>
                    {projectFiles.map((file, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "6px 0",
                          borderBottom:
                            idx < projectFiles.length - 1
                              ? "1px solid rgba(255,255,255,0.1)"
                              : "none",
                        }}
                      >
                        <span>{file.name}</span>
                        <span style={{ opacity: 0.6 }}>
                          {(file.size / 1024).toFixed(1)}{ct("website-design-brief-form-section/hero:108", " KB")}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setProjectFiles([])}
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
                  >{ct("website-design-brief-form-section/hero:109", "Clear All")}</button>
                </div>
              )}

              {/* Actions */}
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
                  onClick={() => setStep(5)}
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
                >{ct("website-design-brief-form-section/hero:110", "BACK")}</button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  style={{
                    height: 56,
                    padding: "0 24px",
                    minWidth: 140,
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
                  {loading ? ct("website-design-brief-form-section/hero:111", "SUBMITTING...") : ct("website-design-brief-form-section/hero:112", "SUBMIT BRIEF")}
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
                ck="website-design-brief-form-section/hero:113"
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
                <span style={{ color: "#fff", display: "block" }}>{ct("website-design-brief-form-section/hero:114", "Let’s Talk")}</span>
                <span style={{ color: blue, display: "block" }}>{ct("website-design-brief-form-section/hero:115", "About Your")}</span>
                <span style={{ color: blue, display: "block" }}>{ct("website-design-brief-form-section/hero:116", "Brand")}</span>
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
                "website-design-brief-form-section/hero:117",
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
                    >{ct("website-design-brief-form-section/hero:118", "FIRST NAME")}</label>
                    <input
                      id="firstName"
                      name="firstName"
                      placeholder={ct("website-design-brief-form-section/hero:119", "Your First Name")}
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
                    >{ct("website-design-brief-form-section/hero:120", "LAST NAME")}</label>
                    <input
                      id="lastName"
                      name="lastName"
                      placeholder={ct("website-design-brief-form-section/hero:121", "Your Last Name")}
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
                  >{ct("website-design-brief-form-section/hero:122", "EMAIL")}</label>
                  <input
                    id="email"
                    name="email"
                    placeholder={ct("website-design-brief-form-section/hero:123", "your.email@example.com")}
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
                  >{ct("website-design-brief-form-section/hero:124", "PHONE")}</label>
                  <input
                    id="phone"
                    name="phone"
                    placeholder={ct("website-design-brief-form-section/hero:125", "+1 (555) 000-0000")}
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
                  >{ct("website-design-brief-form-section/hero:126", "YOUR MESSAGE")}</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder={ct(
                      "website-design-brief-form-section/hero:127",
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
                    aria-label={ct("website-design-brief-form-section/hero:128", "Send Message")}
                  >{ct("website-design-brief-form-section/hero:129", "Send Message")}</button>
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
        packageName={ct("website-design-brief-form-section/hero:130", "Strategy Call")}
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
