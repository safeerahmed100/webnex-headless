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
              ck="illustration-section/projects:1"
              tag="h2"
              className="uppercase leading-[0.5] text-[40px] md:text-[64px] tracking-tight"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("illustration-section/projects:2", "ADVANTAGES OF HIRING")}</HeadingTag>
            <HeadingTag
              ck="illustration-section/projects:3"
              tag="h3"
              className="uppercase leading-[0.9] text-[40px] md:text-[64px] tracking-tight text-[#2D7CFF] mb-6 md:mb-8"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("illustration-section/projects:4", "WEBNEX DESIGNS")}</HeadingTag>

            {/* Bullet List */}
            <ul className="space-y-1.5 md:space-y-2 text-[16px] md:text-[18px] leading-[1.5]">
              {[
                ct(
                  "illustration-section/projects:5",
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
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 15 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                        fill="#2D7CFF"
                      />
                    </svg>
                  </div>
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
                  "illustration-section/projects:6",
                  "/Website/DigitalMarketingServices/1c05cc6bbebc3507f9969cf7abe4557a1.mp4"
                )}
                alt={ct("illustration-section/projects:7", "Digital glass sphere")}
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
