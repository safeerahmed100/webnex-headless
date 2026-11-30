import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/merchandise-design-section/hero";
import { AgencyIntro } from "@/components/merchandise-design-section/agency-intro";
import { Features } from "@/components/merchandise-design-section/features";
import { CustomUIUX } from "@/components/merchandise-design-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/merchandise-design-section/process-workflow";
import { ResponsiveUIUX } from "@/components/merchandise-design-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/merchandise-design-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/merchandise-design-section/developing-designs";
import { AndroidDesign } from "@/components/merchandise-design-section/android-design";
import { MobileUIUX } from "@/components/merchandise-design-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/merchandise-design-section/prototype-design";
import { Projects } from "@/components/merchandise-design-section/projects";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/merchandise-design-section/experience";
import { StatsLogos } from "@/components/merchandise-design-section/stats-logos";
import { Testimonials } from "@/components/merchandise-design-section/testimonials";
import { TrustedEcommerce } from "@/components/merchandise-design-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/merchandise-design-section/benefits-of-working";
import { BrandPotential } from "@/components/merchandise-design-section/brand-potential";
import { FAQ } from "@/components/merchandise-design-section/faq";
import { Blog } from "@/components/merchandise-design-section/blog";
import { CTA } from "@/components/merchandise-design-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Webnex Designs – Custom Merchandise Design Services in USA",
  description:
    "Webnex Designs offers professional merchandise designing services, including designing custom clothes, patches, caps, packaging, and printing in the USA.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/merchandise-design",
  },
};

const PAGE_PATH = "/services/merchandise-design";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function MerchandiseDesignPage() {
  const content = await getPageContentMap(PAGE_PATH);
  const faqs = await getFaqs(PAGE_PATH);

  return (
    <ContentProvider content={content}>
      <div className="min-h-screen">
        <SeoSchema path={PAGE_PATH} />
        <Header />
        <main>
          <Hero />
          {/* <AgencyIntro /> */}
          <PrototypeDesign />
          {/* <ProcessWorkflow /> */}
          <Features />
          <Projects />
          <Pricing />
          <Experience />
          {/* <StatsLogos /> */}
          {/* <Testimonials /> */}
          {/* <BrandPotential /> */}
          <FAQ items={faqs} />
          {/* <Blog /> */}
          <CTA />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
