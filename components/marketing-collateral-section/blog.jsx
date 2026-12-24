"use client";
import { motion } from "framer-motion";
import { HeadingTag, useContentList, useCt } from "@/components/content/content-provider";

import { MediaImage } from "@/components/shared/media";

const blogData__d = [
  {
    id: 1,
    image: "/Images/view-futuristic-bedroom-with-furniture.webp",
    category: "Design",
    date: "25 Aug 2025",
    title: "How to furnish and decorate a creative agency",
  },
  {
    id: 2,
    image: "/Images/3d-character-emerging-from-smartphone.webp",
    category: "Design",
    date: "25 Aug 2025",
    title: "The top Digital Marketing strategies for business growth",
  },
  {
    id: 3,
    image:
      "/Images/young-adults-cityscape-use-technology-daily-generated-by-ai.webp",
    category: "Design",
    date: "25 Aug 2025",
    title: "Simple tips for effective social media marketing",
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

export function Blog() {
  const ct = useCt();
  const blogData = useContentList("marketing-collateral-section/blog:1", blogData__d);
  return (
    <section
      id="testimonials"
      className="py-24 mx-[100] my-[50] md:py-40 bg-black relative overflow-hidden"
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
                >{ct("marketing-collateral-section/blog:2", "blog & article")}</div>
              </div>
              <div className="flex flex-start items-center justify-center align-center flex-col">
                <div className="text-left">
                  <span
                    className="uppercase"
                    style={{
                      color: "#FFFFFF",
                      fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                      fontSize: "clamp(30px, 12vw, 80px)",
                      fontWeight: 800,
                      marginLeft: "150px",
                      // lineHeight: "20px",
                      // alignItems: "flex-start",
                    }}
                  >{ct("marketing-collateral-section/blog:3", "Check Latest")}</span>
                </div>

                <div className="flex items-center justify-center align-center ">
                  <div className="flex items-center flex-wrap">
                    {/* GIF Image after "WHAT OUR" */}

                    <span
                      className="uppercase"
                      style={{
                        color: "rgba(58, 130, 247, 1)",

                        fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                        fontSize: "clamp(40px, 12vw, 80px)",
                        fontWeight: 800,
                        lineHeight: "20px",
                        // marginLeft: "20px",
                        position: "relative",
                        top: "-100px",
                        zIndex: 10,
                      }}
                    >{ct("marketing-collateral-section/blog:4", "journal")}</span>
                    <span
                      // className="uppercase"
                      style={
                        {
                          // color: "rgba(182, 12, 242, 1)",
                          // fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                          // fontSize: "clamp(40px, 12vw, 80px)",
                          // fontWeight: 800,
                          // lineHeight: "20px",
                          // marginLeft: "20px",
                        }
                      }
                    >
                      <MediaImage
                        src={ct(
                          "marketing-collateral-section/blog:5",
                          "/Images/8c513b84357f558462b4cb0564410fcc7008a96d.mp4"
                        )}
                        alt={ct("marketing-collateral-section/blog:6", "Blog Animation")}
                        width={280}
                        height={280}
                        className="w-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 mx-4"
                        style={{
                          position: "relative",
                          top: "-100px",
                          zIndex: -10,
                        }}
                        unoptimized
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Blog Cards Row */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="flex flex-row justify-between items-start"
        >
          {blogData.map((blog) => (
            <motion.div
              key={blog.id}
              variants={fadeInUp}
              className="group cursor-pointer"
              style={{ flex: "1", maxWidth: "450px" }}
            >
              {/* Blog Image - Square with Rounded Corners */}
              <div
                className="relative overflow-hidden mb-6"
                style={{ borderRadius: "40px" }}
              >
                <MediaImage
                  src={blog.image}
                  alt={blog.title}
                  width={450}
                  height={400}
                  className="w-[450px] h-[400px] object-cover transition-transform duration-500 "
                  style={{ borderRadius: "40px" }}
                />
              </div>

              {/* Blog Meta */}
              <div className="flex items-center gap-4 mb-4 mt-[10]">
                <span
                  className="text-sm"
                  style={{
                    color: "#FFFFFF",
                    // fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  }}
                >
                  {blog.category}
                </span>
                <span className="text-gray-500 mx-[10]">|</span>
                <span
                  className="text-sm"
                  style={{
                    color: "#FFFFFF",
                    // fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  }}
                >
                  {blog.date}
                </span>
              </div>

              {/* Blog Title */}
              <HeadingTag
                ck="marketing-collateral-section/blog:7"
                tag="h3"
                className="text-xl md:text-2xl font-bold leading-tight group-hover:text-[#3444DA] transition-colors duration-300"
                style={{
                  color: "#FFFFFF",
                  fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, sans-serif",
                  fontWeight: 800,
                }}>
                {blog.title}
              </HeadingTag>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
