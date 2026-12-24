"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

// Mobile responsive CSS for Advantages section
const advantagesMobileStyles = `
  /* ===========================================
     ADVANTAGES SECTION - MOBILE RESPONSIVE STYLES
     Desktop/Laptop layout is FULLY PRESERVED
     Only mobile screens (max-width: 768px) affected
     =========================================== */
  
  @media (max-width: 768px) {
    .advantages-section .advantages-grid {
      display: flex !important;
      flex-direction: column !important;
      gap: 24px !important;
    }
    
    .advantages-section .advantages-text-wrapper {
      order: 2 !important;
      width: 100% !important;
    }
    
    .advantages-section .advantages-image-wrapper {
      order: 1 !important;
      width: 100% !important;
    }
    
    .advantages-section .advantages-image-container {
      max-width: 280px !important;
      height: 280px !important;
      margin: 0 auto !important;
    }
    
    .advantages-section .advantages-heading {
      font-size: 28px !important;
      line-height: 1.2 !important;
      text-align: center !important;
      margin-bottom: 16px !important;
    }
    
    .advantages-section .advantages-description {
      font-size: 14px !important;
      text-align: center !important;
      margin-bottom: 20px !important;
      line-height: 1.5 !important;
    }
    
    .advantages-section .advantages-bullets {
      gap: 10px !important;
      padding: 0 16px !important;
    }
    
    .advantages-section .advantages-bullet-item {
      gap: 10px !important;
    }
    
    .advantages-section .advantages-bullet-icon {
      width: 10px !important;
      height: 10px !important;
      margin-top: 5px !important;
    }
    
    .advantages-section .advantages-bullet-text {
      font-size: 14px !important;
      line-height: 1.4 !important;
    }
  }
  
  @media (max-width: 480px) {
    .advantages-section .advantages-heading {
      font-size: 24px !important;
    }
    
    .advantages-section .advantages-image-container {
      max-width: 240px !important;
      height: 240px !important;
    }
    
    .advantages-section .advantages-bullet-text {
      font-size: 13px !important;
    }
    
    .advantages-section .advantages-description {
      font-size: 13px !important;
      padding: 0 16px !important;
    }
  }
`;

export function MobileUIUX() {
  const ct = useCt();
  return (
    <section
      className="advantages-section bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <style>{advantagesMobileStyles}</style>
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="advantages-grid grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Headings + Copy */}
          <div className="advantages-text-wrapper lg:col-span-6 min-w-0">
            <HeadingTag
              ck="website-development-section/mobile-ui-ux:1"
              tag="h2"
              className="advantages-heading uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              {" "}
              <span className="text-[#fff]">{ct("website-development-section/mobile-ui-ux:2", "Why ")}</span>
              <span className="text-[#2D7CFF]">{ct("website-development-section/mobile-ui-ux:3", "Webnex Designs ")}</span>{" "}
              <span className="text-[#fff]">? </span>
            </HeadingTag>

            {/* Description */}
            <p className="advantages-description text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[560px] mb-6">{ct(
              "website-development-section/mobile-ui-ux:4",
              "Webnex Designs approaches website development with a clear process and a focus on design, structure, and functionality. Every website is created to match the identity of the brand while keeping the experience simple and consistent."
            )}</p>

            {/* Feature List */}
            <div className="space-y-6 lg:space-y-8 mb-8">
              <div className="why-custom-list-item">
                <div className="why-custom-list-item-icon">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                      fill="#2D7CFF"
                    />
                  </svg>
                </div>
                <p className="why-custom-list-item-text !text-base md:!text-2xl lg:!text-[26px] !leading-relaxed">
                  <span style={{ color: "#2D7CFF", fontWeight: 800 }}>{ct("website-development-section/mobile-ui-ux:5", "Clear layouts")}</span>{" "}{ct("website-development-section/mobile-ui-ux:6", "with easy navigation.")}</p>
              </div>

              <div className="why-custom-list-item">
                <div className="why-custom-list-item-icon">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                      fill="#2D7CFF"
                    />
                  </svg>
                </div>
                <p className="why-custom-list-item-text !text-base md:!text-2xl lg:!text-[26px] !leading-relaxed">
                  <span style={{ color: "#2D7CFF", fontWeight: 800 }}>{ct("website-development-section/mobile-ui-ux:7", "Responsive websites")}</span>{" "}{ct(
                  "website-development-section/mobile-ui-ux:8",
                  "for desktop, tablet, and mobile devices."
                )}</p>
              </div>

              <div className="why-custom-list-item">
                <div className="why-custom-list-item-icon">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                      fill="#2D7CFF"
                    />
                  </svg>
                </div>
                <p className="why-custom-list-item-text !text-base md:!text-2xl lg:!text-[26px] !leading-relaxed">
                  <span style={{ color: "#2D7CFF", fontWeight: 800 }}>{ct("website-development-section/mobile-ui-ux:9", "Custom website designs")}</span>{" "}{ct(
                  "website-development-section/mobile-ui-ux:10",
                  "for different business types."
                )}</p>
              </div>

              <div className="why-custom-list-item">
                <div className="why-custom-list-item-icon">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                      fill="#2D7CFF"
                    />
                  </svg>
                </div>
                <p className="why-custom-list-item-text !text-base md:!text-2xl lg:!text-[26px] !leading-relaxed">
                  <span style={{ color: "#2D7CFF", fontWeight: 800 }}>{ct("website-development-section/mobile-ui-ux:11", "Organized page structure")}</span>{" "}{ct("website-development-section/mobile-ui-ux:12", "with clean development.")}</p>
              </div>

              <div className="why-custom-list-item">
                <div className="why-custom-list-item-icon">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                      fill="#2D7CFF"
                    />
                  </svg>
                </div>
                <p className="why-custom-list-item-text !text-base md:!text-2xl lg:!text-[26px] !leading-relaxed">{ct("website-development-section/mobile-ui-ux:13", "A")}{" "}
                  <span style={{ color: "#2D7CFF", fontWeight: 800 }}>{ct(
                    "website-development-section/mobile-ui-ux:14",
                    "consistent design approach"
                  )}</span>{" "}{ct(
                  "website-development-section/mobile-ui-ux:15",
                  "from the first page to the last."
                )}</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Image */}
          <div className="advantages-image-wrapper lg:col-span-6 flex justify-center lg:justify-end">
            <div className="advantages-image-container relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <Image
                src={ct(
                  "website-development-section/mobile-ui-ux:16",
                  "/Website/WebnexDesignsWebsiteDevelopment/d33ecf63-2666-425f-9f98.webp"
                )}
                alt={ct("website-development-section/mobile-ui-ux:17", "Mobile App UI/UX Design")}
                fill
                sizes="(min-width:1024px) 500px, 100vw"
                className="object-contain" />
            </div>
          </div>

          {/* <h3
            className=" leading-[1.5] tracking-[-0.9px] text-[15px] md:text-[18px] xl:text-[24px] mb-4"
            style={{
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            The optimizations not only enhance the ranking, but also make the
            experience of your visitors smoother.
          </h3> */}
        </div>
      </div>
    </section>
  );
}
