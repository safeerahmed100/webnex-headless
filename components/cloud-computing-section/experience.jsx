"use client";
import { motion } from "framer-motion";

export function Experience() {
  return (
    <section className="bg-black py-20 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-bold uppercase mb-6 font-['Boldonse']">
          YEARS OF <span className="text-[#2D7CFF]">CLOUD EXPERTISE</span>
        </h2>
        <p className="text-[#888888] text-lg max-w-3xl mx-auto mb-12">
          We bring proven experience in designing, deploying, and managing complex cloud architectures for organizations across the USA.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]">
            <h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">99.99%</h3>
            <p className="text-[#888888] text-sm uppercase">Cloud Uptime</p>
          </div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]">
            <h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">150+</h3>
            <p className="text-[#888888] text-sm uppercase">Cloud Migrations</p>
          </div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]">
            <h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">40%</h3>
            <p className="text-[#888888] text-sm uppercase">Average Cost Savings</p>
          </div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]">
            <h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">24/7</h3>
            <p className="text-[#888888] text-sm uppercase">DevOps Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
