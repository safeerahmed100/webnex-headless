import Link from "next/link";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";

export const metadata = {
  title: "Page Not Found | Webnex Designs",
  description:
    "The page you're looking for doesn't exist. Return to Webnex Designs homepage.",
};

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#000",
      }}
    >
      <Header />
      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "140px 20px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Animated Background Orbs */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "10%",
            width: "400px",
            height: "400px",
            background:
              "radial-gradient(circle, rgba(58, 130, 247, 0.15) 0%, transparent 70%)",
            borderRadius: "50%",
            filter: "blur(60px)",
            animation: "float 8s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "10%",
            width: "350px",
            height: "350px",
            background:
              "radial-gradient(circle, rgba(58, 130, 247, 0.12) 0%, transparent 70%)",
            borderRadius: "50%",
            filter: "blur(80px)",
            animation: "float 10s ease-in-out infinite reverse",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            textAlign: "center",
            maxWidth: "700px",
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Glowing 404 Number */}
          <div style={{ marginBottom: "40px", position: "relative" }}>
            <h1
              style={{
                fontSize: "clamp(120px, 25vw, 220px)",
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: "-0.05em",
                background: "linear-gradient(180deg, #3A82F7 0%, #1a4a8f 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textShadow: "none",
                position: "relative",
                margin: 0,
              }}
            >
              404
            </h1>
            {/* Glow Effect Behind Text */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "100%",
                height: "100%",
                background:
                  "radial-gradient(ellipse at center, rgba(58, 130, 247, 0.3) 0%, transparent 60%)",
                filter: "blur(40px)",
                zIndex: -1,
              }}
            />
          </div>

          {/* Decorative Line */}
          <div
            style={{
              width: "80px",
              height: "4px",
              background:
                "linear-gradient(90deg, transparent, #3A82F7, transparent)",
              margin: "0 auto 32px",
              borderRadius: "2px",
            }}
          />

          {/* Error Title */}
          <h2
            style={{
              fontSize: "clamp(24px, 5vw, 36px)",
              fontWeight: 700,
              color: "#ffffff",
              marginBottom: "16px",
              letterSpacing: "-0.02em",
            }}
          >
            Lost in the Digital Void
          </h2>

          {/* Error Description */}
          <p
            style={{
              fontSize: "clamp(14px, 3vw, 18px)",
              color: "rgba(255, 255, 255, 0.6)",
              lineHeight: 1.7,
              marginBottom: "48px",
              maxWidth: "480px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            The page you&apos;re seeking has drifted beyond our reach. Let us
            guide you back to familiar territory.
          </p>

          {/* Action Buttons */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "16px",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "16px 36px",
                fontSize: "15px",
                fontWeight: 600,
                color: "#ffffff",
                background: "linear-gradient(135deg, #3A82F7 0%, #2563eb 100%)",
                borderRadius: "50px",
                textDecoration: "none",
                boxShadow:
                  "0 0 40px rgba(58, 130, 247, 0.4), 0 4px 20px rgba(0, 0, 0, 0.3)",
                transition: "all 0.3s ease",
                border: "1px solid rgba(58, 130, 247, 0.5)",
              }}
            >
              <svg
                style={{ width: "18px", height: "18px", marginRight: "10px" }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Return Home
            </Link>
            <Link
              href="/contact-us/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "16px 36px",
                fontSize: "15px",
                fontWeight: 600,
                color: "#3A82F7",
                background: "transparent",
                borderRadius: "50px",
                textDecoration: "none",
                border: "1px solid rgba(58, 130, 247, 0.4)",
                transition: "all 0.3s ease",
              }}
            >
              Get Help
            </Link>
          </div>

          {/* Floating Particles */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              marginTop: "60px",
            }}
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                style={{
                  width: i === 2 ? "10px" : "6px",
                  height: i === 2 ? "10px" : "6px",
                  borderRadius: "50%",
                  background: i === 2 ? "#3A82F7" : "rgba(58, 130, 247, 0.4)",
                  boxShadow:
                    i === 2 ? "0 0 20px rgba(58, 130, 247, 0.6)" : "none",
                  animation: `pulse 2s ease-in-out infinite`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* CSS Animation Keyframes */}
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-30px) scale(1.05); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 0.4; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.2); }
          }
          @media (max-width: 640px) {
            main > div > div:first-child > h1 {
              font-size: 100px !important;
            }
          }
        `}</style>
      </main>
      <Footer />
    </div>
  );
}
