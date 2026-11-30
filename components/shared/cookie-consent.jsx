"use client";
import { useState, useEffect } from "react";
import { Cookie, Check, X, Shield, Settings } from "lucide-react";

import { HeadingTag, useCt } from "@/components/content/content-provider";

let globalOpenConsent = null;

export function openCookieConsent() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("skyhigh_cookie_consent");
  }
  if (globalOpenConsent) {
    globalOpenConsent();
  }
}

export function CookieConsent() {
  const ct = useCt();
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [cookieSettings, setCookieSettings] = useState({
    essential: true,
    analytics: true,
    marketing: true,
  });

  useEffect(() => {
    setMounted(true);

    globalOpenConsent = () => {
      setIsVisible(true);
      setShowPreferences(true);
    };

    const consent = localStorage.getItem("skyhigh_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 400);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem("skyhigh_cookie_consent", "all");
    localStorage.setItem(
      "skyhigh_cookie_settings",
      JSON.stringify({ essential: true, analytics: true, marketing: true }),
    );
    setIsVisible(false);
    setShowPreferences(false);
  };

  const handleAcceptNecessary = () => {
    localStorage.setItem("skyhigh_cookie_consent", "necessary");
    localStorage.setItem(
      "skyhigh_cookie_settings",
      JSON.stringify({ essential: true, analytics: false, marketing: false }),
    );
    setIsVisible(false);
    setShowPreferences(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem("skyhigh_cookie_consent", "custom");
    localStorage.setItem(
      "skyhigh_cookie_settings",
      JSON.stringify(cookieSettings),
    );
    setIsVisible(false);
    setShowPreferences(false);
  };

  if (!mounted || !isVisible) return null;

  return (
    <>
      <style>{`
        @keyframes cookieCardSlideUp {
          0% {
            opacity: 0;
            transform: translateY(32px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes cookieModalScale {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes cookieGlowPulse {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.65; transform: scale(1.1); }
        }

        .cookie-floating-card {
          animation: cookieCardSlideUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          background: rgba(10, 12, 24, 0.93) !important;
          backdrop-filter: blur(28px) !important;
          -webkit-backdrop-filter: blur(28px) !important;
          border: 1px solid rgba(58, 130, 247, 0.22) !important;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.85), 0 0 35px rgba(58, 130, 247, 0.12) !important;
          padding: 20px;
        }

        /* Buttons */
        .cookie-btn-accept {
          background: linear-gradient(135deg, #3444DA 0%, #3A82F7 100%) !important;
          color: #FFFFFF !important;
          font-family: Inter, sans-serif !important;
          font-size: 13px !important;
          font-weight: 600 !important;
          height: 38px !important;
          padding: 0 20px !important;
          border-radius: 50px !important;
          border: none !important;
          cursor: pointer !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px !important;
          white-space: nowrap !important;
          box-shadow: 0 4px 16px rgba(52, 68, 218, 0.35) !important;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
        .cookie-btn-accept:hover {
          transform: translateY(-1.5px) scale(1.02) !important;
          box-shadow: 0 8px 24px rgba(58, 130, 247, 0.45) !important;
        }
        .cookie-btn-accept:active {
          transform: translateY(0) scale(1) !important;
        }

        .cookie-btn-necessary {
          background: rgba(255, 255, 255, 0.07) !important;
          color: rgba(255, 255, 255, 0.85) !important;
          font-family: Inter, sans-serif !important;
          font-size: 13px !important;
          font-weight: 500 !important;
          height: 38px !important;
          padding: 0 18px !important;
          border-radius: 50px !important;
          border: 1px solid rgba(255, 255, 255, 0.14) !important;
          cursor: pointer !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          white-space: nowrap !important;
          transition: all 0.3s ease !important;
        }
        .cookie-btn-necessary:hover {
          background: rgba(255, 255, 255, 0.14) !important;
          border-color: rgba(255, 255, 255, 0.28) !important;
          color: #FFFFFF !important;
          transform: translateY(-1px) !important;
        }

        .cookie-btn-prefs {
          background: transparent !important;
          color: rgba(255, 255, 255, 0.55) !important;
          font-family: Inter, sans-serif !important;
          font-size: 13px !important;
          font-weight: 500 !important;
          height: 38px !important;
          padding: 0 12px !important;
          border-radius: 50px !important;
          border: 1px solid transparent !important;
          cursor: pointer !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 5px !important;
          white-space: nowrap !important;
          transition: all 0.3s ease !important;
        }
        .cookie-btn-prefs:hover {
          color: #3A82F7 !important;
          background: rgba(58, 130, 247, 0.08) !important;
          border-color: rgba(58, 130, 247, 0.2) !important;
        }

        .cookie-close-btn {
          width: 32px !important;
          height: 32px !important;
          border-radius: 50% !important;
          background: rgba(255, 255, 255, 0.06) !important;
          border: 1px solid rgba(255, 255, 255, 0.12) !important;
          color: rgba(255, 255, 255, 0.5) !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer !important;
          transition: all 0.2s ease !important;
          flex-shrink: 0 !important;
        }
        .cookie-close-btn:hover {
          background: rgba(255, 255, 255, 0.14) !important;
          color: #FFFFFF !important;
          border-color: rgba(255, 255, 255, 0.25) !important;
        }

        /* Custom Switch Toggle */
        .cookie-switch {
          position: relative;
          display: inline-block;
          width: 44px;
          height: 24px;
        }
        .cookie-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }
        .cookie-slider {
          position: absolute;
          cursor: pointer;
          inset: 0;
          background-color: rgba(255, 255, 255, 0.15);
          transition: .3s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 24px;
        }
        .cookie-slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: .3s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 50%;
        }
        input:checked + .cookie-slider {
          background-color: #3A82F7;
        }
        input:checked + .cookie-slider:before {
          transform: translateX(20px);
        }
        input:disabled + .cookie-slider {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>

      {/* Floating Glassmorphic Cookie Consent Card (Bottom-Left) */}
      <div
        style={{
          position: "fixed",
          bottom: "clamp(20px, 3vw, 30px)",
          left: "clamp(20px, 3vw, 30px)",
          maxWidth: "440px",
          width: "calc(100vw - 40px)",
          zIndex: 9999999,
          pointerEvents: "auto",
        }}
      >
        <div className="cookie-floating-card rounded-2xl p-[5] text-white relative overflow-hidden">
          {/* Subtle Glow Orb */}
          <div
            className="absolute -top-12 -left-12 w-36 h-36 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(58, 130, 247, 0.22) 0%, transparent 70%)",
              filter: "blur(25px)",
              animation: "cookieGlowPulse 4s ease-in-out infinite",
            }}
          />

          <div className="relative z-10 flex flex-col gap-[3] sm:gap-[3.5]">
            {/* Header row: Cookie Icon + Title + Close Cross Button */}
            <div className="flex items-center justify-between gap-[3]">
              <div className="flex flex-col">
                <div className="flex items-center gap-[3]">
                  <Cookie className="w-4 h-4 text-[#3A82F7] flex-shrink-0" />
                  <HeadingTag
                    ck="shared/cookie-consent:1"
                    tag="h3"
                    className="text-xs font-semibold tracking-wider text-white uppercase"
                    style={{ fontFamily: "Inter, sans-serif" }}>{ct("shared/cookie-consent:2", "Privacy & Cookies")}</HeadingTag>
                </div>

                <span className="text-[11px] text-white/50 font-normal pl-6 mt-0.5">{ct("shared/cookie-consent:3", "Webnex Designs Experience")}</span>
              </div>

              {/* Close Button X */}
              <button
                onClick={handleAcceptNecessary}
                className="cookie-close-btn"
                aria-label={ct("shared/cookie-consent:4", "Close cookie banner")}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Description */}
            <p className="text-xs text-white/75 leading-relaxed font-normal">{ct(
              "shared/cookie-consent:5",
              "We use cookies to personalize content, analyze traffic, and enhance your digital experience. By clicking \"Accept All\", you consent to our policy."
            )}</p>

            {/* Action Buttons Row */}
            <div className="flex items-center gap-[5] pt-[1] flex-wrap">
              <button
                onClick={handleAcceptAll}
                className="cookie-btn-accept text-xs"
              >
                <Check className="w-4 h-4" />{ct("shared/cookie-consent:6", "Accept All")}</button>

              <button
                onClick={handleAcceptNecessary}
                className="cookie-btn-necessary text-xs"
              >{ct("shared/cookie-consent:7", "Necessary Only")}</button>
              <button
                onClick={() => setShowPreferences(true)}
                className="cookie-btn-prefs ml-auto"
                aria-label={ct("shared/cookie-consent:8", "Cookie Preferences")}
                title={ct("shared/cookie-consent:9", "Preferences")}
              >
                <Settings className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{ct("shared/cookie-consent:10", "Preferences")}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preferences Modal Overlay */}
      {showPreferences && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999999,
            background: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            className="cookie-floating-card max-w-md w-full rounded-2xl p-[6] text-white relative overflow-hidden"
            style={{
              animation:
                "cookieModalScale 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
              background: "rgba(10, 12, 24, 0.96)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.9)",
            }}
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <div className="flex items-center gap-[2.5]">
                <Shield className="w-4 h-4 text-[#3A82F7]" />
                <HeadingTag
                  ck="shared/cookie-consent:11"
                  tag="h3"
                  className="text-sm font-semibold uppercase tracking-wider text-white"
                  style={{ fontFamily: "Inter, sans-serif" }}>{ct("shared/cookie-consent:12", "Privacy Preferences")}</HeadingTag>
              </div>
              <button
                onClick={() => setShowPreferences(false)}
                className="cookie-close-btn"
                aria-label={ct("shared/cookie-consent:13", "Close modal")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-[4] mb-[6] ">
              {/* Essential */}
              <div className="p-[10] rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between gap-[4]">
                <div>
                  <div className="flex items-center gap-[2] mb-[0.5]">
                    <span className="font-medium text-xs text-white">{ct("shared/cookie-consent:14", "Essential")}</span>
                    <span className="text-[9px] uppercase px-[1.5] py-[0.5] rounded bg-blue-500/20 text-blue-400 font-semibold">{ct("shared/cookie-consent:15", "Always Active")}</span>
                  </div>
                  <p className="text-[11px] text-white/50 leading-normal">{ct(
                    "shared/cookie-consent:16",
                    "Required for core site functionality and security."
                  )}</p>
                </div>
                <label className="cookie-switch">
                  <input type="checkbox" checked={true} disabled />
                  <span className="cookie-slider"></span>
                </label>
              </div>

              {/* Analytics */}
              <div className="p-[10]  rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between gap-4">
                <div>
                  <span className="font-medium text-xs text-white block mb-0.5">{ct("shared/cookie-consent:17", "Analytics & Performance")}</span>
                  <p className="text-[11px] text-white/50 leading-normal">{ct("shared/cookie-consent:18", "Helps us improve performance and content.")}</p>
                </div>
                <label className="cookie-switch">
                  <input
                    type="checkbox"
                    checked={cookieSettings.analytics}
                    onChange={(e) =>
                      setCookieSettings({
                        ...cookieSettings,
                        analytics: e.target.checked,
                      })
                    }
                  />
                  <span className="cookie-slider"></span>
                </label>
              </div>

              {/* Marketing */}
              <div className="p-[10]  rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-start justify-between gap-4">
                <div>
                  <span className="font-medium text-xs text-white block mb-0.5">{ct("shared/cookie-consent:19", "Marketing")}</span>
                  <p className="text-[11px] text-white/50 leading-normal">{ct(
                    "shared/cookie-consent:20",
                    "Allows us to tailor relevant offerings to you."
                  )}</p>
                </div>
                <label className="cookie-switch">
                  <input
                    type="checkbox"
                    checked={cookieSettings.marketing}
                    onChange={(e) =>
                      setCookieSettings({
                        ...cookieSettings,
                        marketing: e.target.checked,
                      })
                    }
                  />
                  <span className="cookie-slider"></span>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-[2.5] pt-[10] ">
              <button
                onClick={handleAcceptNecessary}
                className="cookie-btn-necessary"
              >{ct("shared/cookie-consent:21", "Reject Optional")}</button>
              <button
                onClick={handleSavePreferences}
                className="cookie-btn-accept"
              >
                <Check className="w-4 h-4" />{ct("shared/cookie-consent:22", "Save Settings")}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
