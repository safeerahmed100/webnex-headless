"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function PrototypeDesign() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Image */}

          {/* RIGHT: Headings + Copy */}
          <div className="lg:col-span-6 min-w-0 order-2 lg:order-1 text-center">
            <HeadingTag
              ck="contact-us-section/prototype-design:1"
              tag="h2"
              className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              {/* <span className="text-[#fff]">Our </span>{" "} */}
              <span className="text-[#2D7CFF]">{ct("contact-us-section/prototype-design:2", "Work")}</span>{" "}
              <span className="text-[#fff]">{ct("contact-us-section/prototype-design:3", "with us ")}</span>{" "}
              {/* <span className="text-[#2D7CFF]">Webnex Designs</span>{" "} */}
            </HeadingTag>

            {/* Description */}
            {/* <p className="text-[#fff] text-[18px] md:text-[20px] leading-[26px] max-w-[560px] mb-6">
              Design is about leading consumers to purchase, not just graphics.
              Our e-commerce website design services are creative, responsive,
              and focused on conversion.
            </p> */}

            {/* BENEFITS INCLUDE Label */}
            <p
              className=" text-[18px] md:text-[20px]  mb-4"
              style={{
                fontFamily:
                  "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >{ct(
              "contact-us-section/prototype-design:4",
              "Whether you are at an initial or an advanced level of your profession, our team of creative professionals and innovative minds is on board with you. From brand discovery actions all the way to design implementation, we can be in the process to ensure that your brand is a long-lasting one."
            )}</p>
            <p
              className=" text-[18px] md:text-[20px]  mb-4"
              style={{
                fontFamily:
                  "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >{ct(
              "contact-us-section/prototype-design:5",
              "Webnex Designs today, and let it be the brand consulting agency that will make your business fly even higher."
            )}</p>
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
