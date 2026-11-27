"use client";

export function MobileAppDesignTrends() {
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <div
        className="seo-dual-col-section"
        style={{
          maxWidth: 1240,
          marginInline: "auto",
          padding: "5rem 2rem",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            gap: "clamp(30px, 5vw, 64px)",
            alignItems: "stretch",
          }}
          className="seo-dual-col-grid"
        >
          {/* LEFT COLUMN */}
          <div>
            <h2
              style={{
                fontFamily:
                  "Boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                textTransform: "uppercase",
                fontSize: "clamp(24px, 3.5vw, 42px)",
                lineHeight: 1.15,
                letterSpacing: "-0.5px",
                marginBottom: "1.25rem",
              }}
            >
              <span style={{ color: "#fff" }}>BEST </span>
              <span style={{ color: "#2D7CFF" }}>SEO </span>
              <span style={{ color: "#2D7CFF" }}>SERVICES </span>
              <span style={{ color: "#fff" }}>IN </span>
              <span style={{ color: "#2D7CFF" }}>USA</span>
            </h2>

            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "clamp(13px, 1.4vw, 16px)",
                lineHeight: 1.75,
                maxWidth: 480,
              }}
            >
              Being a reputable provider of the best SEO services in USA, we
              know how to flourish in competitive markets. No matter what you
              sell on the Internet or what local service business you operate,
              our team uses the latest strategies to ensure your sustainable
              growth.
            </p>
          </div>

          {/* CENTER DIVIDER */}
          <div
            className="seo-dual-col-divider"
            style={{
              width: 1,
              background: "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.2) 20%, rgba(255,255,255,0.2) 80%, transparent 100%)",
              alignSelf: "stretch",
            }}
          />

          {/* RIGHT COLUMN */}
          <div>
            <h2
              style={{
                fontFamily:
                  "Boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                textTransform: "uppercase",
                fontSize: "clamp(24px, 3.5vw, 42px)",
                lineHeight: 1.15,
                letterSpacing: "-0.5px",
                marginBottom: "1.25rem",
              }}
            >
              <span style={{ color: "#fff" }}>AFFORDABLE </span>
              <span style={{ color: "#2D7CFF" }}>SEO </span>
              <span style={{ color: "#fff" }}>SERVICES IN </span>
              <span style={{ color: "#2D7CFF" }}>USA</span>
            </h2>

            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "clamp(13px, 1.4vw, 16px)",
                lineHeight: 1.75,
                maxWidth: 480,
              }}
            >
              The cost of quality SEO does not necessarily have to be very
              high. That&apos;s why our affordable SEO services in USA strike a
              balance between performance and budget; we provide a measurable
              ROI without wasting money.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 767px) {
          .seo-dual-col-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .seo-dual-col-divider {
            display: none !important;
          }
          .seo-dual-col-grid h2 {
            font-size: 24px !important;
            text-align: center;
          }
          .seo-dual-col-grid p {
            text-align: center;
            margin-left: auto;
            margin-right: auto;
          }
          .seo-dual-col-section {
            padding: 3rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
