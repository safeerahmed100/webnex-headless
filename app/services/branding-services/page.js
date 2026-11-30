import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/branding-services-section/hero";
import { PrototypeDesign } from "@/components/branding-services-section/prototype-design";
import { ProcessWorkflow } from "@/components/branding-services-section/process-workflow";
import { Features } from "@/components/branding-services-section/features";
import { MobileUIUX } from "@/components/branding-services-section/mobile-ui-ux";
import { AndroidDesign } from "@/components/branding-services-section/android-design";
import { BenefitsOfWorking } from "@/components/branding-services-section/benefits-of-working";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/branding-services-section/experience";
import { Testimonials } from "@/components/branding-services-section/testimonials";
import { FAQ } from "@/components/branding-services-section/faq";
import { CTA } from "@/components/branding-services-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Branding Services USA | Webnex Designs",
  description:
    "Webnex Designs offers professional branding services in the USA, including logo design, brand positioning, identity manuals, packaging, and visual style guides.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/branding-services",
  },
};

const PAGE_PATH = "/services/branding-services";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function BrandingServicesPage() {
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
