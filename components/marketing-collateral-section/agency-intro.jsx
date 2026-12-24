"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function AgencyIntro() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400 }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20 justify-center items-center">
        {/* ===== 2-column grid ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 justify-center items-center">
          {/* LEFT: Headings + Copy */}

          <div className="lg:col-span-6 min-w-0">
            <HeadingTag
              ck="marketing-collateral-section/agency-intro:1"
              tag="h2"
              className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-2"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              {" "}{ct("marketing-collateral-section/agency-intro:2", "The reason why our")}{" "}
              <span
                className="text-[#2D7CFF]"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}
              >{ct("marketing-collateral-section/agency-intro:3", "logo design")}{" "}
              </span>
              <span
                className="text-[#fff]"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}
              >{ct("marketing-collateral-section/agency-intro:4", "services are")}{" "}
              </span>
              <span
                className="text-[#2D7CFF]"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}
              >{ct("marketing-collateral-section/agency-intro:5", "unique")}{" "}
              </span>
              {/* <span
                className="text-[#fff]"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}
              >
                Development?
              </span> */}
            </HeadingTag>

            {/* Description */}
            <div className="flex justify-center items-center">
              <p className="text-[#fff] text-[15px] md:text-[16px] leading-[26px] max-w-[560px] mb-8 text-center">{ct(
                "marketing-collateral-section/agency-intro:6",
                "The selection of the appropriate partner in logo design is very important."
              )}<br />{ct(
                "marketing-collateral-section/agency-intro:7",
                "That is why companies in all industries rely on Webnex Design:"
              )}</p>
            </div>
            {/* <span
              className="uppercase text-[24px] md:text-[28px] xl:text-[34px] "
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              Here's what sets us apart:
            </span> */}
            {/* Feature List */}

            <div className="grid grid-cols-2 space-y-3 mb-8 justify-space-around">
              <div
                className="flex flex-row gap-3 px-[5px]"
                style={{ marginBottom: "8px" }}
              >
                <div className="flex flex-wrap">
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
                <div className="flex flex-wrap">
                  <span
                    className="text-white text-[15px] md:text-[16px] font-semibold"
                    style={{ marginLeft: "5px", fontWeight: 800 }}
                  >{ct(
                    "marketing-collateral-section/agency-intro:8",
                    "Logo Design Services in the USA:"
                  )}<span
                      className="text-white text-[15px] md:text-[16px] font-semibold"
                      style={{ marginLeft: "5px", fontWeight: 400 }}
                    >{ct(
                      "marketing-collateral-section/agency-intro:9",
                      "Each business has its own story, and your logo must tell that. Our designers produce original ideas based on your values, audience, and objectives."
                    )}</span>
                  </span>
                </div>
              </div>
              <div
                className="flex flex-row gap-3 px-[5px]"
                style={{ marginBottom: "8px" }}
              >
                <div className="flex flex-wrap">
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
                <div className="flex flex-wrap">
                  <span
                    className="text-white text-[15px] md:text-[16px] font-semibold"
                    style={{ marginLeft: "5px", fontWeight: 800 }}
                  >{ct(
                    "marketing-collateral-section/agency-intro:10",
                    "Low-cost Logo Design Services:"
                  )}{" "}
                    <span
                      className="text-white text-[15px] md:text-[16px] font-semibold"
                      style={{ marginLeft: "5px", fontWeight: 400 }}
                    >{ct(
                      "marketing-collateral-section/agency-intro:11",
                      "Professional branding does not necessarily have to be costly. We offer innovative answers to the cost and quality equation."
                    )}</span>
                  </span>
                </div>
              </div>
              <div
                className="flex flex-row gap-3 px-[5px]"
                style={{ marginBottom: "8px" }}
              >
                <div className="flex flex-wrap">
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
                <div className="flex flex-wrap">
                  <span
                    className="text-white text-[15px] md:text-[16px] font-semibold"
                    style={{ marginLeft: "5px", fontWeight: 800 }}
                  >{ct(
                    "marketing-collateral-section/agency-intro:12",
                    "Best Professional Logo Design Services:"
                  )}<span
                      className="text-white text-[15px] md:text-[16px] font-semibold"
                      style={{ marginLeft: "5px", fontWeight: 400 }}
                    >{ct(
                      "marketing-collateral-section/agency-intro:13",
                      "We integrate strategy, design, and market research to provide logos that will initiate recognition and credibility."
                    )}</span>
                  </span>
                </div>
              </div>
              <div
                className="flex flex-row gap-3 px-[5px]"
                style={{ marginBottom: "8px" }}
              >
                <div className="flex flex-wrap">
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
                <div className="flex flex-wrap">
                  <span
                    className="text-white text-[15px] md:text-[16px] font-semibold"
                    style={{ marginLeft: "5px", fontWeight: 800 }}
                  >{ct(
                    "marketing-collateral-section/agency-intro:14",
                    "Online Logo Design Services:"
                  )}<span
                      className="text-white text-[15px] md:text-[16px] font-semibold"
                      style={{ marginLeft: "5px", fontWeight: 400 }}
                    >{ct(
                      "marketing-collateral-section/agency-intro:15",
                      "To those brands that have adopted a digital-first approach, motion-based logos add vitality and creativity to your brand."
                    )}</span>
                  </span>
                </div>
              </div>
              <div
                className="flex flex-row gap-3 px-[5px]"
                style={{ marginBottom: "8px" }}
              >
                <div className="flex flex-wrap">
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
                <div className="flex flex-wrap">
                  <span
                    className="text-white text-[15px] md:text-[16px] font-semibold"
                    style={{ marginLeft: "5px", fontWeight: 800 }}
                  >{ct(
                    "marketing-collateral-section/agency-intro:16",
                    "Online Logo Design Services:"
                  )}<span
                      className="text-white text-[15px] md:text-[16px] font-semibold"
                      style={{ marginLeft: "5px", fontWeight: 400 }}
                    >{ct(
                      "marketing-collateral-section/agency-intro:17",
                      "To those brands that have adopted a digital-first approach, motion-based logos add vitality and creativity to your brand."
                    )}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Example Text */}
            <div className="flex justify-center items-center w-full flex-wrap">
              <HeadingTag
                ck="marketing-collateral-section/agency-intro:18"
                tag="h6"
                className="text-[#fff] text-[15px] md:text-[18px] leading-[24px] max-w-[560px] font-semibold text-center"
                style={{
                  fontWeight: 400,
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}>{ct(
                "marketing-collateral-section/agency-intro:19",
                "Your logo design by Webnex Design isn’t merely a design; it’s an investment in brand equity."
              )}</HeadingTag>
            </div>
          </div>

          {/* RIGHT: Mobile Phone Mockups */}
          {/* <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[600px] h-[400px] md:h-[500px]">
              <Image
                src="/Website/WebnexDesignsillustration/Concept-Art-Low-Re1.webp"
                alt="Mobile App Design Mockups"
                fill
                priority
                sizes="(min-width:1024px) 600px, 100vw"
                className="object-contain"
              />
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
