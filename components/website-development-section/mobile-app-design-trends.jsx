"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function MobileAppDesignTrends() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
          {/* ===== 2-column grid ===== */}
          <div className="grid grid-cols-3 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT: Image */}
            <div className="lg:col-span-6 min-w-0 order-1">
              <HeadingTag
                ck="website-development-section/mobile-app-design-trends:1"
                tag="h2"
                className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}>
                {" "}
                <span className="text-[#2D7CFF]">{ct("website-development-section/mobile-app-design-trends:2", "Best SEO ")}</span>{" "}
                <span className="text-[#fff]">{ct("website-development-section/mobile-app-design-trends:3", "Services in")}</span>{" "}
                <span className="text-[#2D7CFF]">{ct("website-development-section/mobile-app-design-trends:4", " USA ")}</span>{" "}
              </HeadingTag>

              {/* Description */}
              <p className="text-[#D3D3D3] text-[15px] md:text-[16px] leading-[26px] max-w-[560px] mb-6">{ct(
                "website-development-section/mobile-app-design-trends:5",
                "Being a reputable provider of the best SEO services in USA, we know how to flourish in competitive markets. No matter what you sell on the Internet or what local service business you operate, our team uses the latest strategies to ensure your sustainable growth."
              )}</p>
            </div>
            <div className="hidden-sm:block lg:block lg:col-span-1 h-[200px] mx-auto bg-[white] w-[1px] order-2" />
            {/* RIGHT: Text Content */}
            <div className="lg:col-span-6 min-w-0 order-3">
              <HeadingTag
                ck="website-development-section/mobile-app-design-trends:6"
                tag="h2"
                className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}>
                {" "}
                <span className="text-[#2D7CFF]">{ct(
                  "website-development-section/mobile-app-design-trends:7",
                  "Affordable SEO "
                )}</span>{" "}
                <span className="text-[#fff]">{ct("website-development-section/mobile-app-design-trends:8", "Services in")}</span>{" "}
                <span className="text-[#2D7CFF]">{ct("website-development-section/mobile-app-design-trends:9", " USA ")}</span>{" "}
              </HeadingTag>

              {/* Description */}
              <p className="text-[#D3D3D3] text-[15px] md:text-[16px] leading-[26px] max-w-[560px] mb-6">{ct(
                "website-development-section/mobile-app-design-trends:10",
                "The cost of quality SEO does not necessarily have to be very high. That’s why our affordable SEO services in USA strike a balance between performance and budget; we provide a measurable ROI without wasting money."
              )}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
