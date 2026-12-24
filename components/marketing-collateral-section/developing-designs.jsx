"use client";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

export function DevelopingDesigns() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <MediaImage
                src={ct(
                  "marketing-collateral-section/developing-designs:1",
                  "/Website/WebnexDesignsAppDesignServices/354979522c01244af92ca7b0f9a57b24.mp4"
                )}
                alt={ct(
                  "marketing-collateral-section/developing-designs:2",
                  "Developing Designs That Work"
                )}
                fill
                sizes="(min-width:1024px) 400px, 100vw"
                className="object-contain" />
            </div>
          </div>

          {/* RIGHT: Text Content */}
          <div className="lg:col-span-6 min-w-0 order-2 lg:order-1">
            <HeadingTag
              ck="marketing-collateral-section/developing-designs:3"
              tag="h2"
              className="uppercase leading-[1.1] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              <span className="text-[#2D7CFF]">{ct("marketing-collateral-section/developing-designs:4", "DEVELOPING DESIGNS")}</span>
            </HeadingTag>
            <HeadingTag
              ck="marketing-collateral-section/developing-designs:5"
              tag="h2"
              className="uppercase leading-[1.1] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-6"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("marketing-collateral-section/developing-designs:6", "THAT WORK")}</HeadingTag>

            {/* Description */}
            <p className="text-[#D3D3D3] text-[15px] md:text-[16px] leading-[26px] max-w-[560px] mb-6">{ct(
              "marketing-collateral-section/developing-designs:7",
              "We are not just app designers, we are experience designers. Startups and global brands trust"
            )}{" "}
              <span className="text-white font-semibold">{ct("marketing-collateral-section/developing-designs:8", "Webnex Designs")}</span>{" "}{ct(
              "marketing-collateral-section/developing-designs:9",
              "to design apps that attract, retain, and convert users. We are user-focused, research-based, and growth-oriented."
            )}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
