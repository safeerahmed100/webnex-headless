"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function CustomUIUX() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400 }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-[5rem] inner-container">
        {/* ===== 2-column grid ===== */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center main-grid">
          {/* LEFT: Headings + Copy */}
          <div className="lg:col-span-6 min-w-0 main-content">
            <HeadingTag
              ck="copywriting-section/custom-ui-ux:1"
              tag="h2"
              className="uppercase text-[36px] md:text-[52px] xl:text-[64px] mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              <span
                className="text-[#2D7CFF]"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}
              >{ct("copywriting-section/custom-ui-ux:2", "INDUSTRIES WE")}</span>{" "}{ct("copywriting-section/custom-ui-ux:3", "SERVE")}</HeadingTag>

            {/* Description */}
            <p className="advantages-description text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[560px] mb-6">{ct(
              "copywriting-section/custom-ui-ux:4",
              "Every industry has a different audience and communication style. Our copywriting services in the USA are written to match your business, industry, and customers."
            )}</p>

            <HeadingTag
              ck="copywriting-section/custom-ui-ux:5"
              tag="h3"
              className="uppercase text-[18px] md:text-[20px] font-bold mb-4 text-[#fff]"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("copywriting-section/custom-ui-ux:6", "We create content for:")}</HeadingTag>

            {/* Feature List */}
            <div className="space-y-4 lg:space-y-5 mb-6">
              {[
                {
                  title: ct("copywriting-section/custom-ui-ux:7", "E-Commerce:"),
                  desc: ct(
                    "copywriting-section/custom-ui-ux:8",
                    "Product descriptions, category pages, and sales copy that encourage purchases."
                  ),
                },
                {
                  title: ct("copywriting-section/custom-ui-ux:9", "Healthcare:"),
                  desc: ct(
                    "copywriting-section/custom-ui-ux:10",
                    "Clear, informative, and trustworthy content for patients and healthcare providers."
                  ),
                },
                {
                  title: ct("copywriting-section/custom-ui-ux:11", "Technology:"),
                  desc: ct(
                    "copywriting-section/custom-ui-ux:12",
                    "Simple and engaging content that explains technical products and services."
                  ),
                },
                {
                  title: ct("copywriting-section/custom-ui-ux:13", "Real Estate:"),
                  desc: ct(
                    "copywriting-section/custom-ui-ux:14",
                    "Property listings, service pages, and marketing content that attracts buyers and sellers."
                  ),
                },
                {
                  title: ct("copywriting-section/custom-ui-ux:15", "Professional Services:"),
                  desc: ct(
                    "copywriting-section/custom-ui-ux:16",
                    "Website and marketing copy for agencies, consultants, and service-based businesses."
                  ),
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="why-custom-list-item flex items-start gap-3"
                >
                  <div className="why-custom-list-item-icon flex-shrink-0 mt-1">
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
                  <p className="why-custom-list-item-text !text-base md:!text-xl lg:!text-[20px] !leading-snug text-[#fff]">
                    <span style={{ color: "#2D7CFF", fontWeight: 800 }}>
                      {item.title}
                    </span>{" "}
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[560px]">{ct(
              "copywriting-section/custom-ui-ux:17",
              "No matter your industry, we create content that reflects your brand and helps you connect with your audience."
            )}</p>
          </div>

          {/* RIGHT: Visual Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[600px] h-[400px] md:h-[500px]">
              <Image
                src={ct(
                  "copywriting-section/custom-ui-ux:18",
                  "/Website/WebnexDesignsCopywritingServices/1891ab36-6d5b-4cda-8304-15fb48ea0879.webp"
                )}
                alt={ct("copywriting-section/custom-ui-ux:19", "Industries We Serve")}
                fill
                sizes="(min-width:1024px) 600px, 100vw"
                className="object-contain" />
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @media (max-width: 767px) {
          section {
            margin-top: 0 !important;
          }
          .main-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          :global(.main-grid > div:last-child) {
            order: -1 !important;
          }
          .main-content {
            padding-left: 24px !important;
            padding-right: 24px !important;
          }
          .main-content h2 {
            font-size: 32px !important;
            line-height: 1.2 !important;
          }
          .main-content p {
            max-width: 100% !important;
          }
          :global(.main-grid > div:last-child .relative) {
            height: 200px !important;
          }
        }
      `}</style>
    </section>
  );
}
