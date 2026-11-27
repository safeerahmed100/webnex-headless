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
            <div className="relative w-full max-w-[500px] h-[400px] md:h-[450px]">
              <Image
                src="/Website/WebnexDesignsSEOServices/Pngtre.png"
                alt="Developing Designs That Work"
                fill
                priority
                sizes="(min-width:1024px) 400px, 100vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* RIGHT: Text Content */}
          <div className="lg:col-span-6 min-w-0 order-2 lg:order-1">
            <h2
              className="uppercase leading-[1.5] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
              style={{
                fontFamily:
                  "Boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
              }}
            >
              {" "}
              Best <span className="text-[#2D7CFF]">Local SEO </span>{" "}
              <span className="text-[#fff]">Services</span>
            </h2>

            {/* Description */}
            <p className="text-[#D3D3D3] text-[15px] md:text-[16px] leading-[26px] max-w-[560px] mb-6">
              The competition at the local level might be intense. Our superior
              strategies deliver the best local SEO services to give you an
              advantage and help your business shine in the market. These are
              best suited to restaurants, clinics, fitness centers, property,
              and stores that depend on local patrons.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
