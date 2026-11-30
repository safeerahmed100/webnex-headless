import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/cloud-computing-section/hero";
import { PrototypeDesign } from "@/components/cloud-computing-section/prototype-design";
import { ProcessWorkflow } from "@/components/cloud-computing-section/process-workflow";
import { Features } from "@/components/cloud-computing-section/features";
import { MobileUIUX } from "@/components/cloud-computing-section/mobile-ui-ux";
import { AndroidDesign } from "@/components/cloud-computing-section/android-design";
import { BenefitsOfWorking } from "@/components/cloud-computing-section/benefits-of-working";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/cloud-computing-section/experience";
import { Testimonials } from "@/components/cloud-computing-section/testimonials";
import { FAQ } from "@/components/cloud-computing-section/faq";
import { CTA } from "@/components/cloud-computing-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Cloud Computing Services USA | Webnex Designs",
  description:
    "Webnex Designs offers enterprise cloud computing, AWS/GCP/Azure migration, DevOps automation, and managed cloud infrastructure services in the USA.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/cloud-computing",
  },
};

const PAGE_PATH = "/services/cloud-computing";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function CloudComputingPage() {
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

          <Testimonials />
          <FAQ items={faqs} />
          <CTA />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
