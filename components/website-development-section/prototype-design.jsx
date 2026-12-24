"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

// Mobile responsive CSS for prototype design section
const prototypeDesignMobileStyles = `
  /* ===========================================
     PROTOTYPE DESIGN - MOBILE RESPONSIVE STYLES
     Desktop/Laptop layout is FULLY PRESERVED
     Only mobile screens (max-width: 768px) affected
     =========================================== */
  
  @media (max-width: 768px) {
    .prototype-design-section .prototype-grid {
      display: flex !important;
      flex-direction: column !important;
      gap: 24px !important;
    }
    
    .prototype-design-section .prototype-image-wrapper {
      order: 1 !important;
      width: 100% !important;
    }
    
    .prototype-design-section .prototype-image-container {
      max-width: 280px !important;
      height: 280px !important;
      margin: 0 auto !important;
    }
    
    .prototype-design-section .prototype-text-wrapper {
      order: 2 !important;
      width: 100% !important;
    }
    
    .prototype-design-section .prototype-heading {
      font-size: 28px !important;
      line-height: 1.2 !important;
      text-align: center !important;
      margin-bottom: 16px !important;
    }
    
    .prototype-design-section .prototype-description {
      font-size: 14px !important;
      text-align: center !important;
      margin-bottom: 20px !important;
    }
    
    .prototype-design-section .prototype-bullets {
      gap: 10px !important;
      padding: 0 16px !important;
    }
    
    .prototype-design-section .prototype-bullet-item {
      gap: 10px !important;
    }
    
    .prototype-design-section .prototype-bullet-icon {
      width: 10px !important;
      height: 10px !important;
      margin-top: 5px !important;
    }
    
    .prototype-design-section .prototype-bullet-text {
      font-size: 14px !important;
      line-height: 1.4 !important;
    }
  }
  
  @media (max-width: 480px) {
    .prototype-design-section .prototype-heading {
      font-size: 24px !important;
    }
    
    .prototype-design-section .prototype-image-container {
      max-width: 240px !important;
      height: 240px !important;
    }
    
    .prototype-design-section .prototype-bullet-text {
      font-size: 13px !important;
    }
    
    .prototype-design-section .prototype-description {
      font-size: 13px !important;
    }
  }
`;

