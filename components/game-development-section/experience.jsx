"use client";

import { motion } from "framer-motion";
import Image from "next/image";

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

const brandLogos = [
  { id: 1, name: "Brand 1", src: "/Images/logo_1.png", alt: "Brand Logo 1" },
  { id: 2, name: "Brand 2", src: "/Images/logo_2.png", alt: "Brand Logo 2" },
  { id: 3, name: "Brand 3", src: "/Images/logo_3.png", alt: "Brand Logo 3" },
  { id: 4, name: "Brand 4", src: "/Images/logo_4.png", alt: "Brand Logo 4" },
  { id: 5, name: "Brand 5", src: "/Images/logo_5.png", alt: "Brand Logo 5" },
];

export function Experience() {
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
            <h2
              className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-wider mb-6 text-white"
              style={{
                fontFamily:
                  "Boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              YEARS OF <span className="text-[#2D7CFF]">EXPERIENCE</span>
            </h2>
            <p className="text-[#888888] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              We have years of experience building high-quality games, 3D art, and interactive experiences for clients across various industries.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 my-16 max-w-5xl mx-auto"
          >
            <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A] hover:border-[#2D7CFF]/50 transition-colors">
              <h3 className="text-4xl md:text-5xl font-bold text-[#2D7CFF] mb-2 font-mono">
                100+
              </h3>
              <p className="text-[#888888] text-sm uppercase tracking-wider">
                Games Developed
              </p>
            </div>
            <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A] hover:border-[#2D7CFF]/50 transition-colors">
              <h3 className="text-4xl md:text-5xl font-bold text-[#2D7CFF] mb-2 font-mono">
                98%
              </h3>
              <p className="text-[#888888] text-sm uppercase tracking-wider">
                Client Satisfaction
              </p>
            </div>
            <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A] hover:border-[#2D7CFF]/50 transition-colors">
              <h3 className="text-4xl md:text-5xl font-bold text-[#2D7CFF] mb-2 font-mono">
                50M+
              </h3>
              <p className="text-[#888888] text-sm uppercase tracking-wider">
                Player Downloads
              </p>
            </div>
            <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A] hover:border-[#2D7CFF]/50 transition-colors">
              <h3 className="text-4xl md:text-5xl font-bold text-[#2D7CFF] mb-2 font-mono">
                24/7
              </h3>
              <p className="text-[#888888] text-sm uppercase tracking-wider">
                Support & Updates
              </p>
            </div>
          </motion.div>

          {/* Brand logos marquee / list */}
          <motion.div variants={fadeInUp} className="mt-16">
            <p className="text-[#666666] text-sm uppercase tracking-widest mb-8">
              TRUSTED BY LEADING BRANDS & STUDIOS
            </p>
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
