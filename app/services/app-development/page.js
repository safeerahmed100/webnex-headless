import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/app-development-section/hero";
import { AgencyIntro } from "@/components/app-development-section/agency-intro";
import { Features } from "@/components/app-development-section/features";
import { CustomUIUX } from "@/components/app-development-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/app-development-section/process-workflow";
import { ResponsiveUIUX } from "@/components/app-development-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/app-development-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/app-development-section/developing-designs";
import { AndroidDesign } from "@/components/app-development-section/android-design";
import { MobileUIUX } from "@/components/app-development-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/app-development-section/prototype-design";
import { Projects } from "@/components/app-development-section/projects";
import { Pricing } from "@/components/app-development-section/pricing";
import { Experience } from "@/components/app-development-section/experience";
import { StatsLogos } from "@/components/app-development-section/stats-logos";
import { Testimonials } from "@/components/app-development-section/testimonials";
import { TrustedEcommerce } from "@/components/app-development-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/app-development-section/benefits-of-working";
import { BrandPotential } from "@/components/app-development-section/brand-potential";
import { FAQ } from "@/components/app-development-section/faq";
import { Blog } from "@/components/app-development-section/blog";
import { CTA } from "@/components/app-development-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Webnex Designs | Mobile App Development Company USA",
  description:
    "Webnex Designs provides cross-platform, Android, and iOS apps. A trusted mobile app development company in USA with offices in Dallas, Houston, and more.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/app-development",
  },
};

const PAGE_PATH = "/services/app-development";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function AppDevelopmentPage() {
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
          <Features />
          <AndroidDesign />
          <ProcessWorkflow />
          {/* <MobileUIUX /> */}
          {/* <BenefitsOfWorking /> */}
          {/* <DevelopingDesigns /> */}
          {/* <CustomUIUX /> */}
          {/* <TrustedEcommerce /> */}
          {/* <ResponsiveUIUX /> */}
          {/* <MobileAppDesignTrends /> */}

          {/* <Projects /> */}
          {/* <Pricing /> */}
          <Experience />
          {/* <StatsLogos /> */}
          {/* <Testimonials /> */}
          <FAQ items={faqs} />
          <CTA />
          {/* <BrandPotential /> */}
          {/* <Blog /> */}
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
