"use client";
import { motion } from "framer-motion";

import { HeadingTag, useCt } from "@/components/content/content-provider";

export function Experience() {
  const ct = useCt();
  return (
    <section className="bg-black py-20 text-white">
      <div className="container mx-auto px-4 text-center">
        <HeadingTag
          ck="cloud-computing-section/experience:1"
          tag="h2"
          className="text-4xl md:text-6xl font-bold uppercase mb-6 font-['Boldonse', BoldonseMatch, BoldonseMatchRoboto,BoldonseMatch,BoldonseMatchRoboto]">{ct("cloud-computing-section/experience:2", "YEARS OF ")}<span className="text-[#2D7CFF]">{ct("cloud-computing-section/experience:3", "CLOUD EXPERTISE")}</span>
        </HeadingTag>
        <p className="text-[#888888] text-lg max-w-3xl mx-auto mb-12">{ct(
          "cloud-computing-section/experience:4",
          "We bring proven experience in designing, deploying, and managing complex cloud architectures for organizations across the USA."
        )}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]">
            <HeadingTag
              ck="cloud-computing-section/experience:5"
              tag="h3"
              className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("cloud-computing-section/experience:6", "99.99%")}</HeadingTag>
            <p className="text-[#888888] text-sm uppercase">{ct("cloud-computing-section/experience:7", "Cloud Uptime")}</p>
          </div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]">
            <HeadingTag
              ck="cloud-computing-section/experience:8"
              tag="h3"
              className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("cloud-computing-section/experience:9", "150+")}</HeadingTag>
            <p className="text-[#888888] text-sm uppercase">{ct("cloud-computing-section/experience:10", "Cloud Migrations")}</p>
          </div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]">
            <HeadingTag
              ck="cloud-computing-section/experience:11"
              tag="h3"
              className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("cloud-computing-section/experience:12", "40%")}</HeadingTag>
            <p className="text-[#888888] text-sm uppercase">{ct("cloud-computing-section/experience:13", "Average Cost Savings")}</p>
          </div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]">
            <HeadingTag
              ck="cloud-computing-section/experience:14"
              tag="h3"
              className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("cloud-computing-section/experience:15", "24/7")}</HeadingTag>
            <p className="text-[#888888] text-sm uppercase">{ct("cloud-computing-section/experience:16", "DevOps Support")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