export function PrototypeDesign() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden prototype-design-section"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <style>{prototypeDesignMobileStyles}</style>
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="prototype-grid grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Image */}
          <div className="prototype-image-wrapper lg:col-span-6 flex justify-center lg:justify-start order-1 lg:order-2">
            <div className="prototype-image-container relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <Image
                src={ct(
                  "website-development-section/prototype-design:1",
                  "/Website/WebnexDesignsWebsiteDevelopment/portrait-young-office.webp"
                )}
                alt={ct("website-development-section/prototype-design:2", "Prototype Design")}
                fill
                sizes="(min-width:1024px) 500px, 100vw"
                className="object-contain" />
            </div>
          </div>
          {/* RIGHT: Headings + Copy */}
          <div className="prototype-text-wrapper lg:col-span-6 min-w-0 order-2 lg:order-1">
            <HeadingTag
              ck="website-development-section/prototype-design:3"
              tag="h2"
              className="prototype-heading uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("website-development-section/prototype-design:4", "Why Choose ")}<br className="hidden md:inline" />
              <span className="text-[#2D7CFF]">{ct(
                "website-development-section/prototype-design:5",
                "Our Website Development"
              )}{" "}
              </span>{" "}
              <span className="text-[#fff]">{ct("website-development-section/prototype-design:6", "Services?")}</span>{" "}
            </HeadingTag>

            {/* Description */}
            <p
              className="prototype-description text-[18px] md:text-[20px] mb-6"
              style={{
                fontFamily:
                  "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                color: "#ccc",
                lineHeight: 1.6,
              }}
            >{ct(
              "website-development-section/prototype-design:7",
              "Website development services in the USA at Webnex Designs are based on clear design, simple navigation, and a consistent user experience. Every website is created to match the style and purpose of the brand while keeping the layout clean and easy to use."
            )}</p>

            {/* Feature List - Consistent aligned bullets */}
            <div
              className="prototype-bullets"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                marginBottom: "32px",
              }}
            >
              {/* Bullet 1 */}
              <div
                className="prototype-bullet-item"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <svg
                  className="prototype-bullet-icon"
                  width="12"
                  height="12"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ flexShrink: 0, marginTop: "6px" }}
                >
                  <path
                    d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                    fill="#2D7CFF"
                  />
                </svg>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  <span
                    className="prototype-bullet-title text-white text-[16px] md:text-[18px]"
                    style={{
                      fontWeight: 700,
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
                      letterSpacing: "0.5px",
                    }}
                  >{ct("website-development-section/prototype-design:8", "Clear Structure")}</span>
                  <span
                    className="prototype-bullet-text text-[#b3b3b3] text-[14px] md:text-[15px]"
                    style={{
                      lineHeight: 1.5,
                      fontFamily: "system-ui, -apple-system, sans-serif",
                    }}
                  >{ct(
                    "website-development-section/prototype-design:9",
                    "Well-organized pages with a layout that is easy to navigate."
                  )}</span>
                </div>
              </div>

              {/* Bullet 2 */}
              <div
                className="prototype-bullet-item"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <svg
                  className="prototype-bullet-icon"
                  width="12"
                  height="12"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ flexShrink: 0, marginTop: "6px" }}
                >
                  <path
                    d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                    fill="#2D7CFF"
                  />
                </svg>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  <span
                    className="prototype-bullet-title text-white text-[16px] md:text-[18px]"
                    style={{
                      fontWeight: 700,
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
                      letterSpacing: "0.5px",
                    }}
                  >{ct("website-development-section/prototype-design:10", "Responsive Design")}</span>
                  <span
                    className="prototype-bullet-text text-[#b3b3b3] text-[14px] md:text-[15px]"
                    style={{
                      lineHeight: 1.5,
                      fontFamily: "system-ui, -apple-system, sans-serif",
                    }}
                  >{ct(
                    "website-development-section/prototype-design:11",
                    "A consistent experience across desktop, tablet, and mobile devices."
                  )}</span>
                </div>
              </div>

              {/* Bullet 3 */}
              <div
                className="prototype-bullet-item"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <svg
                  className="prototype-bullet-icon"
                  width="12"
                  height="12"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ flexShrink: 0, marginTop: "6px" }}
                >
                  <path
                    d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                    fill="#2D7CFF"
                  />
                </svg>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  <span
                    className="prototype-bullet-title text-white text-[16px] md:text-[18px]"
                    style={{
                      fontWeight: 700,
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
                      letterSpacing: "0.5px",
                    }}
                  >{ct("website-development-section/prototype-design:12", "Custom Design")}</span>
                  <span
                    className="prototype-bullet-text text-[#b3b3b3] text-[14px] md:text-[15px]"
                    style={{
                      lineHeight: 1.5,
                      fontFamily: "system-ui, -apple-system, sans-serif",
                    }}
                  >{ct(
                    "website-development-section/prototype-design:13",
                    "Every website is designed to match the identity and style of the brand."
                  )}</span>
                </div>
              </div>

              {/* Bullet 4 */}
              <div
                className="prototype-bullet-item"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <svg
                  className="prototype-bullet-icon"
                  width="12"
                  height="12"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ flexShrink: 0, marginTop: "6px" }}
                >
                  <path
                    d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                    fill="#2D7CFF"
                  />
                </svg>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  <span
                    className="prototype-bullet-title text-white text-[16px] md:text-[18px]"
                    style={{
                      fontWeight: 700,
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
                      letterSpacing: "0.5px",
                    }}
                  >{ct("website-development-section/prototype-design:14", "Simple Management")}</span>
                  <span
                    className="prototype-bullet-text text-[#b3b3b3] text-[14px] md:text-[15px]"
                    style={{
                      lineHeight: 1.5,
                      fontFamily: "system-ui, -apple-system, sans-serif",
                    }}
                  >{ct(
                    "website-development-section/prototype-design:15",
                    "Websites built with an easy-to-manage content structure."
                  )}</span>
                </div>
              </div>

              {/* Bullet 5 */}
              <div
                className="prototype-bullet-item"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <svg
                  className="prototype-bullet-icon"
                  width="12"
                  height="12"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ flexShrink: 0, marginTop: "6px" }}
                >
                  <path
                    d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                    fill="#2D7CFF"
                  />
                </svg>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  <span
                    className="prototype-bullet-title text-white text-[16px] md:text-[18px]"
                    style={{
                      fontWeight: 700,
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
                      letterSpacing: "0.5px",
                    }}
                  >{ct("website-development-section/prototype-design:16", "Consistent Experience")}</span>
                  <span
                    className="prototype-bullet-text text-[#b3b3b3] text-[14px] md:text-[15px]"
                    style={{
                      lineHeight: 1.5,
                      fontFamily: "system-ui, -apple-system, sans-serif",
                    }}
                  >{ct(
                    "website-development-section/prototype-design:17",
                    "Design, functionality, and content work together across every page."
                  )}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
