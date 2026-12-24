"use client";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

export function Features() {
  const ct = useCt();
  return (
    <section className="relative min-h-[80vh] text-white overflow-hidden">
      {/* Background GIF */}
      <div className="absolute inset-0 w-full h-full z-0">
        <MediaImage
          src={ct(
            "contact-us-section/features:1",
            "/Website/DigitalMarketingServices/d8e6eb6b345ada088e2448947c483ab41.mp4"
          )}
          alt={ct("contact-us-section/features:2", "Digital Marketing Background")}
          fill
          unoptimized
          className="object-cover object-center w-full h-full"
          sizes="100vw"
          style={{ objectFit: "cover" }} />
      </div>

      {/* Dark overlay - Multiple layers for better coverage */}
      <div className="absolute inset-0 w-full h-full bg-black/80 z-[5]" />
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/80 via-black/60 to-black/80 z-[6]" />
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-black/40 via-transparent to-black/40 z-[7]" />

      {/* Decorative gradient ribbons */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-24 h-[520px] md:h-[560px] lg:h-[620px] rotate-[-8deg] z-20"
      >
        <div className="absolute -inset-x-10 inset-y-0 bg-gradient-to-r from-[#6b2cff]/10 via-[#8a47ff]/18 to-transparent blur-2xl" />
        <div className="absolute -inset-x-20 inset-y-10 bg-[radial-gradient(70%_120%_at_20%_50%,rgba(138,71,255,0.25),transparent_60%),radial-gradient(60%_120%_at_70%_40%,rgba(42,209,255,0.18),transparent_60%)] blur-3xl" />
      </div>

      {/* Foreground content */}
      <div className="relative z-30 mx-auto max-w-[1250px] px-6 md:px-10 lg:px-12 pt-24 md:pt-28 pb-24 md:pb-28">
        <header className="text-center mb-10 md:mb-14">
          {/* <p
            className="uppercase text-[38px] md:text-[58px] leading-[1] tracking-tight"
            style={{
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            OUR
          </p> */}
          <p
            className="uppercase text-[38px] md:text-[58px] leading-[1] tracking-tight text-[#2D7CFF]"
            style={{
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            <span className="text-[white]">{ct("contact-us-section/features:3", "Our ")}</span>
            <span className="text-[#2D7CFF]">{ct("contact-us-section/features:4", " Application Development ")}</span>
            <span className="text-[white]">{ct("contact-us-section/features:5", "Services")}</span>
          </p>
          {/* <p
            // className="uppercase text-[38px] md:text-[58px] leading-[1] tracking-tight"
            className="text-center max-w-[800px] mx-auto"
            style={{
              fontFamily: "sans-serif",
            }}
          >
            At Webnex Designs , we offer extensive web development
            solutions USA based on industry and requirements.
          </p> */}
        </header>

        <div className="space-y-10 md:space-y-12">
          <section>
            <HeadingTag
              ck="contact-us-section/features:6"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("contact-us-section/features:7", "iOS Mobile App Development")}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "contact-us-section/features:8",
              "Our apps are designed and released in high quality, run perfectly on all Apple devices, and ensure that your users have a smooth experience."
            )}</p>
          </section>

          <section>
            <HeadingTag
              ck="contact-us-section/features:9"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("contact-us-section/features:10", "Android App Development")}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "contact-us-section/features:11",
              "Being one of the top Android mobile app development firms in Orlando, we provide secure, reliable, and scalable applications aimed at capturing audiences and improving performance."
            )}</p>
          </section>

          <section>
            <HeadingTag
              ck="contact-us-section/features:12"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("contact-us-section/features:13", "Cross-Platform Development")}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "contact-us-section/features:14",
              "Extend your presence using cross-platform solutions that deliver a consistent experience on both iOS and Android while saving time and costs."
            )}</p>
          </section>

          <section>
            <HeadingTag
              ck="contact-us-section/features:15"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("contact-us-section/features:16", "Enterprise Mobile Apps")}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "contact-us-section/features:17",
              "Our talent lies in streamlining workflows and improving customer interaction and productivity with enterprise-scale applications for organizations."
            )}</p>
          </section>

          <section>
            <HeadingTag
              ck="contact-us-section/features:18"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("contact-us-section/features:19", "UI/UX Design for Apps")}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "contact-us-section/features:20",
              "Our design team creates user-friendly interfaces and easy navigation to give your users a pleasant and interactive experience."
            )}</p>
          </section>
          {/* <section>
            <h3
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              Visual Content Creation Services
            </h3>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">
              We don’t stop at animation. Our visual content creation services
              take care of everything from infographics to branded social
              content so that your message can be consistent across platforms.
            </p>
          </section> */}
        </div>
      </div>
    </section>
  );
}
