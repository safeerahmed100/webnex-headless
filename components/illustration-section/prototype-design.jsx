"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function PrototypeDesign() {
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
              ck="illustration-section/prototype-design:1"
              tag="h2"
              className="uppercase text-[36px] md:text-[52px] xl:text-[64px] mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("illustration-section/prototype-design:2", "WHY WORK WITH")}{" "}
              <span
                className="text-[#2D7CFF]"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}
              >{ct("illustration-section/prototype-design:3", "WEBNEX DESIGNS?")}</span>
            </HeadingTag>

            {/* Description */}
            <p className="advantages-description text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[560px] mb-6">{ct(
              "illustration-section/prototype-design:4",
              "When you choose Webnex Designs for your illustration project, you receive creative artwork that supports your brand and communicates your message clearly."
            )}</p>

            {/* Feature List */}
            <div className="space-y-4 lg:space-y-5 mb-6">
              {[
                {
                  title: ct("illustration-section/prototype-design:5", "Original Artwork:"),
                  desc: ct(
                    "illustration-section/prototype-design:6",
                    "Every illustration is created from scratch to give your business a unique and professional look."
                  ),
                },
                {
                  title: ct("illustration-section/prototype-design:7", "Multiple Illustration Styles:"),
                  desc: ct(
                    "illustration-section/prototype-design:8",
                    "We create digital, vector, character, editorial, and branding illustrations that match your project requirements."
                  ),
                },
                {
                  title: ct("illustration-section/prototype-design:9", "High-Quality Deliverables:"),
                  desc: ct(
                    "illustration-section/prototype-design:10",
                    "You receive high-resolution files that are ready for websites, social media, marketing materials, packaging, and printing."
                  ),
                },
                {
                  title: ct("illustration-section/prototype-design:11", "Business-Focused Designs:"),
                  desc: ct(
                    "illustration-section/prototype-design:12",
                    "Our illustrations are created to strengthen your brand identity, improve visual communication, and help your business stand out."
                  ),
                },
                {
                  title: ct(
                    "illustration-section/prototype-design:13",
                    "Reliable Illustration Services in the USA:"
                  ),
                  desc: ct(
                    "illustration-section/prototype-design:14",
                    "We work with startups, small businesses, and established brands, delivering professional illustration services in the USA with quality, consistency, and on-time delivery."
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
          </div>

          {/* RIGHT: Visual Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[600px] h-[400px] md:h-[500px]">
              <Image
                src={ct(
                  "illustration-section/prototype-design:15",
                  "/Website/WebnexDesignsillustration/48430c73-6521-4509.webp"
                )}
                alt={ct(
                  "illustration-section/prototype-design:16",
                  "Why Work with Webnex Designs?"
                )}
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
