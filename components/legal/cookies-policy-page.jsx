"use client";

import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { openCookieConsent } from "@/components/shared/cookie-consent";

export default function CookiesPolicyPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(1000px 600px at 50% -10%, #16162f 0%, #0b0b1a 35%, #000 75%)",
          color: "#fff",
          paddingTop: "160px",
          paddingBottom: "80px",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.4px",
              marginBottom: "40px",
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            Cookies Policy
          </h1>

          <div
            style={{
              fontSize: "16px",
              lineHeight: 1.8,
              color: "rgba(255, 255, 255, 0.85)",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            <p style={{ marginBottom: "24px", color: "rgba(255,255,255,0.6)" }}>
              Last Updated: January 2025
            </p>

            <p style={{ marginBottom: "24px" }}>
              Webnex Designs LLC (&quot;we,&quot; &quot;us,&quot; or
              &quot;our&quot;) uses cookies and similar tracking technologies on
              our website (webnexdesigns.com). This Cookies Policy explains what
              cookies are, how we use them, the types of cookies deployed when
              you visit our site, and how you can manage your cookie choices and
              preferences.
            </p>

            <p style={{ marginBottom: "32px" }}>
              This policy works together with our{" "}
              <a
                href="/privacy-policy/"
                style={{ color: "#3A82F7", textDecoration: "underline" }}
              >
                Privacy Policy
              </a>
              , which describes how we collect, store, and process personal data
              across our services.
            </p>

            {/* 1. What Are Cookies? */}
            <section style={{ marginBottom: "40px" }}>
              <h2
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#3A82F7",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                }}
              >
                1. What Are Cookies?
              </h2>
              <p style={{ marginBottom: "16px" }}>
                Cookies are small text files placed on your computer, mobile
                device, or tablet when you visit a website. They are widely used
                by website owners to make sites work more efficiently, enhance
                user navigation, provide secure browsing, and report analytical
                information.
              </p>
              <p style={{ marginBottom: "16px" }}>
                Cookies set by Webnex Designs LLC are called &quot;first-party
                cookies.&quot; Cookies set by parties other than us are called
                &quot;third-party cookies.&quot; Third-party cookies enable
                external features or functionality (such as analytics,
                interactive maps, and advertising) on or through our site.
              </p>
            </section>

            {/* 2. Categories of Cookies We Use */}
            <section style={{ marginBottom: "40px" }}>
              <h2
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#3A82F7",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                }}
              >
                2. Categories of Cookies We Use
              </h2>

              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  marginTop: "24px",
                  marginBottom: "12px",
                  color: "#fff",
                }}
              >
                A. Essential / Strictly Necessary Cookies
              </h3>
              <p style={{ marginBottom: "12px" }}>
                These cookies are necessary for the website to function properly
                and cannot be switched off in our systems. They are usually set
                in response to actions made by you, such as requesting services,
                setting privacy preferences, logging in, or filling in form
                submissions.
              </p>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "8px" }}>
                  <strong>Security & Authentication:</strong> Maintain session
                  state, prevent forgery attacks, and protect against security
                  risks.
                </li>
                <li style={{ marginBottom: "8px" }}>
                  <strong>Core UI State:</strong> Save your consent choices and
                  navigation state across page transitions.
                </li>
              </ul>

              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  marginTop: "24px",
                  marginBottom: "12px",
                  color: "#fff",
                }}
              >
                B. Performance & Analytics Cookies
              </h3>
              <p style={{ marginBottom: "12px" }}>
                These cookies help us understand how visitors interact with our
                website by collecting and reporting information anonymously.
                They allow us to count site visits, measure traffic sources, and
                identify which pages are most popular.
              </p>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "8px" }}>
                  <strong>Google Analytics:</strong> Track aggregated metrics on
                  site usage, audience demographics, and page view performance.
                </li>
                <li style={{ marginBottom: "8px" }}>
                  <strong>User Journey Optimization:</strong> Monitor load
                  speeds and fix layout or error bottlenecks.
                </li>
              </ul>

              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  marginTop: "24px",
                  marginBottom: "12px",
                  color: "#fff",
                }}
              >
                C. Functionality & Preference Cookies
              </h3>
              <p style={{ marginBottom: "12px" }}>
                These cookies enable enhanced functionality and personalization,
                such as remembering your language preferences, contact form
                drafts, or region.
              </p>

              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  marginTop: "24px",
                  marginBottom: "12px",
                  color: "#fff",
                }}
              >
                D. Marketing & Targeting Cookies
              </h3>
              <p style={{ marginBottom: "12px" }}>
                These cookies may be set through our site by advertising
                partners to build a profile of your interests and show you
                relevant advertising on other platforms. They do not store
                direct personal information but rely on uniquely identifying
                your browser and device.
              </p>
            </section>

            {/* 3. Session vs. Persistent Cookies */}
            <section style={{ marginBottom: "40px" }}>
              <h2
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#3A82F7",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                }}
              >
                3. Cookie Lifespans: Session vs. Persistent Cookies
              </h2>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "12px" }}>
                  <strong>Session Cookies:</strong> Temporary cookies that
                  remain active only while your browser is open. They
                  automatically expire when you close your browser.
                </li>
                <li style={{ marginBottom: "12px" }}>
                  <strong>Persistent Cookies:</strong> Stored on your device for
                  a specified period (ranging from days to 24 months) or until
                  manually deleted. They allow us to recognize your device upon
                  your return.
                </li>
              </ul>
            </section>

            {/* 4. Managing Your Cookie Preferences */}
            <section style={{ marginBottom: "40px" }}>
              <h2
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#3A82F7",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                }}
              >
                4. Managing & Controlling Your Cookie Preferences
              </h2>
              <p style={{ marginBottom: "16px" }}>
                You have full control over your cookie settings. You can manage
                or revoke your consent at any time using our on-site cookie
                manager or through your browser settings.
              </p>

              <div
                style={{
                  background: "rgba(58, 130, 247, 0.08)",
                  border: "1px solid rgba(58, 130, 247, 0.3)",
                  borderRadius: "12px",
                  padding: "24px",
                  marginBottom: "24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "16px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: 700,
                      marginBottom: "6px",
                      color: "#fff",
                    }}
                  >
                    On-Site Consent Settings
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "rgba(255, 255, 255, 0.8)",
                      margin: 0,
                    }}
                  >
                    Click below to open our Cookie Consent Control panel and
                    customize your preferences for Analytics and Marketing
                    cookies.
                  </p>
                </div>
                <button
                  onClick={openCookieConsent}
                  style={{
                    backgroundColor: "#3A82F7",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    padding: "12px 24px",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#2563eb")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#3A82F7")
                  }
                >
                  Manage Cookie Preferences
                </button>
              </div>

              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  marginTop: "24px",
                  marginBottom: "12px",
                  color: "#fff",
                }}
              >
                Browser Cookie Controls
              </h3>
              <p style={{ marginBottom: "16px" }}>
                Most web browsers allow you to modify cookie settings. You can
                configure your browser to block cookies, alert you when a cookie
                is placed, or clear saved cookies:
              </p>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "6px" }}>
                  Google Chrome: Settings &gt; Privacy and security &gt; Cookies
                  and other site data
                </li>
                <li style={{ marginBottom: "6px" }}>
                  Mozilla Firefox: Options &gt; Privacy &amp; Security &gt;
                  Cookies and Site Data
                </li>
                <li style={{ marginBottom: "6px" }}>
                  Apple Safari: Preferences &gt; Privacy &gt; Block all cookies
                </li>
                <li style={{ marginBottom: "6px" }}>
                  Microsoft Edge: Settings &gt; Cookies and site permissions
                </li>
              </ul>
              <p
                style={{
                  marginBottom: "16px",
                  color: "rgba(255, 255, 255, 0.65)",
                  fontSize: "14px",
                }}
              >
                Note: Disabling strictly necessary cookies may impact website
                functionality and user experience.
              </p>
            </section>

            {/* 5. Updates to This Policy */}
            <section style={{ marginBottom: "40px" }}>
              <h2
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#3A82F7",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                }}
              >
                5. Updates to This Policy
              </h2>
              <p style={{ marginBottom: "16px" }}>
                Webnex Designs LLC reserves the right to update this Cookies
                Policy periodically to reflect changes in our technologies,
                legal requirements, or operational procedures. Any updates will
                be posted here with a revised &quot;Last Updated&quot; date.
              </p>
            </section>

            {/* 6. Contact Us */}
            <section style={{ marginBottom: "40px" }}>
              <h2
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#3A82F7",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, Inter, sans-serif",
                }}
              >
                6. Contact Us
              </h2>
              <p style={{ marginBottom: "16px" }}>
                If you have questions or concerns regarding our Cookies Policy
                or data practices, please contact us:
              </p>
              <p style={{ marginBottom: "8px" }}>
                <strong>Webnex Designs LLC</strong>
              </p>
              <p style={{ marginBottom: "8px" }}>
                Email:{" "}
                <a
                  href="mailto:info@webnexdesigns.com"
                  style={{ color: "#3A82F7", textDecoration: "underline" }}
                >
                  info@webnexdesigns.com
                </a>
              </p>
              <p style={{ marginBottom: "8px" }}>
                Website:{" "}
                <a
                  href="https://webnexdesigns.com"
                  style={{ color: "#3A82F7", textDecoration: "underline" }}
                >
                  webnexdesigns.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
