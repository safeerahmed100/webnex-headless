"use client";
import { HeadingTag, useCt } from "@/components/content/content-provider";
export function Experience() {
  const ct = useCt();
  return (
    <section className="bg-black py-20 text-white text-center">
      <div className="container mx-auto px-4">
        <HeadingTag
          ck="video-editing-section/experience:1"
          tag="h2"
          className="text-4xl md:text-6xl font-bold uppercase mb-6 font-['Boldonse', BoldonseMatch, BoldonseMatchRoboto,BoldonseMatch,BoldonseMatchRoboto]">{ct("video-editing-section/experience:2", "YEARS OF ")}<span className="text-[#2D7CFF]">{ct("video-editing-section/experience:3", "VIDEO EDITING EXPERTISE")}</span>
        </HeadingTag>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-12">
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="video-editing-section/experience:4"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("video-editing-section/experience:5", "1,000+")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("video-editing-section/experience:6", "Videos Edited")}</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="video-editing-section/experience:7"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("video-editing-section/experience:8", "4K")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("video-editing-section/experience:9", "Ultra HD Quality")}</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="video-editing-section/experience:10"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("video-editing-section/experience:11", "24-48h")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("video-editing-section/experience:12", "Fast Turnaround")}</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="video-editing-section/experience:13"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("video-editing-section/experience:14", "10M+")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("video-editing-section/experience:15", "Combined Views")}</p></div>
        </div>
      </div>
    </section>
  );
}
