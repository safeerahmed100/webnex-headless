import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/marketing-collateral-section/hero";
import { AgencyIntro } from "@/components/marketing-collateral-section/agency-intro";
import { Features } from "@/components/marketing-collateral-section/features";
import { CustomUIUX } from "@/components/marketing-collateral-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/marketing-collateral-section/process-workflow";
import { ResponsiveUIUX } from "@/components/marketing-collateral-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/marketing-collateral-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/marketing-collateral-section/developing-designs";
import { AndroidDesign } from "@/components/marketing-collateral-section/android-design";
import { MobileUIUX } from "@/components/marketing-collateral-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/marketing-collateral-section/prototype-design";
import { Projects } from "@/components/marketing-collateral-section/projects";
import { Pricing } from "@/components/marketing-collateral-section/pricing";
import { Experience } from "@/components/marketing-collateral-section/experience";
import { StatsLogos } from "@/components/marketing-collateral-section/stats-logos";
import { Testimonials } from "@/components/marketing-collateral-section/testimonials";
import { TrustedEcommerce } from "@/components/marketing-collateral-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/marketing-collateral-section/benefits-of-working";
import { BrandPotential } from "@/components/marketing-collateral-section/brand-potential";
import { FAQ } from "@/components/marketing-collateral-section/faq";
import { Blog } from "@/components/marketing-collateral-section/blog";
import { CTA } from "@/components/marketing-collateral-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Digital Marketing Collateral Webnex Designs",
  description:
    "Have professional marketing collateral designed to take your brand to the next level. Webnex Designs produces marketing materials, such as brochures and flyers.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/marketing-collateral",
  },
};

const PAGE_PATH = "/services/marketing-collateral";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function MarketingCollateralPage() {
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
          <MobileUIUX />
          <ProcessWorkflow />
          <Features />
          {/* <AndroidDesign /> */}
          {/* <CustomUIUX /> */}
          {/* <TrustedEcommerce /> */}
          {/* <BenefitsOfWorking /> */}
          {/* <ResponsiveUIUX /> */}
          {/* <MobileAppDesignTrends /> */}
          {/* <DevelopingDesigns /> */}
          {/* <Projects /> */}
          {/* <Pricing /> */}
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
