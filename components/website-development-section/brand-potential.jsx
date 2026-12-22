"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { InquiryModal } from "@/components/shared/inquiry-modal";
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

export function BrandPotential() {
  const ct = useCt();
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Open modal
  const openModal = () => {
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <section id="cta" className="relative overflow-hidden">
        {/* Gradient Background with Overlay */}
        <div className="absolute inset-0">
          {/* Base gradient */}
          <div className="w-full h-[504px] bg-gradient-to-r from-[#3444DA]/70 to-[#1C2474]/70"></div>

          {/* Animated blob overlay */}
          <div className="absolute inset-0">
            <MediaImage
              src={ct(
                "website-development-section/brand-potential:1",
                "/assets/Gif/GIF-ezgif.mp4"
              )}
              alt={ct("website-development-section/brand-potential:2", "blob")}
              width={909}
              height={1668}
              className="absolute left-[-47px] top-[-202px] rotate-90 blur-sm object-cover"
            />
          </div>

          {/* Final overlay */}
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Main Heading */}
              <HeadingTag
                ck="website-development-section/brand-potential:3"
                tag="h5"
                animated
                variants={fadeInUp}
                className="space-y-2">
                <div className="text-4xl md:text-5xl lg:text-[58px] font-display font-normal text-white leading-[88px] tracking-tight uppercase">{ct("website-development-section/brand-potential:4", "UNLOCK YOUR")}</div>
                <div className="text-4xl md:text-5xl lg:text-[58px] font-display font-normal text-white leading-[88px] tracking-tight uppercase">{ct("website-development-section/brand-potential:5", "BRAND'S POTENTIAL")}</div>
              </HeadingTag>

              {/* Description */}
              <motion.p
                variants={fadeInUp}
                className="text-white text-lg font-medium leading-[29px] tracking-wide lowercase max-w-[619px]"
              >{ct(
                "website-development-section/brand-potential:6",
                "We craft stunning visuals and immersive motion graphics that captivate your audience and elevate your brand's digital presence."
              )}</motion.p>

              {/* CTA Button */}
              <motion.div variants={fadeInUp} className="pt-4">
                <Button
                  onClick={openModal}
                  className="bg-white hover:bg-gray-100 text-black font-heading font-semibold text-[20px] px-6 py-3 h-[55px] rounded-full group transition-all duration-300 min-w-[209px]"
                >{ct("website-development-section/brand-potential:7", "Book A Call")}<div className="ml-3 w-[50px] h-[50px] bg-figma-blue rounded-full flex items-center justify-center  transition-transform">
                    <ArrowRight className="h-5 w-5 text-white" />
                  </div>
                </Button>
              </motion.div>
            </motion.div>

            {/* Right Content - Image */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="relative"
            >
              <div className="relative">
                <MediaImage
                  src={ct(
                    "website-development-section/brand-potential:8",
                    "/assets/Gif/83e6f4689c1025201ce25e0a3225f72e 1.mp4"
                  )}
                  alt={ct("website-development-section/brand-potential:9", "Brand Potential")}
                  width={711}
                  height={563}
                  className="rounded-br-[60px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <InquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        packageName={ct(
          "website-development-section/brand-potential:10",
          "Website Development - Brand's Potential"
        )}
        packagePrice={ct("website-development-section/brand-potential:11", "Contact for Quote")}
      />
    </>
  );
}
