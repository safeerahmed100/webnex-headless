"use client";
import { motion } from "framer-motion";
import Image from "next/image";

import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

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

const brandLogos__d = [
  { id: 1, name: "Brand 1", src: "/Images/logo_1.webp", alt: "Brand Logo 1" },
  { id: 2, name: "Brand 2", src: "/Images/logo_2.webp", alt: "Brand Logo 2" },
  { id: 3, name: "Brand 3", src: "/Images/logo_3.webp", alt: "Brand Logo 3" },
  { id: 4, name: "Brand 4", src: "/Images/logo_4.webp", alt: "Brand Logo 4" },
  { id: 5, name: "Brand 5", src: "/Images/logo_5.webp", alt: "Brand Logo 5" },
];

export function Experience() {
  const ct = useCt();
  const brandLogos = useContentList("game-development-section/experience:1", brandLogos__d);
  return (
    <section
      id="experience"
      className="relative bg-black py-20 md:py-32 overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <motion.div variants={fadeInUp} className="mb-8">
            <HeadingTag
              ck="game-development-section/experience:2"
              tag="h2"
              className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-wider mb-6 text-white"
              style={{
                fontFamily:
                  "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}>{ct("game-development-section/experience:3", "YEARS OF ")}<span className="text-[#2D7CFF]">{ct("game-development-section/experience:4", "EXPERIENCE")}</span>
            </HeadingTag>
            <p className="text-[#888888] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">{ct(
              "game-development-section/experience:5",
              "We have years of experience building high-quality games, 3D art, and interactive experiences for clients across various industries."
            )}</p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 my-16 max-w-5xl mx-auto"
          >
            <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A] hover:border-[#2D7CFF]/50 transition-colors">
              <HeadingTag
                ck="game-development-section/experience:6"
                tag="h3"
                className="text-4xl md:text-5xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("game-development-section/experience:7", "100+")}</HeadingTag>
              <p className="text-[#888888] text-sm uppercase tracking-wider">{ct("game-development-section/experience:8", "Games Developed")}</p>
            </div>
            <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A] hover:border-[#2D7CFF]/50 transition-colors">
              <HeadingTag
                ck="game-development-section/experience:9"
                tag="h3"
                className="text-4xl md:text-5xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("game-development-section/experience:10", "98%")}</HeadingTag>
              <p className="text-[#888888] text-sm uppercase tracking-wider">{ct("game-development-section/experience:11", "Client Satisfaction")}</p>
            </div>
            <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A] hover:border-[#2D7CFF]/50 transition-colors">
              <HeadingTag
                ck="game-development-section/experience:12"
                tag="h3"
                className="text-4xl md:text-5xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("game-development-section/experience:13", "50M+")}</HeadingTag>
              <p className="text-[#888888] text-sm uppercase tracking-wider">{ct("game-development-section/experience:14", "Player Downloads")}</p>
            </div>
            <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A] hover:border-[#2D7CFF]/50 transition-colors">
              <HeadingTag
                ck="game-development-section/experience:15"
                tag="h3"
                className="text-4xl md:text-5xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("game-development-section/experience:16", "24/7")}</HeadingTag>
              <p className="text-[#888888] text-sm uppercase tracking-wider">{ct("game-development-section/experience:17", "Support & Updates")}</p>
            </div>
          </motion.div>

          {/* Brand logos marquee / list */}
          <motion.div variants={fadeInUp} className="mt-16">
            <p className="text-[#666666] text-sm uppercase tracking-widest mb-8">{ct(
              "game-development-section/experience:18",
              "TRUSTED BY LEADING BRANDS & STUDIOS"
            )}</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70">
              {brandLogos.map((logo) => (
                <div key={logo.id} className="relative w-28 h-12 grayscale hover:grayscale-0 transition-all duration-300">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
