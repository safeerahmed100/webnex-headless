"use client";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

export function AndroidDesign() {
  const ct = useCt();
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Image */}

          {/* RIGHT: Headings + Copy */}
          <div className="lg:col-span-6 min-w-0 order-2 lg:order-1">
            <HeadingTag
              ck="contact-us-section/android-design:1"
              tag="h2"
              className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-6"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>
              <span className="text-[#fff]">{ct("contact-us-section/android-design:2", " Where")}</span>
              <span className="text-[#2D7CFF]">{ct("contact-us-section/android-design:3", " We Work ")}</span>{" "}
            </HeadingTag>

            {/* Description */}
            <p className="text-[#D3D3D3] text-[15px] md:text-[16px] leading-[26px] max-w-[560px] mb-6">{ct(
              "contact-us-section/android-design:4",
              "We are represented throughout the important areas in the USA:"
            )}</p>

            {/* WE ENSURE Label */}
            {/* <h3
              className="uppercase text-[18px] md:text-[20px] font-bold mb-4"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              Some of the industries that we have been able to work with
              include:
            </h3> */}

            {/* Feature List */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center " style={{ padding: "8px" }}>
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
                  "contact-us-section/android-design:5",
                  "Mobile application development Dallas, TX"
                )}{/* <span
                        className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                        style={{ marginLeft: "5px", fontWeight: 400 }}
                      >
                        Tell us what you want, and we will prepare design
                        drafts.
                      </span> */}
                </span>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ padding: "8px" }}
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
                >{ct("contact-us-section/android-design:6", "Mobile app development Atlanta")}{/* <span
                        className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                        style={{ marginLeft: "5px", fontWeight: 400 }}
                      >
                        The designs are refined to fit your brand.
                      </span> */}
                </span>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ padding: "8px" }}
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
                >{ct("contact-us-section/android-design:7", "Mobile app development in Austin")}{/* <span
                        className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                        style={{ marginLeft: "5px", fontWeight: 400 }}
                      >
                        We produce your merchandise using high-quality
                        materials.
                      </span> */}
                </span>
              </div>

              <div
                className="flex items-center gap-3"
                style={{ padding: "8px" }}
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
                  "contact-us-section/android-design:8",
                  "Mobile application development in San Francisco"
                )}{/* <span
                        className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                        style={{ marginLeft: "5px", fontWeight: 400 }}
                      >
                        On-time delivery of finished, high-quality products.
                      </span> */}
                </span>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ padding: "8px" }}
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
                  "contact-us-section/android-design:9",
                  "Mobile app development company in Houston"
                )}{/* <span
                        className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                        style={{ marginLeft: "5px", fontWeight: 400 }}
                      >
                        On-time delivery of finished, high-quality products.
                      </span> */}
                </span>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ padding: "8px" }}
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
                  "contact-us-section/android-design:10",
                  "Mobile app development in New Jersey"
                )}{/* <span
                        className="text-white text-[18px] md:text-[20px] leading-[24px] font-semibold"
                        style={{ marginLeft: "5px", fontWeight: 400 }}
                      >
                        On-time delivery of finished, high-quality products.
                      </span> */}
                </span>
              </div>

              <p
                className=" leading-[1.5] tracking-[-0.9px] text-[15px] md:text-[18px] xl:text-[24px] mb-4"
                style={{
                  fontFamily:
                    "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                }}
              >{ct(
                "contact-us-section/android-design:11",
                "Whatever the location, our developers are willing to create impact through apps."
              )}</p>
            </div>
          </div>
          <div className="lg:col-span-6 flex justify-center lg:justify-start order-1 lg:order-2">
            <div className="relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <MediaImage
                src={ct(
                  "contact-us-section/android-design:12",
                  "/Website/WebnexDesignsAppDevelopment/c523a1f7ee3d1b.mp4"
                )}
                alt={ct("contact-us-section/android-design:13", "Android App Design")}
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
