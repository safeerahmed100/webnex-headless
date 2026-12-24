"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function ResponsiveUIUX() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400 }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-[5rem] inner-container">
        {/* Heading Section - Centered */}
        <div className="text-center mb-12">
          <HeadingTag
            ck="app-design-section/responsive-ui-ux:1"
            tag="h2"
            className="main-title uppercase leading-[1.1] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
            style={{
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}>
            <span className="text-[#2D7CFF]">{ct("app-design-section/responsive-ui-ux:2", "RESPONSIVE UI/UX")}</span>{" "}
            <span className="text-white">{ct("app-design-section/responsive-ui-ux:3", "DESIGN SERVICES")}</span>
          </HeadingTag>

          {/* Description */}
          <p className="text-[#D3D3D3] text-[15px] md:text-[16px] leading-[26px] max-w-[900px] mx-auto">{ct(
            "app-design-section/responsive-ui-ux:4",
            "Responsive UI/UX design services in the USA with interfaces that adjust across smartphones, tablets, and different screen sizes. Every layout is designed to keep navigation, spacing, and visual elements consistent across all devices."
          )}</p>
        </div>

        {/* Single Centered Image */}
        <div className="flex justify-center items-center">
          <div className="relative w-full max-w-[1000px] h-[800px] md:h-[1000px] lg:h-[900px] responsive-image-container">
            <Image
              src={ct(
                "app-design-section/responsive-ui-ux:5",
                "/Website/WebnexDesignsAppDesignServices/original-2febba5ab18dd39abacb8c37d051a851-opt.webp"
              )}
              alt={ct(
                "app-design-section/responsive-ui-ux:6",
                "Responsive UI/UX Design Services"
              )}
              fill
              sizes="(min-width:1024px) 1000px, 100vw"
              className="object-contain" />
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
            padding-left: 24px !important;
            padding-right: 24px !important;
          }
          :global(.inner-container > .text-center) {
            margin-bottom: 0.5rem !important;
          }
          .main-title {
            font-size: 32px !important;
            line-height: 1.2 !important;
          }
          .responsive-image-container {
            height: 300px !important;
          }
        }
      `}</style>
    </section>
  );
}
