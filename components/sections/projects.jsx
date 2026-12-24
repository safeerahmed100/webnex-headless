"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { HeadingTag, useCt } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const projects = [
  {
    src: "/Images/0a9f5b80bf65f680315638ff8c85607b-ezgif.mp4",
    alt: "Project 1 - Mobile App Design",
    width: 628,
    height: 498,
  },
  {
    src: "/Images/original-73a7611169b84477d1028ab65347fd08-ezgif 1.mp4",
    alt: "Project 2 - Chat Application",
    width: 626,
    height: 498,
  },
  {
    src: "/Images/image_processing20210212-10212-3ez1a3.mp4",
    alt: "Project 3 - E-commerce Platform",
    width: 414,
    height: 377,
  },
  {
    src: "/Images/5470dc8892d35b47e56022b8ab8f5b70-ezgif2.mp4",
    alt: "Project 4 - Mobile Shopping App",
    width: 414,
    height: 377,
  },
  {
    src: "/Images/2dbeec6888651fb932d47f4f43a5cd4459f9249b.gif.mp4",
    alt: "Project 5 - Dashboard Design",
    width: 414,
    height: 374,
  },
  {
    src: "/Images/0e8a821e1af158a376e6dda473de56d124bd4f07.mp4",
    alt: "Project 6 - Web Application",
    width: 630,
    height: 498,
  },
  {
    src: "/Images/Rectangle23841.mp4",
    alt: "Project 7 - Portfolio Website",
    width: 630,
    height: 498,
  },
];

