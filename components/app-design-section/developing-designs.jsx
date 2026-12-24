"use client";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

export function DevelopingDesigns() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400 }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-[5rem] inner-container">
        {/* ===== 2-column grid ===== */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center main-grid">
          {/* LEFT: Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start order-1">
            <div className="relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <MediaImage
                src={ct(
                  "app-design-section/developing-designs:1",
                  "/Website/WebnexDesignsAppDesignServices/354979522c01244af92ca7b0f9a57b24.mp4"
                )}
                alt={ct("app-design-section/developing-designs:2", "Developing Designs That Work")}
                fill
                sizes="(min-width:1024px) 400px, 100vw"
                className="object-contain" />
            </div>
          </div>

          {/* RIGHT: Text Content */}
          <div className="lg:col-span-6 min-w-0 main-content order-2">
            <HeadingTag
              ck="app-design-section/developing-designs:3"
              tag="h2"
              className="uppercase leading-[1.1] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              <span className="text-[#2D7CFF]">{ct("app-design-section/developing-designs:4", "Mobile App Design")}</span>{ct("app-design-section/developing-designs:5", " by Webnex Designs")}</HeadingTag>

            {/* Description */}
            <p className="text-[#fff] text-[15px] md:text-[16px] leading-[26px] max-w-[560px] mb-6">{ct(
              "app-design-section/developing-designs:6",
              "Webnex Designs provides mobile app design services in the USA for businesses, startups, and custom digital products. Every project follows a clear design process with attention to layout, navigation, functionality, and visual consistency. From the first screen to the final design, each mobile app is created to match the purpose of the project while maintaining a simple and organized user experience."
            )}</p>
          </div>
        </div>
      </div>
      <style jsx>{`
        @media (max-width: 767px) {
          section {
            margin-top: 0 !important;
          }
          .inner-container {
            padding-top: 0.5rem !important;
            padding-bottom: 0.5rem !important;
          }
          .main-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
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
          :global(.main-grid > div:first-child .relative) {
            height: 200px !important;
          }
        }
      `}</style>
    </section>
  );
}
