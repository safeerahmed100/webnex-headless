"use client";

export function ProcessWorkflow() {
  return (
    <section
      className="bg-black text-white"
      style={{ fontWeight: 400, marginTop: 50 }}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2
            className="uppercase leading-[1.1] tracking-[-0.5px] text-[36px] md:text-[52px] xl:text-[64px] mb-6"
            style={{
              fontFamily:
                "Boldonse, Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            <span className="text-white">Our </span>{" "}
            <span className="text-[#2D7CFF]"> Mobile App Development </span>
            <span className="text-white"> Process</span>
          </h2>
          <p className="text-[#fff] text-[15px] md:text-[16px]  max-w-[900px] mx-auto text-center">
            We take a step-by-step process to ensure that your site is
            constructed to high standards. <br />
            {/* <span className="text-[#fff] text-[15px] md:text-[16px]  max-w-[900px] mx-auto text-center">
              every logo is just what you expect:
            </span> */}
          </p>
        </div>

        {/* Flow container (isolate creates z-index context for the overlay) */}
        <div
          className="relative isolate mx-auto max-w-[1240px] px-4"
          style={{ minHeight: "420px" }}
        >
          {/* SVG CONNECTORS (absolute overlay; desktop only) */}
          {/* Assumptions: card height = 160, vertical gap = 48 (gap-y-12), horizontal gap = 48 (gap-x-12) */}
          <svg
            className="pointer-events-none absolute top-0 left-0"
            width="100%"
            height="500"
            viewBox="0 0 1000 420"
            preserveAspectRatio="none"
            style={{
              zIndex: 1,
            }}
          >
            {/* Measurements (approx):
                - Three columns, each ~ 1/3 of width; centers at ~ 1/6, 1/2, 5/6 (x)
                - Top row centers y ≈ 160/2 = 80
                - Bottom row centers y ≈ 160 + 48 + 160/2 = 264
                - Flow: Discovery (left) → Research (center) → Writing (right) → Editing (right bottom) → Delivery (left bottom)
            */}
            {/* Top connectors: Discovery → Research → Writing */}
            <line
              x1="166.6"
              y1="110"
              x2="500"
              y2="110"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <line
              x1="480"
              y1="110"
              x2="800"
              y2="110"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            {/* Vertical drop from Writing (right top) to Editing (right bottom) */}
            <line
              x1="853.3"
              y1="80"
              x2="853.3"
              y2="400"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            {/* Bottom horizontal from Editing (right) to Delivery (left) */}
            <line
              x1="900"
              y1="380"
              x2="480"
              y2="380"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
          </svg>

          {/* CARDS */}
          {/* TOP ROW */}
          <div
            className="relative z-10"
            style={{ display: "flex", gap: "60px", marginBottom: "80px" }}
          >
            {/* Discovery */}
            <div className="relative" style={{ flex: 1 }}>
              <div
                className="bg-[#1a1a1a] rounded-[20px] p-6 border border-[#333] hover:border-[#2D7CFF] transition-all duration-300 flex flex-col justify-center shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
                style={{ height: "252px" }}
              >
                <h3
                  className="text-white text-[20px] lg:text-[22px] font-bold mb-3 text-center"
                  style={{
                    fontFamily:
                      "Boldonse, Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                  }}
                >
                  Discovery & Planning
                </h3>
                <p className="text-[#D3D3D3] text-[18px] lg:text-[20px] leading-[20px] text-center">
                  We understand what you want to accomplish and map out the
                  plan.
                </p>
              </div>
            </div>

            {/* Research */}
            <div className="relative" style={{ flex: 1 }}>
              <div
                className="bg-[#1a1a1a] rounded-[20px] p-6 border border-[#333] hover:border-[#2D7CFF] transition-all duration-300 flex flex-col justify-center shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
                style={{ height: "252px" }}
              >
                <h3
                  className="text-white text-[20px] lg:text-[22px] font-bold mb-3 text-center"
                  style={{
                    fontFamily:
                      "Boldonse, Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                  }}
                >
                  Wireframing & Design
                </h3>
                <p className="text-[#D3D3D3] text-[18px] lg:text-[20px] leading-[20px] text-center">
                  Representing layouts and user flows visually.
                </p>
              </div>
            </div>

            {/* Writing */}
            <div className="relative" style={{ flex: 1 }}>
              <div
                className="bg-[#1a1a1a] rounded-[20px] p-6 border border-[#333] hover:border-[#2D7CFF] transition-all duration-300 flex flex-col justify-center shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
                style={{ height: "252px" }}
              >
                <h3
                  className="text-white text-[20px] lg:text-[22px] font-bold mb-3 text-center"
                  style={{
                    fontFamily:
                      "Boldonse, Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                  }}
                >
                  Development
                </h3>
                <p className="text-[#D3D3D3] text-[18px] lg:text-[20px]  leading-[20px] text-center">
                  Secure and scalable apps that match your needs.
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM ROW */}
          <div
            className="relative z-10"
            style={{ display: "flex", gap: "60px" }}
          >
            {/* Delivery (left) */}
            <div style={{ flex: 1 }}></div>

            {/* spacer */}

            {/* Editing (right) */}
            <div style={{ flex: 1 }}>
              <div
                className="bg-[#1a1a1a] rounded-[20px] p-6 border border-[#333] hover:border-[#2D7CFF] transition-all duration-300 flex flex-col justify-center shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
                style={{ height: "252px" }}
              >
                <h3
                  className="text-white text-[20px] lg:text-[22px] font-bold mb-3 text-center"
                  style={{
                    fontFamily:
                      "Boldonse, Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                  }}
                >
                  Launch & Support
                </h3>
                <p className="text-[#D3D3D3] text-[18px] lg:text-[20px] leading-[20px] text-center">
                  Delivering your app and providing ongoing support.
                </p>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div
                className="bg-[#1a1a1a] rounded-[20px] p-6 border border-[#333] hover:border-[#2D7CFF] transition-all duration-300 flex flex-col justify-center shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
                style={{ height: "252px" }}
              >
                <h3
                  className="text-white text-[20px] lg:text-[22px] font-bold mb-3 text-center"
                  style={{
                    fontFamily:
                      "Boldonse, Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                  }}
                >
                  Testing
                </h3>
                <p className="text-[#D3D3D3] text-[18px] lg:text-[20px] leading-[20px] text-center">
                  Quality, functionality, and performance testing.
                </p>
              </div>
            </div>
          </div>

          {/* Spacer to ensure SVG has room (matches viewBox height) */}
          <div style={{ height: 40 }} />
        </div>
        {/* <div className="flex justify-center items-center text-center">
          <h6
            className="text-[#fff] text-[18px] md:text-[20px] leading-[24px] max-w-[960px] font-semibold"
            style={{
              fontFamily:
                "Boldonse, Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            }}
          >
            This open-ended process makes you engaged throughout all phases and
            has an efficient and easy design process.
          </h6>
        </div> */}
      </div>
    </section>
  );
}
