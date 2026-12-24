"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function PrototypeDesign() {
  const ct = useCt();
  return (
    <section
      className="about-us-mission-section bg-black text-white overflow-hidden"
      style={{ fontWeight: 400 }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-20 lg:py-28">
        {/* ===== Stack on mobile, Side-by-side on md+ ===== */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-12">
          {/* Image - shows first on mobile and first on lg+ */}
          <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-1">
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[450px]">
              <Image
                src={ct(
                  "about-us-section/prototype-design:1",
                  "/Website/WebnexDesignsAboutUs/dart-board-3d-icon.webp"
                )}
                alt={ct("about-us-section/prototype-design:2", "Prototype Design")}
                fill
                sizes="(min-width:1024px) 500px, 100vw"
                className="object-contain" />
            </div>
          </div>
          {/* Text - shows second on mobile, second on lg+ */}
          <div className="w-full lg:w-1/2 min-w-0 order-2 lg:order-2">
            <HeadingTag
              ck="about-us-section/prototype-design:3"
              tag="h2"
              // className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              className="about-us-section-title"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              <span className="text-[#fff]">{ct("about-us-section/prototype-design:4", "Our ")}</span>{" "}
              <span className="text-[#2D7CFF]">{ct("about-us-section/prototype-design:5", "Mission &")}</span>{" "}
              <span className="text-[#fff]">{ct("about-us-section/prototype-design:6", "Core ")}</span>{" "}
              <span className="text-[#2D7CFF]">{ct("about-us-section/prototype-design:7", "Values")}</span>{" "}
            </HeadingTag>

            {/* Description */}
            {/* <p className="text-[#fff] text-[18px] md:text-[20px] leading-[26px] max-w-[560px] mb-6">
              Design is about leading consumers to purchase, not just graphics.
              Our e-commerce website design services are creative, responsive,
              and focused on conversion.
            </p> */}

            {/* BENEFITS INCLUDE Label */}
            <p
              className="text-[#fff] text-[16px] md:text-[18px] leading-[1.65] mb-6"
              style={{
                fontFamily:
                  "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >{ct("about-us-section/prototype-design:8", "At")}{" "}
              <span style={{ color: "#2D7CFF", fontWeight: "700" }}>{ct("about-us-section/prototype-design:9", "Webnex Designs")}</span>{ct(
              "about-us-section/prototype-design:10",
              ", every project starts with simple ideas, clear design, and careful attention to detail. These values are part of the brand and guide every stage of the creative process."
            )}</p>

            <div className="space-y-6 mt-8">
              <div>
                <HeadingTag
                  ck="about-us-section/prototype-design:11"
                  tag="h4"
                  style={{
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontSize: "20px",
                    color: "#2D7CFF",
                    fontWeight: "700",
                    marginBottom: "4px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}>{ct("about-us-section/prototype-design:12", "Creativity")}</HeadingTag>
                <p
                  style={{
                    fontFamily:
                      "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                    fontSize: "15px",
                    // color: "rgba(255, 255, 255, 0.7)",
                    lineHeight: "1.6",
                    margin: 0,
                  }}
                >{ct(
                  "about-us-section/prototype-design:13",
                  "Original ideas and designs created for every brand."
                )}</p>
              </div>

              <div>
                <HeadingTag
                  ck="about-us-section/prototype-design:14"
                  tag="h4"
                  style={{
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontSize: "20px",
                    color: "#2D7CFF",
                    fontWeight: "700",
                    marginBottom: "4px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}>{ct("about-us-section/prototype-design:15", "Quality")}</HeadingTag>
                <p
                  style={{
                    fontFamily:
                      "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                    fontSize: "15px",
                    // color: "rgba(255, 255, 255, 0.7)",
                    lineHeight: "1.6",
                    margin: 0,
                  }}
                >{ct(
                  "about-us-section/prototype-design:16",
                  "Careful work with consistency in every project."
                )}</p>
              </div>

              <div>
                <HeadingTag
                  ck="about-us-section/prototype-design:17"
                  tag="h4"
                  style={{
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontSize: "20px",
                    color: "#2D7CFF",
                    fontWeight: "700",
                    marginBottom: "4px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}>{ct("about-us-section/prototype-design:18", "Commitment")}</HeadingTag>
                <p
                  style={{
                    fontFamily:
                      "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                    fontSize: "15px",
                    // color: "rgba(255, 255, 255, 0.7)",
                    lineHeight: "1.6",
                    margin: 0,
                  }}
                >{ct(
                  "about-us-section/prototype-design:19",
                  "Clear communication, respect for every project, and attention from start to finish."
                )}</p>
              </div>
            </div>
            {/* <h3
              className=" text-[18px] md:text-[20px]  mb-4"
              style={{
                fontFamily:
                  "boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              This is why our merchandise design services are reliable and
              outcome-oriented:
            </h3> */}

            {/* Feature List */}

            {/* <p
              className="text-[#fff] text-[18px] md:text-[20px] leading-[26px] max-w-[560px] mb-6 "
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              We streamline SEO, make it powerful, and put it in line with
              long-term development.
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
}
