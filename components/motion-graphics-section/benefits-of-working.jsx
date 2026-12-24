"use client";
import Image from "next/image";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

export function BenefitsOfWorking() {
  const ct = useCt();
  const points__d = [
    {
      label: ct("motion-graphics-section/benefits-of-working:12", "E-Commerce"),
      text: ct(
        "motion-graphics-section/benefits-of-working:13",
        "Product videos and promotional animations that help showcase products and increase sales."
      ),
    },
    {
      label: ct("motion-graphics-section/benefits-of-working:14", "Healthcare"),
      text: ct(
        "motion-graphics-section/benefits-of-working:15",
        "Clear and professional animations that explain services, treatments, and medical information."
      ),
    },
    {
      label: ct("motion-graphics-section/benefits-of-working:16", "Technology"),
      text: ct(
        "motion-graphics-section/benefits-of-working:17",
        "Motion graphics that simplify technical concepts, software, and digital solutions."
      ),
    },
    {
      label: ct("motion-graphics-section/benefits-of-working:18", "Education"),
      text: ct(
        "motion-graphics-section/benefits-of-working:19",
        "Interactive animations for online learning, training programs, and educational content."
      ),
    },
    {
      label: ct("motion-graphics-section/benefits-of-working:20", "Real Estate"),
      text: ct(
        "motion-graphics-section/benefits-of-working:21",
        "Property videos and promotional animations that highlight listings and attract buyers."
      ),
    },
  ];

  const points = useContentList("motion-graphics-section/benefits-of-working:1", points__d);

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
              ck="motion-graphics-section/benefits-of-working:2"
              tag="h2"
              className="uppercase text-[36px] md:text-[52px] xl:text-[64px] mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("motion-graphics-section/benefits-of-working:3", "INDUSTRIES")}{" "}
              <span
                className="text-[#2D7CFF]"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}
              >{ct("motion-graphics-section/benefits-of-working:4", "WE SERVE")}</span>
            </HeadingTag>

            {/* Description */}
            <p className="advantages-description text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[560px] mb-6">{ct(
              "motion-graphics-section/benefits-of-working:5",
              "At Webnex Designs, we create motion graphics that match the needs of different industries and business goals."
            )}</p>

            <p className="text-[#fff] text-[18px] md:text-[20px] leading-[24px] mb-4 font-semibold">{ct(
              "motion-graphics-section/benefits-of-working:6",
              "We work with businesses in:"
            )}</p>

            {/* Feature List */}
            <div className="space-y-6 lg:space-y-8">
              {points.map((pt, idx) => (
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
                    <span style={{ color: "#2D7CFF", fontWeight: 800 }}>
                      {pt.label}:
                    </span>{" "}
                    {pt.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Note */}
            <p className="advantages-description text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[560px] mt-6">{ct("motion-graphics-section/benefits-of-working:7", "Our")}{" "}
              <span style={{ color: "#2D7CFF", fontWeight: 800 }}>{ct(
                "motion-graphics-section/benefits-of-working:8",
                "motion graphics services in the USA"
              )}</span>{" "}{ct(
              "motion-graphics-section/benefits-of-working:9",
              "are designed to help businesses communicate their message through engaging and professional visual content."
            )}</p>
          </div>

          {/* RIGHT: Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <Image
                src={ct(
                  "motion-graphics-section/benefits-of-working:10",
                  "/Website/WebnexDesignsMotionGraphicsServices/1891ab36-6d5b-4cda-8304-15fb48ea.webp"
                )}
                alt={ct("motion-graphics-section/benefits-of-working:11", "Industries We Serve")}
                fill
                sizes="(min-width:1024px) 500px, 100vw"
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
