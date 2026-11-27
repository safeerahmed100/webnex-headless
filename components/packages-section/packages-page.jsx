"use client";

import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/packages-section/hero";
import { PackagesList } from "@/components/packages-section/packages-list";
import { FAQ } from "@/components/packages-section/faq";
import { CTA } from "@/components/packages-section/cta";
import { useState } from "react";
import { Pricing } from "@/components/sections/pricing";

export default function PackagesPage({ faqItems = null }) {
  const [activeCategory, setActiveCategory] = useState("website");

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        {/* <PackagesList
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        /> */}

        <Pricing />
        <FAQ items={faqItems} />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
