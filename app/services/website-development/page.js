import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/website-development-section/hero";
import { AgencyIntro } from "@/components/website-development-section/agency-intro";
import { Features } from "@/components/website-development-section/features";
import { CustomUIUX } from "@/components/website-development-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/website-development-section/process-workflow";
import { ResponsiveUIUX } from "@/components/website-development-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/website-development-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/website-development-section/developing-designs";
import { AndroidDesign } from "@/components/website-development-section/android-design";
import { MobileUIUX } from "@/components/website-development-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/website-development-section/prototype-design";
import { Projects } from "@/components/website-development-section/projects";
// import { Pricing } from "@/components/website-development-section/pricing";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/website-development-section/experience";
import { StatsLogos } from "@/components/website-development-section/stats-logos";
import { Testimonials } from "@/components/website-development-section/testimonials";
import { TrustedEcommerce } from "@/components/website-development-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/website-development-section/benefits-of-working";
import { BrandPotential } from "@/components/website-development-section/brand-potential";
import { FAQ } from "@/components/website-development-section/faq";
import { Blog } from "@/components/website-development-section/blog";
import { CTA } from "@/components/website-development-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Affordable Website Development Solutions USA | Webnex Designs",
  description:
    "Webnex Designs is a professional service for developing websites in the USA. Get affordable, mobile-friendly and custom web development solutions today.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/website-development",
  },
};

const PAGE_PATH = "/services/website-development";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function WebsiteDevelopmentPage() {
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
          <ProcessWorkflow />
          <Features />
          <MobileUIUX />
          <AndroidDesign />
          <BenefitsOfWorking />
          {/* <DevelopingDesigns /> */}
          {/* <CustomUIUX /> */}
          {/* <TrustedEcommerce /> */}
          {/* <ResponsiveUIUX /> */}
          {/* <MobileAppDesignTrends /> */}

          {/* <Projects /> */}
          <Pricing />
          <Experience />
          {/* <StatsLogos /> */}
          <Testimonials />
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
