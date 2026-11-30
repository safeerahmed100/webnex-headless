import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/blockchain-development-section/hero";
import { PrototypeDesign } from "@/components/blockchain-development-section/prototype-design";
import { ProcessWorkflow } from "@/components/blockchain-development-section/process-workflow";
import { Features } from "@/components/blockchain-development-section/features";
import { MobileUIUX } from "@/components/blockchain-development-section/mobile-ui-ux";
import { AndroidDesign } from "@/components/blockchain-development-section/android-design";
import { BenefitsOfWorking } from "@/components/blockchain-development-section/benefits-of-working";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/blockchain-development-section/experience";
import { Testimonials } from "@/components/blockchain-development-section/testimonials";
import { FAQ } from "@/components/blockchain-development-section/faq";
import { CTA } from "@/components/blockchain-development-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Blockchain Development Services USA | Webnex Designs",
  description:
    "Webnex Designs provides audited smart contract development, Web3 dApps, DeFi protocol development, and custom blockchain solutions in the USA.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/blockchain-development",
  },
};

const PAGE_PATH = "/services/blockchain-development";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function BlockchainDevelopmentPage() {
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
