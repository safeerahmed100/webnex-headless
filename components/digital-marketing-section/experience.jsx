"use client";
import { motion } from "framer-motion";
import Image from "next/image";

import { useContentList } from "@/components/content/content-provider";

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

// Brand logos data
const brandLogos__d = [
  {
    id: 1,
    name: "Brand 1",
    src: "/Images/logo_1.webp",
    alt: "Brand Logo 1",
  },
  {
    id: 2,
    name: "Brand 2",
    src: "/Images/logo_2.webp",
    alt: "Brand Logo 2",
  },
  {
    id: 3,
    name: "Brand 3",
    src: "/Images/logo_3.webp",
    alt: "Brand Logo 3",
  },
  {
    id: 4,
    name: "Brand 4",
    src: "/Images/logo_4.webp",
    alt: "Brand Logo 4",
  },
  {
    id: 5,
    name: "Brand 5",
    src: "/Images/logo_5.webp",
    alt: "Brand Logo 5",
  },
];

export function Experience() {
  const brandLogos = useContentList("digital-marketing-section/experience:1", brandLogos__d);
  return (
    <section
      id="experience"
      className="relative bg-black py-20 md:py-32 overflow-hidden my-[24]"
    >
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}

        {/* Professional Marquee Animation */}
        <div className="relative py-8 md:py-16">
          {/* Clean Gradient Overlays */}
          <div className="absolute left-0 top-0 w-12 md:w-24 h-full bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 w-12 md:w-24 h-full bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

          {/* Professional Marquee Container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex items-center justify-center"
              animate={{
                x: [
                  0,
                  -220 * brandLogos.length - 100 * (brandLogos.length - 1),
                ],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 35,
                  ease: "linear",
                },
              }}
              style={{
                gap: "clamp(24px, 5vw, 100px)",
                width: "fit-content",
              }}
            >
              {/* First set of logos */}
              {brandLogos.map((logo) => (
                <div
                  key={`first-${logo.id}`}
                  className="flex-shrink-0 flex items-center justify-center group"
                  style={{ width: "clamp(140px, 28vw, 280px)", height: "clamp(100px, 20vw, 220px)" }}
                >
                  <div className="relative p-3 md:p-8 w-full h-full flex items-center justify-center bg-gradient-to-br from-white/8 to-white/4 rounded-xl   backdrop-blur-md hover:bg-gradient-to-br hover:from-white/12 hover:to-white/8 hover:border-white/25 transition-all duration-700  shadow-lg hover:shadow-xl hover:shadow-blue-500/10">
                    {/* Subtle inner glow */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={200}
                      height={140}
                      className="object-contain opacity-75 group-hover:opacity-100 transition-all duration-700 filter brightness-95 group-hover:brightness-110 relative z-10"
                      style={{ maxWidth: "85%", maxHeight: "70%", width: "auto", height: "auto" }}
                    />
                  </div>
                </div>
              ))}
              {brandLogos.map((logo) => (
                <div
                  key={`first-${logo.id}`}
                  className="flex-shrink-0 flex items-center justify-center group"
                  style={{ width: "clamp(140px, 28vw, 280px)", height: "clamp(100px, 20vw, 220px)" }}
                >
                  <div className="relative p-3 md:p-8 w-full h-full flex items-center justify-center bg-gradient-to-br from-white/8 to-white/4 rounded-xl   backdrop-blur-md hover:bg-gradient-to-br hover:from-white/12 hover:to-white/8 hover:border-white/25 transition-all duration-700  shadow-lg hover:shadow-xl hover:shadow-blue-500/10">
                    {/* Subtle inner glow */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={200}
                      height={140}
                      className="object-contain opacity-75 group-hover:opacity-100 transition-all duration-700 filter brightness-95 group-hover:brightness-110 relative z-10"
                      style={{ maxWidth: "85%", maxHeight: "70%", width: "auto", height: "auto" }}
                    />
                  </div>
                </div>
              ))}
              {brandLogos.map((logo) => (
                <div
                  key={`first-${logo.id}`}
                  className="flex-shrink-0 flex items-center justify-center group"
                  style={{ width: "clamp(140px, 28vw, 280px)", height: "clamp(100px, 20vw, 220px)" }}
                >
                  <div className="relative p-3 md:p-8 w-full h-full flex items-center justify-center bg-gradient-to-br from-white/8 to-white/4 rounded-xl   backdrop-blur-md hover:bg-gradient-to-br hover:from-white/12 hover:to-white/8 hover:border-white/25 transition-all duration-700  shadow-lg hover:shadow-xl hover:shadow-blue-500/10">
                    {/* Subtle inner glow */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={200}
                      height={140}
                      className="object-contain opacity-75 group-hover:opacity-100 transition-all duration-700 filter brightness-95 group-hover:brightness-110 relative z-10"
                      style={{ maxWidth: "85%", maxHeight: "70%", width: "auto", height: "auto" }}
                    />
                  </div>
                </div>
              ))}

              {/* Second set for seamless loop */}
            </motion.div>
          </div>
        </div>
      </div>
      <style jsx>{`
        /* ===========================================
           EXPERIENCE - MOBILE RESPONSIVE STYLES
           Desktop/Laptop layout is FULLY PRESERVED
           Only mobile screens (max-width: 767px) affected
           =========================================== */
        @media (max-width: 767px) {
          #experience {
            padding-top: 40px !important;
            padding-bottom: 40px !important;
            margin: 24px 0 !important;
          }

          #experience :global(.py-16) {
            padding-top: 24px !important;
            padding-bottom: 24px !important;
          }

          /* Logo items on mobile */
          #experience :global(.flex-shrink-0) {
            width: 180px !important;
            height: 140px !important;
          }

          #experience :global(.flex-shrink-0 > div) {
            padding: 16px !important;
          }
        }

        @media (max-width: 480px) {
          #experience :global(.flex-shrink-0) {
            width: 150px !important;
            height: 120px !important;
          }
        }
      `}</style>
    </section>
  );
}
