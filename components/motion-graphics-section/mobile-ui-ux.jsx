"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function MobileUIUX() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Headings + Copy */}
          <div className="lg:col-span-6 min-w-0">
            <HeadingTag
              ck="motion-graphics-section/mobile-ui-ux:1"
              tag="h2"
              className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              {" "}
              {/* Types of Digital{" "} */}
              <span className="text-[#fff]">{ct("motion-graphics-section/mobile-ui-ux:2", " Why Choose ")}</span>
              <span className="text-[#2D7CFF]">{ct("motion-graphics-section/mobile-ui-ux:3", "Webnex Designs? ")}</span>
            </HeadingTag>

            {/* Description */}
            <p className="text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[560px] mb-6">{ct(
              "motion-graphics-section/mobile-ui-ux:4",
              "By selecting Webnex Designs, you are not merely purchasing design, but the strategy, creativity, and implementation that will yield results. Here's what sets us apart:"
            )}</p>

            {/* WE USE Label */}
            {/* <h3
              className="uppercase text-[18px] md:text-[20px] font-bold mb-4"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              WE USE:
            </h3> */}

            {/* Feature List */}
            <div className="space-y-3 mb-8">
              <div className="flex flex-row items-top ">
                <div className="flex flex-wrap">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginBottom: "18px" }}
                  >
                    <path
                      d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                      fill="#2D7CFF"
                    />
                  </svg>
                </div>
                <div className="flex flex-wrap items-top">
                  <span
                    className="text-white text-[18px] md:text-[20px]  font-semibold"
                    style={{ marginLeft: "5px", fontWeight: 800 }}
                  >{ct("motion-graphics-section/mobile-ui-ux:5", "Flexible solutions:")}<span
                      className="text-white text-[18px] md:text-[20px] font-semibold"
                      style={{ fontWeight: 400 }}
                    >{ct(
                      "motion-graphics-section/mobile-ui-ux:6",
                      "We tailor each piece of collateral to your requirements."
                    )}</span>
                  </span>
                </div>
              </div>
              <div
                className="flex flex-row  items-top gap-3"
                style={{ marginBottom: "8px" }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginBottom: "18px" }}
                >
                  <path
                    d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                    fill="#2D7CFF"
                  />
                </svg>
                <span
                  className="text-white text-[18px] md:text-[20px]  font-semibold"
                  style={{ marginLeft: "5px", fontWeight: 800 }}
                >{ct("motion-graphics-section/mobile-ui-ux:7", "Best in the creative world:")}<span
                    className="text-white text-[18px] md:text-[20px] font-semibold"
                    style={{ fontWeight: 400 }}
                  >{ct(
                    "motion-graphics-section/mobile-ui-ux:8",
                    "Our designers do not rely on templates; they come up with something new and original."
                  )}</span>
                </span>
              </div>
              <div
                className="flex  flex-row items-top gap-3"
                style={{ marginBottom: "8px" }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginBottom: "18px" }}
                >
                  <path
                    d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                    fill="#2D7CFF"
                  />
                </svg>
                <span
                  className="text-white text-[18px] md:text-[20px]  font-semibold"
                  style={{ marginLeft: "5px", fontWeight: 800 }}
                >{ct("motion-graphics-section/mobile-ui-ux:9", "Brand consistency:")}<span
                    className="text-white text-[18px] md:text-[20px] font-semibold"
                    style={{ fontWeight: 400 }}
                  >{ct(
                    "motion-graphics-section/mobile-ui-ux:10",
                    "We ensure that your brand voice and visuals are consistent across all platforms."
                  )}</span>
                </span>
              </div>
              <div
                className="flex flex-row items-top gap-3"
                style={{ marginBottom: "8px" }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginBottom: "18px" }}
                >
                  <path
                    d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                    fill="#2D7CFF"
                  />
                </svg>
                <span
                  className="text-white text-[18px] md:text-[20px]  font-semibold"
                  style={{ marginLeft: "5px", fontWeight: 800 }}
                >{ct("motion-graphics-section/mobile-ui-ux:11", "Results-oriented:")}<span
                    className="text-white text-[18px] md:text-[20px] font-semibold"
                    style={{ fontWeight: 400 }}
                  >{ct(
                    "motion-graphics-section/mobile-ui-ux:12",
                    "Each design is developed based on the ultimate objective – brand awareness, lead generation, or customer engagement."
                  )}</span>
                </span>
              </div>
              {/* <div
                className="flex flex-row  items-center gap-3"
                style={{ marginBottom: "8px" }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginBottom: "18px" }}
                >
                  <path
                    d="M15 7.5192L2.30026 14.7973C2.06766 14.9298 1.80388 14.9997 1.5353 15C1.26672 15.0003 1.00277 14.931 0.769856 14.7991C0.536945 14.6672 0.343248 14.4772 0.208142 14.2482C0.0730366 14.0192 0.00126065 13.7592 5.14136e-06 13.4942C-0.000695096 13.2303 0.0692375 12.9708 0.202735 12.742C0.336232 12.5132 0.528561 12.3232 0.760309 12.1912C1.59317 11.7112 2.28408 11.0244 2.76423 10.1992C3.24439 9.37391 3.49704 8.43896 3.49704 7.48743C3.49704 6.53589 3.24439 5.60095 2.76423 4.77569C2.28408 3.95043 1.59317 3.26363 0.760309 2.78368C0.528931 2.64968 0.337057 2.45835 0.203698 2.22868C0.0703378 1.99901 0.000124503 1.73895 4.61595e-06 1.47426C0.00678595 1.21201 0.0825776 0.95601 0.21994 0.731386C0.357301 0.506762 0.551507 0.321223 0.783502 0.193007C1.0155 0.0647916 1.2773 -0.00171285 1.54322 3.33111e-05C1.80913 0.00177948 2.07001 0.0717258 2.30026 0.202978L15 7.5192Z"
                    fill="#2D7CFF"
                  />
                </svg>
                <span
                  className="text-white text-[18px] md:text-[20px]  font-semibold"
                  style={{ marginLeft: "5px", fontWeight: 800 }}
                >
                  Hospitality:
                  <span
                    className="text-white text-[18px] md:text-[20px] font-semibold"
                    style={{ fontWeight: 400 }}
                  >
                    Elegant identities that place emphasis on service and
                    experience.
                  </span>
                </span>
              </div> */}
            </div>
          </div>

          {/* RIGHT: Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <Image
                src={ct(
                  "motion-graphics-section/mobile-ui-ux:13",
                  "/Website/WebnexDesignsMarketingCollateral/Group.webp"
                )}
                alt={ct("motion-graphics-section/mobile-ui-ux:14", "Mobile App UI/UX Design")}
                fill
                sizes="(min-width:1024px) 500px, 100vw"
                className="object-contain" />
            </div>
          </div>

          {/* <h3
            className=" leading-[1.5] tracking-[-0.9px] text-[15px] md:text-[18px] xl:text-[24px] mb-4"
            style={{
              fontFamily:
                "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            Regardless of industry, our team can make sure that your logo design
            services speak to your audience and help to solidify your
            positioning.
          </h3> */}
        </div>
      </div>
    </section>
  );
}
