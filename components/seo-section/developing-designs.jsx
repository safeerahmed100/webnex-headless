"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function DevelopingDesigns() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden seo-local-section"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center seo-local-grid">
          {/* LEFT: Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <Image
                src={ct(
                  "seo-section/developing-designs:1",
                  "/Website/WebnexDesignsSEOServices/Pngtre.png"
                )}
                alt={ct("seo-section/developing-designs:2", "Developing Designs That Work")}
                fill
                priority
                sizes="(min-width:1024px) 400px, 100vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* RIGHT: Text Content */}
          <div className="lg:col-span-6 min-w-0 order-2 lg:order-1">
            <HeadingTag
              ck="seo-section/developing-designs:3"
              tag="h2"
              className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              style={{
                fontFamily:
                  "Boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              {" "}
              <span className="text-[#2D7CFF]">{ct("seo-section/developing-designs:4", "SEO ")}</span>{" "}
              <span className="text-[#fff]">{ct("seo-section/developing-designs:5", "Services")}</span>
            </HeadingTag>

            {/* Description */}
            <p className="text-[#fff] text-[15px] md:text-[16px] leading-[26px] max-w-[560px] mb-6">{ct(
              "seo-section/developing-designs:6",
              "Webnex Designs provides SEO services in the USA for businesses across different industries. Services include local SEO, technical SEO, on-page SEO, off-page SEO, keyword research, content optimization, and website audits. Every SEO service is planned to improve website structure, content organization, and search engine performance."
            )}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
