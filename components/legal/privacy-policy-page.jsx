"use client";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { MapPin, Phone, Mail, Globe } from "lucide-react";

export default function PrivacyPolicyPage() {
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
            Privacy Policy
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
              Based in the US, Webnex Designs LLC (&quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;) is a specialized provider of
              software solutions, web development, branding, and digital
              marketing. One of our top priorities is protecting your privacy.
              We are committed to building long-lasting trust through
              responsible data use, security, and transparency.
            </p>

            <p style={{ marginBottom: "32px" }}>
              When you interact with our website, services, or communication
              channels, we gather, use, safeguard, and manage your information
              as described in this privacy policy.
            </p>

            {/* Our Privacy Commitments */}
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
                Our Privacy Commitments
              </h2>
              <p style={{ marginBottom: "16px" }}>
                We operate based on the following core principles:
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
                Protection of Personal Information
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "8px" }}>
                  We secure all personal information using safeguards designed
                  to prevent unauthorized access, loss, misuse, disclosure, or
                  modification.
                </li>
                <li style={{ marginBottom: "8px" }}>
                  Our systems follow industry-standard security practices,
                  including encryption, restricted access, and continuous
                  monitoring.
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
                Zero Data Selling Policy
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "8px" }}>
                  We do not sell, rent, or share your personal information with
                  any third party for profit or unrelated purposes.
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
                Transparency & Simple Language
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "8px" }}>
                  We disclose all privacy practices in clear, understandable
                  wording—no complicated legal jargon.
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
                Third-Party Usage With Consent
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "8px" }}>
                  We only use your information for marketing or promotional
                  purposes after receiving your approval.
                </li>
                <li style={{ marginBottom: "8px" }}>
                  Without your consent, we do not post your project,
                  testimonials, or brand details anywhere.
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
                24/7 Customer Support
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "8px" }}>
                  Our support team is available 24/7 to address inquiries,
                  concerns, or questions related to privacy.
                </li>
              </ul>
            </section>

            {/* Personal Data We Collect */}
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
                Personal Data We Collect
              </h2>
              <p style={{ marginBottom: "16px" }}>
                Webnex Designs collects information to deliver personalized,
                high-quality services and maintain strong communication
                throughout your project.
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
                1. Basic Information
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>Your full name</li>
                <li style={{ marginBottom: "4px" }}>Business name</li>
                <li style={{ marginBottom: "4px" }}>Email address</li>
                <li style={{ marginBottom: "4px" }}>Phone number</li>
                <li style={{ marginBottom: "4px" }}>
                  Communication preferences
                </li>
                <li style={{ marginBottom: "4px" }}>
                  Project or service details you share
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
                2. Credentials
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>Passwords</li>
                <li style={{ marginBottom: "4px" }}>Login details</li>
                <li style={{ marginBottom: "4px" }}>
                  Security authentication tokens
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
                3. Demographic Information
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>Country or region</li>
                <li style={{ marginBottom: "4px" }}>Preferred language</li>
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
                4. Content & Project Materials
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>
                  Branding assets (logos, taglines, slogans)
                </li>
                <li style={{ marginBottom: "4px" }}>Website content</li>
                <li style={{ marginBottom: "4px" }}>Marketing copy</li>
                <li style={{ marginBottom: "4px" }}>
                  Design files and documentation
                </li>
                <li style={{ marginBottom: "4px" }}>
                  Project briefs, sketches, or creative references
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
                5. Payment Data
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>Payment method</li>
                <li style={{ marginBottom: "4px" }}>
                  Card details (processed securely through third-party payment
                  providers)
                </li>
                <li style={{ marginBottom: "4px" }}>Billing information</li>
                <li style={{ marginBottom: "4px" }}>
                  Transaction confirmation
                </li>
              </ul>
              <p style={{ marginBottom: "16px" }}>
                We do not store full credit card numbers on our servers.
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
                6. Usage Data
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>IP address</li>
                <li style={{ marginBottom: "4px" }}>Browser type</li>
                <li style={{ marginBottom: "4px" }}>Device identifiers</li>
                <li style={{ marginBottom: "4px" }}>Operating system</li>
                <li style={{ marginBottom: "4px" }}>Page views</li>
                <li style={{ marginBottom: "4px" }}>Click behavior</li>
                <li style={{ marginBottom: "4px" }}>Time spent on pages</li>
              </ul>
            </section>

            {/* How We Use Your Information */}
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
                How We Use Your Information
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
                To Provide & Manage Our Services
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>
                  Deliver digital marketing, development, and design services
                </li>
                <li style={{ marginBottom: "4px" }}>
                  Organize project workflow
                </li>
                <li style={{ marginBottom: "4px" }}>
                  Personalize your experience
                </li>
                <li style={{ marginBottom: "4px" }}>
                  Improve service functionality and performance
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
                To Communicate About Your Project
              </h3>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>Provide updates</li>
                <li style={{ marginBottom: "4px" }}>Request materials</li>
                <li style={{ marginBottom: "4px" }}>Send invoices</li>
                <li style={{ marginBottom: "4px" }}>
                  Share drafts or revisions
                </li>
                <li style={{ marginBottom: "4px" }}>
                  Inform you of deadlines or approvals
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
                For Marketing (Only With Consent)
              </h3>
              <p style={{ marginBottom: "16px" }}>
                Only if you approve, we may use your project as a portfolio
                example, your testimonial or review, or case studies featuring
                your work. We honor your choice at all times.
              </p>
            </section>

            {/* Cookies */}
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
                Cookies
              </h2>
              <p style={{ marginBottom: "16px" }}>
                Webnex Designs uses cookies to enhance usability and
                performance. Cookies help us:
              </p>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>Make navigation faster</li>
                <li style={{ marginBottom: "4px" }}>Keep your login active</li>
                <li style={{ marginBottom: "4px" }}>Provide secure browsing</li>
                <li style={{ marginBottom: "4px" }}>
                  Offer personalized content
                </li>
                <li style={{ marginBottom: "4px" }}>
                  Improve website functionality
                </li>
                <li style={{ marginBottom: "4px" }}>
                  Deliver relevant advertisements
                </li>
              </ul>
              <p style={{ marginBottom: "16px" }}>
                You can disable cookies at any time through your browser
                settings, although some features may not function properly.
              </p>
            </section>

            {/* Legal Rights & Ownership */}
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
                Legal Rights & Ownership
              </h2>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "8px" }}>
                  All finalized work (designs, branding, software, UI/UX,
                  websites) becomes 100% the client&apos;s property once the
                  final payment is completed.
                </li>
                <li style={{ marginBottom: "8px" }}>
                  Webnex Designs does not retain rights to your final project.
                </li>
                <li style={{ marginBottom: "8px" }}>
                  Clients may register trademarks, copyrights, or patents under
                  their company name.
                </li>
              </ul>
              <p style={{ marginBottom: "16px" }}>
                We are not responsible for:
              </p>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "4px" }}>Trademark conflicts</li>
                <li style={{ marginBottom: "4px" }}>
                  Copyright issues related to names provided by the client
                </li>
                <li style={{ marginBottom: "4px" }}>
                  Registrations or legal filings
                </li>
              </ul>
            </section>

            {/* Children's Privacy */}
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
                Children&apos;s Privacy
              </h2>
              <ul style={{ paddingLeft: "24px", marginBottom: "16px" }}>
                <li style={{ marginBottom: "8px" }}>
                  Webnex Designs does not knowingly collect data from
                  individuals under 13 years of age.
                </li>
                <li style={{ marginBottom: "8px" }}>
                  If such data is discovered, it will be deleted immediately.
                </li>
              </ul>
            </section>

            {/* Changes to This Privacy Policy */}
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
                Changes to This Privacy Policy
              </h2>
              <p style={{ marginBottom: "16px" }}>
                We may update this Privacy Policy to reflect new laws, updated
                services, security improvements, or operational changes. We will
                notify users by updating the &quot;Last Updated&quot; date and
                posting changes on our website.
              </p>
            </section>

            {/* Contact Information */}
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
                Contact Information
              </h2>
              <p style={{ marginBottom: "16px" }}>
                For questions, complaints, or privacy requests, contact us
                anytime:
              </p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                }}
              >
                <li
                  style={{
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <MapPin size={18} color="#3A82F7" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>Address:</strong> 1309 Coffeen Avenue STE 1200,
                    Sheridan, WY, United States, 82801
                  </span>
                </li>
                <li
                  style={{
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <Phone size={18} color="#3A82F7" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>Phone:</strong> +1 888-832-0605
                  </span>
                </li>
                <li
                  style={{
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <Phone size={18} color="#3A82F7" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>WhatsApp:</strong> +1 716-438-6732
                  </span>
                </li>
                <li
                  style={{
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <Mail size={18} color="#3A82F7" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>Email:</strong> info@webnexdesigns.com
                  </span>
                </li>
                <li
                  style={{
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <Globe size={18} color="#3A82F7" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>Website:</strong> webnexdesigns.com
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
