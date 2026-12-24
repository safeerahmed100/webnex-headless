import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";

/**
 * Simple page layout for content written in the WordPress editor
 * (legal pages and any extra page created in WordPress). Uses the same
 * look as the original legal pages; the HTML is styled by `.wp-content`
 * in app/globals.css.
 */
export function WordPressPage({ title, html, updated }) {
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
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px" }}>
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.4px",
              marginBottom: updated ? "16px" : "40px",
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            {title}
          </h1>
          {updated ? (
            <p
              style={{
                marginBottom: "40px",
                color: "rgba(255,255,255,0.6)",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Last Updated: {updated}
            </p>
          ) : null}
          <div className="wp-content" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
