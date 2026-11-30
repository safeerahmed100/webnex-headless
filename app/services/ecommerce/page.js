import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/ecommerce-section/hero";
import { AgencyIntro } from "@/components/ecommerce-section/agency-intro";
import { Features } from "@/components/ecommerce-section/features";
import { CustomUIUX } from "@/components/ecommerce-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/ecommerce-section/process-workflow";
import { ResponsiveUIUX } from "@/components/ecommerce-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/ecommerce-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/ecommerce-section/developing-designs";
import { AndroidDesign } from "@/components/ecommerce-section/android-design";
import { MobileUIUX } from "@/components/ecommerce-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/ecommerce-section/prototype-design";
import { Projects } from "@/components/ecommerce-section/projects";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/ecommerce-section/experience";
import { StatsLogos } from "@/components/ecommerce-section/stats-logos";
import { Testimonials } from "@/components/ecommerce-section/testimonials";
import { TrustedEcommerce } from "@/components/ecommerce-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/ecommerce-section/benefits-of-working";
import { BrandPotential } from "@/components/ecommerce-section/brand-potential";
import { FAQ } from "@/components/ecommerce-section/faq";
import { Blog } from "@/components/ecommerce-section/blog";
import { CTA } from "@/components/ecommerce-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Webnex Designs – E-Commerce & Shopify Development Services.",
  description:
    "Webnex Designs  delivers custom e-commerce and Shopify development solutions that boost sales, enhance user experience, and scale with your business.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/ecommerce",
  },
};

const PAGE_PATH = "/services/ecommerce";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function EcommercePage() {
  const content = await getPageContentMap(PAGE_PATH);
  const faqs = await getFaqs(PAGE_PATH);

  return (
    <ContentProvider content={content}>
      <div className="min-h-screen">
        <SeoSchema path={PAGE_PATH} />
        <Header />
        <main>
          <Hero />
          <AgencyIntro />
          <ProcessWorkflow />
          {/* <Features /> */}
          {/* <AndroidDesign /> */}
          <MobileUIUX />
          <PrototypeDesign />
          <CustomUIUX />
          <TrustedEcommerce />
          <Pricing />
          <Experience />
          {/* <StatsLogos /> */}
          <FAQ items={faqs} />
          <Testimonials />
          {/* <BrandPotential /> */}
          {/* <Blog /> */}
          {/* <CTA /> */}
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
