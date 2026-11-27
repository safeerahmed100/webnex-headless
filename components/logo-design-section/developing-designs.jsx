"use client";
import Image from "next/image";

export function DevelopingDesigns() {
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* ===== 2-column grid ===== */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="group relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <Image
                src="/Website/WebnexDesignsAppDesignServices/354979522c01244af92ca7b0f9a57b24.gif"
                alt="Developing Designs That Work"
                fill
                priority
                unoptimized
                sizes="(min-width:1024px) 400px, 100vw"
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-105 hover:scale-105"
              />
            </div>
          </div>

          {/* RIGHT: Text Content */}
          <div className="lg:col-span-6 min-w-0 order-2 lg:order-1">
            <h2
              className="uppercase leading-[1.1] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              style={{
                fontFamily:
                  "Boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              <span className="text-[#2D7CFF]">DEVELOPING DESIGNS</span>
            </h2>
            <h2
              className="uppercase leading-[1.1] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-6"
              style={{
                fontFamily:
                  "Boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              THAT WORK
            </h2>

            {/* Description */}
            <p className="text-[#D3D3D3] text-[15px] md:text-[16px] leading-[26px] max-w-[560px] mb-6">
              We are not just app designers, we are experience designers.
              Startups and global brands trust{" "}
              <span className="text-white font-semibold">Webnex Designs</span>{" "}
              to design apps that attract, retain, and convert users. We are
              user-focused, research-based, and growth-oriented.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
