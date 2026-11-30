import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/logo-design-section/hero";
import { AgencyIntro } from "@/components/logo-design-section/agency-intro";
import { Features } from "@/components/logo-design-section/features";
import { CustomUIUX } from "@/components/logo-design-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/logo-design-section/process-workflow";
import { ResponsiveUIUX } from "@/components/logo-design-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/logo-design-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/logo-design-section/developing-designs";
import { AndroidDesign } from "@/components/logo-design-section/android-design";
import { MobileUIUX } from "@/components/logo-design-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/logo-design-section/prototype-design";
import { Projects } from "@/components/logo-design-section/projects";
import { Pricing } from "@/components/logo-design-section/pricing";
import { Experience } from "@/components/logo-design-section/experience";
import { StatsLogos } from "@/components/logo-design-section/stats-logos";
import { Testimonials } from "@/components/logo-design-section/testimonials";
import { TrustedEcommerce } from "@/components/logo-design-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/logo-design-section/benefits-of-working";
import { BrandPotential } from "@/components/logo-design-section/brand-potential";
import { FAQ } from "@/components/logo-design-section/faq";
import { Blog } from "@/components/logo-design-section/blog";
import { CTA } from "@/components/logo-design-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Logo Design Services | Webnex Designs",
  description:
    "We design high-quality, brand-focused logos for new and established companies. Get custom, professional logo design services at competitive prices.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/logo-design",
  },
};

const PAGE_PATH = "/services/logo-design";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function LogoDesignPage() {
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
          <PrototypeDesign />
          <MobileUIUX />
          <ProcessWorkflow />
          {/* <Features /> */}
          {/* <AndroidDesign /> */}
          <CustomUIUX />
          <TrustedEcommerce />
          {/* <BenefitsOfWorking /> */}
          {/* <ResponsiveUIUX /> */}
          {/* <MobileAppDesignTrends /> */}
          {/* <DevelopingDesigns /> */}
          {/* <Projects /> */}
          {/* <Pricing /> //// */}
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
