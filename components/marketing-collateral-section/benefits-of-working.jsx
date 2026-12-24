"use client";
import Image from "next/image";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function BenefitsOfWorking() {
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
              ck="marketing-collateral-section/benefits-of-working:1"
              tag="h2"
              className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px]"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              {" "}{ct(
              "marketing-collateral-section/benefits-of-working:2",
              "Benefits of Working with"
            )}{" "}
              <span className="text-[#2D7CFF]">{ct("marketing-collateral-section/benefits-of-working:3", "Webnex Design ")}</span>{" "}
            </HeadingTag>

            {/* Description */}
            <p className="text-[#fff] text-[18px] md:text-[20px]  max-w-[560px] ">{ct(
              "marketing-collateral-section/benefits-of-working:4",
              "Working with Webnex Design has several advantages. Choosing us means getting a partner devoted to your success. Our advantages are:"
            )}</p>
            {/* <span
              className="uppercase text-[24px] md:text-[28px] xl:text-[34px] "
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              Business assistance is given by us:
            </span> */}

            {/* OUR DESIGNS ARE IDEAL FOR Label */}

            {/* Feature List */}
            <div className="space-y-3 mb-8">
              <div
                className="flex items-center gap-3"
                style={{ marginBottom: "8px" }}
              >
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
                <span
                  className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                  style={{ marginLeft: "5px", fontWeight: 800 }}
                >{ct(
                  "marketing-collateral-section/benefits-of-working:5",
                  "Higher Conversions: Sales-driven designs and functions."
                )}</span>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ marginBottom: "8px" }}
              >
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
                <span
                  className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                  style={{ marginLeft: "5px", fontWeight: 800 }}
                >{ct(
                  "marketing-collateral-section/benefits-of-working:6",
                  "Stronger branding: a professional online presence."
                )}</span>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ marginBottom: "8px" }}
              >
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
                <span
                  className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                  style={{ marginLeft: "5px", fontWeight: 800 }}
                >{ct(
                  "marketing-collateral-section/benefits-of-working:7",
                  "Swift, responsive, and intuitive interfaces define smooth user experience."
                )}</span>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ marginBottom: "8px" }}
              >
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
                <span
                  className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                  style={{ marginLeft: "5px", fontWeight: 800 }}
                >{ct(
                  "marketing-collateral-section/benefits-of-working:8",
                  "Sustained Support: post-launch upkeep and releases."
                )}</span>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ marginBottom: "8px" }}
              >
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
                <span
                  className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                  style={{ marginLeft: "5px", fontWeight: 800 }}
                >{ct(
                  "marketing-collateral-section/benefits-of-working:9",
                  "Scalable solutions that develop along with your company are known as future-ready platforms."
                )}</span>
              </div>
            </div>
            {/* <p
              className="text-[#fff] text-[18px] md:text-[20px] leading-[26px] max-w-[560px] mb-6"
              // style={{ fontFamily: "boldonse , sans-serif", fontWeight: 400 }}
            >
              Should you require continuing assistance or need to hire Shopify
              developers, we will make sure your store is created for expansion.
            </p> */}
          </div>

          {/* RIGHT: Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <Image
                src={ct(
                  "marketing-collateral-section/benefits-of-working:10",
                  "/Website/WebnexDesignsE-Commerce/ff1b460e-0be0-4754-a059-fbb4f55964e7.webp"
                )}
                alt={ct(
                  "marketing-collateral-section/benefits-of-working:11",
                  "Custom UI/UX Design"
                )}
                fill
                sizes="(min-width:1024px) 500px, 100vw"
                className="object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
