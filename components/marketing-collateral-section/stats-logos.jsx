"use client";
import { motion } from "framer-motion";
import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

const testimonials__d = [
  {
    id: 1,
    text: "I will let my mum know about this, she could really make use of software! Very easy to use, since I invested in software I made over 100,000 dollars profits. I just can't get enough of software. I want to get a t-shirt with software on it so I can show it off to everyone.",
    author: "B. Gordon",
    position: "CEO Founder, Archin Studio",
    rating: 5,
  },
  {
    id: 2,
    text: "The team delivered exceptional results that exceeded our expectations. Their attention to detail and professional approach made the entire process seamless and enjoyable.",
    author: "Sarah Johnson",
    position: "Marketing Director, TechCorp",
    rating: 5,
  },
  {
    id: 3,
    text: "Outstanding service and incredible creativity. They transformed our vision into reality with precision and style. Highly recommend their expertise.",
    author: "Michael Chen",
    position: "Founder, StartupXYZ",
    rating: 5,
  },
];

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

export function StatsLogos() {
  const ct = useCt();
  const testimonials = useContentList("marketing-collateral-section/stats-logos:1", testimonials__d);
  return (
    <section
      id="testimonials"
      className="py-24 mx-[100] md:py-40 bg-black relative overflow-hidden"
      style={{
        background: "#000000",
      }}
    >
      <div className="container mx-auto px-8 md:px-12 lg:px-16 xl:px-20 relative z-10 max-w-7xl">
        {/* Header Section - Features Style */}
        <div className="space-y-8 w-full mb-24 lg:mb-32">
          <motion.div variants={fadeInUp}>
            <div
              className="flex flex-row justify-space-between align-center items-center w-full"
              style={{ justifyContent: "space-between" }}
            >
              <div className="flex flex-start items-center">
                <div
                  className="uppercase tracking-wider"
                  style={{
                    color: "#3444DA",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                    fontSize: "35px",
                    fontWeight: 800,
                  }}
                >{ct("marketing-collateral-section/stats-logos:2", "TESTIMONIALS")}</div>
              </div>
              <div className="flex flex-start   flex-col">
                <div className="text-left">
                  <span
                    className="uppercase"
                    style={{
                      color: "#FFFFFF",
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      fontSize: "clamp(30px, 12vw, 80px)",
                      fontWeight: 800,
                      lineHeight: "120px",
                      alignItems: "flex-start",
                    }}
                  >{ct("marketing-collateral-section/stats-logos:3", "WHAT OUR")}</span>
                  <MediaImage
                    src={ct(
                      "marketing-collateral-section/stats-logos:4",
                      "/Images/e35959d909724da0bff09bcff904cca216deb3db.mp4"
                    )}
                    alt={ct("marketing-collateral-section/stats-logos:5", "Testimonials Animation")}
                    width={180}
                    height={180}
                    className="w-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 mx-4"
                    style={{
                      position: "relative",
                      top: "35px",
                      zIndex: -10,
                    }}
                    unoptimized
                  />
                </div>

                <div className="flex items-center justify-center">
                  <div className="flex items-center">
                    {/* GIF Image after "WHAT OUR" */}

                    <span
                      className="uppercase"
                      style={{
                        color: "#3444DA",
                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                        fontSize: "clamp(40px, 12vw, 80px)",
                        fontWeight: 800,
                        lineHeight: "120px",
                        marginLeft: "120px",
                      }}
                    >{ct("marketing-collateral-section/stats-logos:6", "CLIENTS SAY?")}</span>

                    {/* Decorative circles */}
                    <div
                      style={{
                        position: "relative",
                        top: "-20px",
                        left: "10px",
                        width: "60px",
                        height: "60px",
                      }}
                    >
                      <div className="w-16 h-16 rounded-full border-4 border-white/40 animate-pulse"></div>
                      <div className="absolute -top-1 -right-2 w-8 h-8 rounded-full border-2 border-blue-400/60 animate-pulse delay-300"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Testimonial Content - Clean Layout */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="flex flex-row items-start gap-16 lg:gap-20 xl:gap-24"
        >
          {/* Left Side - Clean Person Image */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -80, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          >
            <div className="relative">
              <MediaImage
                src={ct(
                  "marketing-collateral-section/stats-logos:7",
                  "/Images/1292607_Person_Woman_1080x1920-2.mp4"
                )}
                alt={ct("marketing-collateral-section/stats-logos:8", "Client testimonial")}
                width={480}
                height={520}
                className="object-cover rounded-lg"
                style={{ width: "400px", height: "500px" }}
              />
            </div>
          </motion.div>

          {/* Right Side - Testimonial Content */}
          <motion.div
            className="ml-[50] flex-1 flex flex-col justify-center"
            initial={{ opacity: 0, x: 80, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          >
            {/* Quote Icon */}
            <div className="mb-8">
              <MediaImage
                src={ct("marketing-collateral-section/stats-logos:9", "/Images/Vector.svg")}
                alt={ct("marketing-collateral-section/stats-logos:10", "Quote Icon")}
                width={80}
                height={80}
                className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24"
                style={{
                  filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.3))",
                }}
              />
            </div>

            {/* Testimonial Text */}
            <motion.p
              className="text-white text-lg md:text-xl lg:text-2xl leading-relaxed font-light mb-8"
              style={{
                lineHeight: "1.6",
                fontFamily: "Inter, system-ui, sans-serif",
                maxWidth: "600px",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 1 }}
            >
              {testimonials[0].text}
            </motion.p>

            {/* Author Info */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <div className="flex flex-row items-center justify-spacing-around gap-4">
                <HeadingTag
                  ck="marketing-collateral-section/stats-logos:11"
                  tag="h4"
                  className="text-white mb-2"
                  style={{
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto", BoldonseMatch, BoldonseMatchRoboto,
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "23.54px",
                    lineHeight: "32.96px",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                  }}>
                  {testimonials[0].author}
                </HeadingTag>
                <p className="text-gray-400 text-base md:text-lg pl-[5] items-center justify-center ">
                  {testimonials[0].position}
                </p>
              </div>
            </motion.div>

            {/* Rating Counter */}
            <motion.div
              className="flex items-center justify-end gap-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.5 }}
            >
              <div className="flex items-center">
                <span
                  style={{
                    background: "rgba(52, 68, 218, 1)",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto", BoldonseMatch, BoldonseMatchRoboto,
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "20px",
                    lineHeight: "21.97px",
                    letterSpacing: "0%",
                    textAlign: "center",
                    verticalAlign: "middle",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >{ct("marketing-collateral-section/stats-logos:12", "2")}</span>
                <span
                  style={{
                    color: "white",
                    fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto", BoldonseMatch, BoldonseMatchRoboto,
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "20px",
                    lineHeight: "21.97px",
                    letterSpacing: "0%",
                    textAlign: "center",
                    verticalAlign: "middle",
                  }}
                >{ct("marketing-collateral-section/stats-logos:13", "/ 3")}</span>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="mt-12 relative">
              <MediaImage
                src={ct(
                  "marketing-collateral-section/stats-logos:14",
                  "/Images/3a9a566377c9d8b84c10c3a54e7aa65f4f4c5431.webp"
                )}
                alt={ct("marketing-collateral-section/stats-logos:15", "Decorative elements")}
                width={480}
                height={220}
                className="object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-40 h-40 bg-gradient-to-br from-purple-500/8 to-blue-500/4 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-br from-blue-400/6 to-cyan-500/3 rounded-full blur-xl animate-pulse delay-2000"></div>

        {/* Floating Particles */}
        <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-blue-400/60 rounded-full animate-bounce delay-300"></div>
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-purple-400/50 rounded-full animate-bounce delay-700"></div>
        <div className="absolute top-2/3 right-1/3 w-2.5 h-2.5 bg-blue-300/40 rounded-full animate-bounce delay-1100"></div>
        <div className="absolute top-1/6 left-2/3 w-1.5 h-1.5 bg-cyan-400/60 rounded-full animate-bounce delay-1500"></div>
        <div className="absolute bottom-1/4 right-1/6 w-2 h-2 bg-indigo-400/50 rounded-full animate-bounce delay-1900"></div>

        {/* Geometric Shapes */}
        <div
          className="absolute top-1/3 left-1/6 w-4 h-4  rotate-45 animate-spin"
          style={{ animationDuration: "8s" }}
        ></div>
        <div
          className="absolute bottom-1/2 right-1/5 w-3 h-3  rotate-12 animate-spin"
          style={{ animationDuration: "12s" }}
        ></div>

        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>

        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20"></div>
      </div>
    </section>
  );
}
