import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/motion-graphics-section/hero";
import { AgencyIntro } from "@/components/motion-graphics-section/agency-intro";
import { Features } from "@/components/motion-graphics-section/features";
import { CustomUIUX } from "@/components/motion-graphics-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/motion-graphics-section/process-workflow";
import { ResponsiveUIUX } from "@/components/motion-graphics-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/motion-graphics-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/motion-graphics-section/developing-designs";
import { AndroidDesign } from "@/components/motion-graphics-section/android-design";
import { MobileUIUX } from "@/components/motion-graphics-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/motion-graphics-section/prototype-design";
import { Projects } from "@/components/motion-graphics-section/projects";
import { Pricing } from "@/components/motion-graphics-section/pricing";
import { Experience } from "@/components/motion-graphics-section/experience";
import { StatsLogos } from "@/components/motion-graphics-section/stats-logos";
import { Testimonials } from "@/components/motion-graphics-section/testimonials";
import { TrustedEcommerce } from "@/components/motion-graphics-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/motion-graphics-section/benefits-of-working";
import { BrandPotential } from "@/components/motion-graphics-section/brand-potential";
import { FAQ } from "@/components/motion-graphics-section/faq";
import { Blog } from "@/components/motion-graphics-section/blog";
import { CTA } from "@/components/motion-graphics-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Motion Graphics Services Webnex Designs USA",
  description:
    "Webnex Designs is the provider of motion graphics services, 2D and 3D motion graphic animation, and explainer video production services in the USA.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/motion-graphics",
  },
};

const PAGE_PATH = "/services/motion-graphics";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function MotionGraphicsPage() {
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
          {/* <MobileUIUX /> */}
          <Features />
          <BenefitsOfWorking />
          <AndroidDesign />
          <ProcessWorkflow />
          {/* <CustomUIUX /> */}
          {/* <TrustedEcommerce /> */}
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
