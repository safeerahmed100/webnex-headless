import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/game-development-section/hero";
import { PrototypeDesign } from "@/components/game-development-section/prototype-design";
import { ProcessWorkflow } from "@/components/game-development-section/process-workflow";
import { Features } from "@/components/game-development-section/features";
import { MobileUIUX } from "@/components/game-development-section/mobile-ui-ux";
import { AndroidDesign } from "@/components/game-development-section/android-design";
import { BenefitsOfWorking } from "@/components/game-development-section/benefits-of-working";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/game-development-section/experience";
import { Testimonials } from "@/components/game-development-section/testimonials";
import { FAQ } from "@/components/game-development-section/faq";
import { CTA } from "@/components/game-development-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Custom Game Development Services USA | Webnex Designs",
  description:
    "Webnex Designs is a professional service for game development in the USA. Get custom 2D & 3D mobile, PC, and console game development solutions today.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/game-development",
  },
};

const PAGE_PATH = "/services/game-development";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function GameDevelopmentPage() {
  const content = await getPageContentMap(PAGE_PATH);
  const faqs = await getFaqs(PAGE_PATH);

  return (
    <ContentProvider content={content}>
      <div className="min-h-screen bg-black">
        <SeoSchema path={PAGE_PATH} />
        <Header />
        <main>
          <Hero />
          <PrototypeDesign />
          <ProcessWorkflow />
          <Features />
          <MobileUIUX />
          <AndroidDesign />
          <BenefitsOfWorking />
          <Pricing />
          {/* <Experience /> */}
          <Testimonials />
          <FAQ items={faqs} />
          <CTA />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
