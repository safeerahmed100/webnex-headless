"use client";
export function Experience() {
  return (
    <section className="bg-black py-20 text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-6xl font-bold uppercase mb-6 font-['Boldonse']">
          YEARS OF <span className="text-[#2D7CFF]">AI EXPERTISE</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-12">
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">99%</h3><p className="text-[#888] text-sm uppercase">Model Accuracy</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">50+</h3><p className="text-[#888] text-sm uppercase">AI Models Deployed</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">&lt;200ms</h3><p className="text-[#888] text-sm uppercase">Inference Latency</p></div>
          <div className="bg-[#0A0A0A] p-8 rounded-2xl border border-[#1A1A1A]"><h3 className="text-4xl font-bold text-[#2D7CFF] mb-2 font-mono">100%</h3><p className="text-[#888] text-sm uppercase">Data Privacy Secured</p></div>
        </div>
      </div>
    </section>
  );
}
