"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

// Mobile responsive CSS for Industries section
const industriesMobileStyles = `
  /* ===========================================
     INDUSTRIES SECTION - MOBILE RESPONSIVE STYLES
     Desktop/Laptop layout is FULLY PRESERVED
     Only mobile screens (max-width: 768px) affected
     =========================================== */
  
  @media (max-width: 768px) {
    .industries-section .industries-grid {
      display: flex !important;
      flex-direction: column !important;
      gap: 24px !important;
    }
    
    .industries-section .industries-text-wrapper {
      order: 2 !important;
      width: 100% !important;
    }
    
    .industries-section .industries-image-wrapper {
      order: 1 !important;
      width: 100% !important;
    }
    
    .industries-section .industries-image-container {
      max-width: 280px !important;
      height: 280px !important;
      margin: 0 auto !important;
    }
    
    .industries-section .industries-heading {
      font-size: 28px !important;
      line-height: 1.2 !important;
      text-align: center !important;
      margin-bottom: 16px !important;
    }
    
    .industries-section .industries-subheading {
      font-size: 14px !important;
      text-align: center !important;
      margin-bottom: 16px !important;
    }
    
    .industries-section .industries-bullets-grid {
      grid-template-columns: 1fr !important;
      gap: 8px !important;
      padding: 0 16px !important;
    }
    
    .industries-section .industries-bullet-item {
      gap: 8px !important;
    }
    
    .industries-section .industries-bullet-icon {
      width: 10px !important;
      height: 10px !important;
      margin-top: 4px !important;
    }
    
    .industries-section .industries-bullet-text {
      font-size: 14px !important;
    }
    
  
  }
  
  @media (max-width: 480px) {
    .industries-section .industries-heading {
      font-size: 24px !important;
    }
    
    .industries-section .industries-image-container {
      max-width: 240px !important;
      height: 240px !important;
    }
    
    .industries-section .industries-bullet-text {
      font-size: 13px !important;
    }
    
    .industries-section .industries-subheading {
      font-size: 13px !important;
    }
       .industries-section .industries-footer-text {
      font-size: 14px !important;
      text-align: center !important;
      padding: 0 16px !important;
}
       .industries-section .industries-description {
      font-size: 14px !important;
      text-align: center !important;
      padding: 0 16px !important;
}
  }
`;

export function AndroidDesign() {
  const ct = useCt();
  return (
    <section
      className="industries-section bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <style>{industriesMobileStyles}</style>
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="industries-grid grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Image */}

          {/* RIGHT: Headings + Copy */}
          <div className="industries-text-wrapper lg:col-span-6 min-w-0 order-2 lg:order-1">
            <HeadingTag
              ck="website-development-section/android-design:1"
              tag="h2"
              className="industries-heading uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-6"
              style={{
                fontFamily:
                  "Boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              <span className="text-[#2D7CFF]">{ct("website-development-section/android-design:2", "Industries")}</span>{" "}
              <span className="text-[#fff]">{ct("website-development-section/android-design:3", " We Serve")}</span>
            </HeadingTag>

            {/* Description */}
            {/* <p className="industries-description text-[#fff] text-[15px] md:text-[20px] leading-[24px] max-w-[560px] mb-8 px-6 md:px-0 text-center md:text-left "> */}
            <p className="industries-description text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[560px] mb-8">{ct(
              "website-development-section/android-design:4",
              "We provide professional website development services in the USA for businesses across many industries, including:"
            )}</p>

            {/* Feature List */}
            <div className="space-y-6 lg:space-y-8 mb-8">
              {[
                ct("website-development-section/android-design:5", "Retail & eCommerce"),
                "Healthcare & Wellness",
                "Education & eLearning",
                "Real Estate",
                "Technology & Startups",
                "Hospitality & Travel",
                "Professional Services",
                "Construction & Home Services",
              ].map((industry, idx) => (
                <div key={idx} className="why-custom-list-item">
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
                    {industry}
                  </p>
                </div>
              ))}
            </div>

            {/* <p className="industries-footer-text text-[#fff] text-[15px] md:text-[20px] leading-[24px] max-w-[560px] mt-8 px-6 md:px-0 text-center md:text-left mx-auto md:mx-0"> */}
            <p className="industries-footer-text text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[560px] mb-8  md:px-0 ">{ct(
              "website-development-section/android-design:6",
              "No matter your industry, our team creates custom websites that match your business goals, strengthen your online presence, and help you reach more customers."
            )}</p>
          </div>
          <div className="industries-image-wrapper lg:col-span-6 flex justify-center lg:justify-start order-1 lg:order-2">
            <div className="industries-image-container relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <Image
                src={ct(
                  "website-development-section/android-design:7",
                  "/Website/WebnexDesignsWebsiteDevelopment/1891ab36-6d5b-4cda-8304.png"
                )}
                alt={ct("website-development-section/android-design:8", "Android App Design")}
                fill
                priority
                sizes="(min-width:1024px) 500px, 100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