export function Projects() {
  const ct = useCt();
  const router = useRouter();

  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{
        background: "#000000",
      }}
    >
      {/* Professional Background Effects */}
      <div className="absolute inset-0">
        <div
          className="absolute rounded-full animate-pulse opacity-30"
          style={{
            top: "25%",
            right: "25%",
            width: "800px",
            height: "600px",
            background:
              "radial-gradient(circle, rgba(52, 68, 218, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)",
            filter: "blur(120px)",
          }}
        />
        <div
          className="absolute rounded-full opacity-40"
          style={{
            bottom: "33%",
            left: "33%",
            width: "600px",
            height: "400px",
            background:
              "radial-gradient(circle, rgba(52, 68, 218, 0.1) 0%, transparent 100%)",
            filter: "blur(100px)",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="text-center space-y-6 flex flex-col items-center">
            <motion.div
              variants={fadeInUp}
              className="flex flex-col items-center"
            >
              {/* Portfolio Label */}
              <div
                className="rounded-full uppercase font-semibold mb-8"
                style={{
                  color: "rgba(58, 130, 247, 1)",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  fontSize: "22.17px",
                  fontWeight: 400,
                  lineHeight: "31.04px",
                  letterSpacing: "0%",
                  width: "164px",
                  height: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textTransform: "uppercase",
                }}
              >{ct("sections/projects:1", "Portfolio")}</div>

              {/* Main Title */}
              <HeadingTag ck="sections/projects:2" tag="h2" className="space-y-2">
                <div
                  className="uppercase text-center"
                  style={{
                    color: "#FFFFFF",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontSize: "75px",
                    fontWeight: 400,
                    lineHeight: "105px",
                    letterSpacing: "0%",
                  }}
                >{ct("sections/projects:3", "The Our Recent")}</div>
                <div
                  className="uppercase text-center"
                  style={{
                    color: "#3A82F7",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontSize: "75px",
                    fontWeight: 400,
                    lineHeight: "105px",
                    letterSpacing: "0%",
                  }}
                >{ct("sections/projects:4", "Projects")}</div>
              </HeadingTag>
            </motion.div>
          </div>

          {/* Projects Grid - Centered Layout */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col items-center w-full"
            style={{ gap: "32px" }}
          >
            {/* First Row - 2 GIFs */}
            <div
              className="flex flex-wrap justify-center items-center w-full"
              style={{ gap: "16px" }}
            >
              <div
                className="rounded-[14px] overflow-hidden bg-black"
                style={{ margin: "8px" }}
              >
                <MediaImage
                  src={projects[0].src}
                  alt={projects[0].alt}
                  width={628}
                  height={498}
                  className="rounded-[14px] block"
                  style={{
                    width: "628px",
                    height: "498px",
                    objectFit: "cover",
                    maxWidth: "100%",
                    height: "auto",
                  }}
                  unoptimized
                />
              </div>
              <div
                className="rounded-[14px] overflow-hidden bg-black"
                style={{ margin: "8px" }}
              >
                <MediaImage
                  src={projects[1].src}
                  alt={projects[1].alt}
                  width={626}
                  height={498}
                  className="rounded-[14px] block"
                  style={{
                    width: "626px",
                    height: "498px",
                    objectFit: "cover",
                    maxWidth: "100%",
                    height: "auto",
                  }}
                  unoptimized
                />
              </div>
            </div>

            {/* Second Row - 3 GIFs */}
            <div
              className="flex flex-wrap justify-center items-center w-full"
              style={{ gap: "16px" }}
            >
              <div
                className="rounded-[14px] overflow-hidden bg-black"
                style={{ margin: "8px" }}
              >
                <MediaImage
                  src={projects[2].src}
                  alt={projects[2].alt}
                  width={414}
                  height={377}
                  className="rounded-[14px] block"
                  style={{
                    width: "414px",
                    // height: "377px",
                    objectFit: "cover",
                    maxWidth: "100%",
                    // height: "auto",
                  }}
                  unoptimized
                />
              </div>
              <div
                className="rounded-[14px] overflow-hidden bg-black"
                style={{ margin: "8px" }}
              >
                <MediaImage
                  src={projects[3].src}
                  alt={projects[3].alt}
                  width={414}
                  height={377}
                  className="rounded-[14px] block"
                  style={{
                    width: "414px",
                    // height: "377px",
                    objectFit: "cover",
                    maxWidth: "100%",
                    // height: "auto",
                  }}
                  unoptimized
                />
              </div>
              <div
                className="rounded-[14px] overflow-hidden bg-black"
                style={{ margin: "8px" }}
              >
                <MediaImage
                  src={projects[4].src}
                  alt={projects[4].alt}
                  width={414}
                  height={377}
                  className="rounded-[14px] block"
                  style={{
                    width: "414px",
                    height: "377px",
                    objectFit: "cover",
                    maxWidth: "100%",
                    height: "auto",
                  }}
                  unoptimized
                />
              </div>
            </div>

            {/* Third Row - 2 GIFs */}
            <div
              className="flex flex-wrap justify-center items-center w-full"
              style={{ gap: "16px" }}
            >
              <div
                className="rounded-[14px] overflow-hidden bg-black"
                style={{ margin: "8px" }}
              >
                <MediaImage
                  src={projects[5].src}
                  alt={projects[5].alt}
                  width={630}
                  height={498}
                  className="rounded-[14px] block"
                  style={{
                    width: "630px",
                    height: "498px",
                    objectFit: "cover",
                    maxWidth: "100%",
                    height: "auto",
                  }}
                  unoptimized
                />
              </div>
              <div
                className="rounded-[14px] overflow-hidden bg-black"
                style={{ margin: "8px" }}
              >
                <MediaImage
                  src={projects[6].src}
                  alt={projects[6].alt}
                  width={630}
                  height={498}
                  className="rounded-[14px] block"
                  style={{
                    width: "630px",
                    height: "498px",
                    objectFit: "cover",
                    maxWidth: "100%",
                    height: "auto",
                  }}
                  unoptimized
                />
              </div>
            </div>
          </motion.div>

          {/* View All Portfolio Button */}
          <motion.div
            variants={fadeInUp}
            className="flex justify-center pt-16"
            style={{
              marginTop: "clamp(40px, 8vw, 80px)",
            }}
          >
            <button
              onClick={() => router.push("/portfolio/")}
              className="group inline-flex items-center transition-all duration-700 hover:scale-[1.05] focus:outline-none relative overflow-hidden"
              style={{
                height: "clamp(48px, 6vw, 58px)",
                padding: "0 clamp(16px, 3vw, 20px)",
                gap: "4px",
                backgroundColor: "#FFFFFF",
                borderRadius: "27px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                border: "none",
                textDecoration: "none",
                textDecorationLine: "none",
                whiteSpace: "nowrap",
                background:
                  "linear-gradient(45deg, #FFFFFF 0%, #FFFFFF 50%, #3444DA 50%, #3444DA 100%)",
                backgroundSize: "300% 300%",
                backgroundPosition: "0% 0%",
                transition:
                  "all 0.7s cubic-bezier(0.4, 0, 0.2, 1), background-position 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundPosition = "100% 100%";
                const arrowDiv =
                  e.currentTarget.querySelector(".arrow-container");
                if (arrowDiv) {
                  arrowDiv.style.backgroundPosition = "100% 100%";
                }
                const textSpan =
                  e.currentTarget.querySelector(".view-all-text");
                if (textSpan) {
                  textSpan.style.color = "#FFFFFF";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundPosition = "0% 0%";
                const arrowDiv =
                  e.currentTarget.querySelector(".arrow-container");
                if (arrowDiv) {
                  arrowDiv.style.backgroundPosition = "0% 0%";
                }
                const textSpan =
                  e.currentTarget.querySelector(".view-all-text");
                if (textSpan) {
                  textSpan.style.color = "#000000";
                }
              }}
            >
              <span
                className="view-all-text relative z-10 font-semibold transition-colors duration-700"
                style={{
                  fontSize: "clamp(14px, 2.5vw, 18px)",
                  fontWeight: 600,
                  lineHeight: "clamp(18px, 3vw, 22px)",
                  color: "#000000",
                  transition: "color 0.7s ease",
                }}
              >{ct("sections/projects:5", "View All Portfolio")}</span>
              <div
                className="arrow-container relative z-10 overflow-hidden rounded-full transition-all duration-700 group-hover:rotate-180 "
                style={{
                  width: "54px",
                  height: "54px",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  background:
                    "linear-gradient(135deg, #3444DA 0%, #3444DA 50%, #FFFFFF 50%, #FFFFFF 100%)",
                  backgroundSize: "300% 300%",
                  backgroundPosition: "0% 0%",
                  transition:
                    "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), background-position 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="54"
                  height="54"
                  viewBox="0 0 54 54"
                  fill="none"
                  className="transition-all duration-800 relative z-10"
                  style={{
                    transform: "rotate(0deg)",
                    transition:
                      "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                  }}
                >
                  <circle cx="27" cy="27" r="27" fill="transparent" />
                  <path
                    d="M20 27h14m-6-6l6 6-6 6"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-colors duration-800 group-hover:stroke-[#3444DA]"
                    style={{
                      filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
                    }}
                  />
                </svg>
              </div>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
