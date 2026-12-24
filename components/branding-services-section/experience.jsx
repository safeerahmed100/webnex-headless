"use client";
import { HeadingTag, useCt } from "@/components/content/content-provider";
export function Experience() {
  const ct = useCt();
  return (
    <section className="bg-black py-20 text-white text-center">
      <div className="container mx-auto px-4">
        <HeadingTag
          ck="branding-services-section/experience:1"
          tag="h2"
          className="text-4xl md:text-6xl font-bold uppercase mb-6 font-['Boldonse', BoldonseMatch, BoldonseMatchRoboto,BoldonseMatch,BoldonseMatchRoboto]">{ct("branding-services-section/experience:2", "YEARS OF ")}<span className="text-[#2D7CFF]">{ct("branding-services-section/experience:3", "BRANDING EXPERTISE")}</span>
        </HeadingTag>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-12">
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="branding-services-section/experience:4"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("branding-services-section/experience:5", "500+")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("branding-services-section/experience:6", "Brands Created")}</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="branding-services-section/experience:7"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("branding-services-section/experience:8", "100%")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("branding-services-section/experience:9", "Original Vector Art")}</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="branding-services-section/experience:10"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("branding-services-section/experience:11", "100%")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("branding-services-section/experience:12", "Full Copyright Ownership")}</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="branding-services-section/experience:13"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("branding-services-section/experience:14", "15+")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("branding-services-section/experience:15", "Design Awards")}</p></div>
        </div>
      </div>
    </section>
  );
}
