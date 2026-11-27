"use client";
import Image from "next/image";

export function ResponsiveUIUX() {
  return (
    <section
      className="bg-black text-white overflow-hidden"
      style={{ fontWeight: 400, marginTop: "50px" }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* Heading Section - Centered */}
        <div className="text-center mb-12">
          <h2
            className="uppercase leading-[1.1] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-4"
            style={{
              fontFamily:
                "Boldonse, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            <span className="text-[#2D7CFF]">RESPONSIVE UI/UX</span>{" "}
            <span className="text-white">DESIGN SERVICES</span>
          </h2>

          {/* Description */}
          <p className="text-[#D3D3D3] text-[15px] md:text-[16px] leading-[26px] max-w-[900px] mx-auto">
            Users now switch between smartphones, tablets, and foldable devices.
            Our responsive UI/UX design services ensure your app works perfectly
            across all devices, boosting confidence and satisfaction.
          </p>
        </div>

        {/* Single Centered Image */}
        <div className="flex justify-center items-center">
          <div className="group relative w-full max-w-[1000px] h-[800px] md:h-[1000px] lg:h-[900px]">
            <Image
              src="/Website/WebnexDesignsAppDesignServices/original-2febba5ab18dd39abacb8c37d051a851.png"
              alt="Responsive UI/UX Design Services"
              fill
              priority
              sizes="(min-width:1024px) 1000px, 100vw"
              className="object-contain transition-transform duration-700 ease-out group-hover:scale-105 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
