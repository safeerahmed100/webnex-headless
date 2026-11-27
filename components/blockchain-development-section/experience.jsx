"use client";
export function Experience() {
  return (
    <section className="bg-black py-20 text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-6xl font-bold uppercase mb-6 font-['Boldonse']">
          YEARS OF <span className="text-[#2D7CFF]">BLOCKCHAIN EXPERTISE</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-12">
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">100%</h3><p className="text-[#888] text-sm uppercase">Audited Smart Contracts</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">80+</h3><p className="text-[#888] text-sm uppercase">dApps Launched</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">$50M+</h3><p className="text-[#888] text-sm uppercase">On-Chain Value Secured</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">24/7</h3><p className="text-[#888] text-sm uppercase">Node Monitoring</p></div>
        </div>
      </div>
    </section>
  );
}
