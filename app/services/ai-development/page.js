import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/ai-development-section/hero";
import { PrototypeDesign } from "@/components/ai-development-section/prototype-design";
import { ProcessWorkflow } from "@/components/ai-development-section/process-workflow";
import { Features } from "@/components/ai-development-section/features";
import { MobileUIUX } from "@/components/ai-development-section/mobile-ui-ux";
import { AndroidDesign } from "@/components/ai-development-section/android-design";
import { BenefitsOfWorking } from "@/components/ai-development-section/benefits-of-working";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/ai-development-section/experience";
import { Testimonials } from "@/components/ai-development-section/testimonials";
import { FAQ } from "@/components/ai-development-section/faq";
import { CTA } from "@/components/ai-development-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "AI Development Services USA | Webnex Designs",
  description:
    "Webnex Designs offers enterprise AI development services in the USA, including custom LLMs, RAG search pipelines, predictive ML models, and autonomous AI agents.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/ai-development",
  },
};

const PAGE_PATH = "/services/ai-development";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function AIDevelopmentPage() {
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
