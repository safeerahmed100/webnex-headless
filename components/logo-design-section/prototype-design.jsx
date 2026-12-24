"use client";
import Image from "next/image";
import { motion } from "framer-motion";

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
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 min-w-0 main-content"
          >
            <HeadingTag
              ck="logo-design-section/prototype-design:1"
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
              >{ct("logo-design-section/prototype-design:2", "LOGO DESIGN")}</span>{" "}{ct("logo-design-section/prototype-design:3", "PLANS")}</HeadingTag>

            {/* Description */}
            <p className="advantages-description text-[#fff] text-[18px] md:text-[20px] leading-[28px] max-w-[560px] mb-6">{ct(
              "logo-design-section/prototype-design:4",
              "Webnex Designs offers flexible logo design plans based on your brand requirements and project needs. Our pricing options are structured to provide businesses with professional logo design solutions that match their goals, style preferences, and branding needs."
            )}</p>

            <p className="text-[#fff] text-[18px] md:text-[20px] leading-[28px] max-w-[560px]">{ct(
              "logo-design-section/prototype-design:5",
              "Each plan can include different design requirements such as concept development, revisions, logo formats, and brand applications."
            )}</p>
          </motion.div>

          {/* RIGHT: Visual Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="group relative w-full max-w-[600px] h-[400px] md:h-[500px]">
              <Image
                src={ct(
                  "logo-design-section/prototype-design:6",
                  "/Website/WebnexDesignsLogoDesignService/pensive-brunette-woman-shirt-sitting-floor-with-laptop-computer-looking-up-gra.webp"
                )}
                alt={ct("logo-design-section/prototype-design:7", "Logo Design Plans")}
                fill
                sizes="(min-width:1024px) 600px, 100vw"
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-105 hover:scale-105" />
            </div>
          </motion.div>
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
