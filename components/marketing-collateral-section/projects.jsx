"use client";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

export function Projects() {
  const ct = useCt();
  return (
    // Added mt-32 for visible top gap
    <section className="bg-black text-white overflow-hidden mt-[100px] md:mt-[44px]">
      <div className="mx-auto max-w-[1250px] px-6 md:px-10 lg:px-12 pt-20 md:pt-24 pb-20 md:pb-24">
        {/* GRID CONTAINER */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Text Section */}
          <div className="lg:col-span-7">
            <HeadingTag
              ck="marketing-collateral-section/projects:1"
              tag="h2"
              className="uppercase leading-[0.5] text-[40px] md:text-[64px] tracking-tight"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("marketing-collateral-section/projects:2", "ADVANTAGES OF HIRING")}</HeadingTag>
            <HeadingTag
              ck="marketing-collateral-section/projects:3"
              tag="h3"
              className="uppercase leading-[0.9] text-[40px] md:text-[64px] tracking-tight text-[#2D7CFF] mb-6 md:mb-8"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("marketing-collateral-section/projects:4", "WEBNEX DESIGNS")}</HeadingTag>

            {/* Bullet List */}
            <ul className="space-y-1.5 md:space-y-2 text-[16px] md:text-[18px] leading-[1.5]">
              {[
                ct(
                  "marketing-collateral-section/projects:5",
                  "Hire a trusted online marketing professional who knows your business."
                ),
                "Get access to the most optimal digital marketing services to suit your objectives.",
                "Save money on affordable online marketing solutions.",
                "Increase your reach through niche digital marketing solutions in the USA.",
                "Create a better brand identity through full digital marketing and branding services.",
                "Increase engagement by using an established firm to market on social media.",
                "Collaborate with one of the top content marketing agencies in the USA.",
                "Make it easy to hire a digital marketer when you are ready.",
              ].map((text, i) => (
                <li key={i} className="flex items-baseline gap-2.5 md:gap-3">
                  {/* Chevron Icon */}
                  <svg
                    className="relative top-[0.08em] w-[1em] h-[1em] text-[#2D7CFF] flex-none"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                  <span
                    className="text-white"
                    style={{
                      fontWeight: 900,
                      letterSpacing: "-0.001em",
                    }}
                  >
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: Image Section */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[520px] aspect-[16/12] md:aspect-[16/11] rounded-xl overflow-hidden bg-[#070b14]">
              <MediaImage
                src={ct(
                  "marketing-collateral-section/projects:6",
                  "/Website/DigitalMarketingServices/1c05cc6bbebc3507f9969cf7abe4557a1.mp4"
                )}
                alt={ct("marketing-collateral-section/projects:7", "Digital glass sphere")}
                fill
                unoptimized
                className="object-cover md:object-contain"
                sizes="(min-width:1024px) 520px, 100vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
