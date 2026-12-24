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
            "illustration-section/features:1",
            "/Website/DigitalMarketingServices/d8e6eb6b345ada088e2448947c483ab41.mp4"
          )}
          alt={ct("illustration-section/features:2", "Digital Marketing Background")}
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
            <span className="text-[white]">{ct("illustration-section/features:3", "OUR")}</span>{ct("illustration-section/features:4", " COPYWRITING")}{" "}
            <span className="text-[white]">{ct("illustration-section/features:5", "SERVICES")}</span>
          </p>
          <p
            // className="uppercase text-[38px] md:text-[58px] leading-[1] tracking-tight"
            style={{
              fontFamily: "sans-serif",
            }}
          >{ct(
            "illustration-section/features:6",
            "We provide the complete scope of professional copywriting services according to your business requirements:"
          )}</p>
        </header>

        <div className="space-y-10 md:space-y-12">
          <section>
            <HeadingTag
              ck="illustration-section/features:7"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("illustration-section/features:8", "Website Copies")}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "illustration-section/features:9",
              "Customers usually start by having the impression of your brand through your site. Our most effective website copywriting services make sure we create a strong impression. Whether it is on homepages or landing pages, we provide content that conveys your value, highlights your strengths, and calls for action."
            )}</p>
          </section>

          <section>
            <HeadingTag
              ck="illustration-section/features:10"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("illustration-section/features:11", "SEO Copywriting Service")}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "illustration-section/features:12",
              "It is difficult to rank on Google, but the appropriate words can make it happen. Our SEO copywriting service incorporates keywords into your content. We design streamlined copy that can be understood by search engines but also makes it interesting and enjoyable for readers."
            )}</p>
          </section>

          <section>
            <HeadingTag
              ck="illustration-section/features:13"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("illustration-section/features:14", "Blog & Article Writing")}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "illustration-section/features:15",
              "Our best content writing services specialize in blog and article writing. Blog and article writing introduce and educate your target market."
            )}</p>
          </section>

          <section>
            <HeadingTag
              ck="illustration-section/features:16"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("illustration-section/features:17", "Sales & Marketing")}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "illustration-section/features:18",
              "In need of advertisements, e-mails, or product descriptions? We provide succinct, convincing, and action-oriented sales copy. All lines are designed to ensure that readers click, purchase, or subscribe."
            )}</p>
          </section>

          <section>
            <HeadingTag
              ck="illustration-section/features:19"
              tag="h3"
              className="text-[22px] md:text-[26px] font-bold mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct(
              "illustration-section/features:20",
              "Cheap Internet Content Writing Company USA"
            )}</HeadingTag>
            <p className="text-[#E7E7E7] text-[15.5px] md:text-[16.5px] leading-[28px] md:leading-[30px] max-w-[1050px]">{ct(
              "illustration-section/features:21",
              "Copy does not have to be high-quality and overpriced. Our cheap content writing services in the USA are professional and within your budget—without affecting quality."
            )}</p>
          </section>
        </div>
      </div>
    </section>
  );
}
