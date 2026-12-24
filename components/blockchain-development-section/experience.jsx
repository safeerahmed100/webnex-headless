"use client";
import { HeadingTag, useCt } from "@/components/content/content-provider";
export function Experience() {
  const ct = useCt();
  return (
    <section className="bg-black py-20 text-white text-center">
      <div className="container mx-auto px-4">
        <HeadingTag
          ck="blockchain-development-section/experience:1"
          tag="h2"
          className="text-4xl md:text-6xl font-bold uppercase mb-6 font-['Boldonse', BoldonseMatch, BoldonseMatchRoboto,BoldonseMatch,BoldonseMatchRoboto]">{ct("blockchain-development-section/experience:2", "YEARS OF ")}<span className="text-[#2D7CFF]">{ct("blockchain-development-section/experience:3", "BLOCKCHAIN EXPERTISE")}</span>
        </HeadingTag>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-12">
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="blockchain-development-section/experience:4"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("blockchain-development-section/experience:5", "100%")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("blockchain-development-section/experience:6", "Audited Smart Contracts")}</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="blockchain-development-section/experience:7"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("blockchain-development-section/experience:8", "80+")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("blockchain-development-section/experience:9", "dApps Launched")}</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="blockchain-development-section/experience:10"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("blockchain-development-section/experience:11", "$50M+")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("blockchain-development-section/experience:12", "On-Chain Value Secured")}</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><HeadingTag
            ck="blockchain-development-section/experience:13"
            tag="h3"
            className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">{ct("blockchain-development-section/experience:14", "24/7")}</HeadingTag><p className="text-[#888] text-sm uppercase">{ct("blockchain-development-section/experience:15", "Node Monitoring")}</p></div>
        </div>
      </div>
    </section>
  );
}
