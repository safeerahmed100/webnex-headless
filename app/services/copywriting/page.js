import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/copywriting-section/hero";
import { AgencyIntro } from "@/components/copywriting-section/agency-intro";
import { Features } from "@/components/copywriting-section/features";
import { CustomUIUX } from "@/components/copywriting-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/copywriting-section/process-workflow";
import { ResponsiveUIUX } from "@/components/copywriting-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/copywriting-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/copywriting-section/developing-designs";
import { AndroidDesign } from "@/components/copywriting-section/android-design";
import { MobileUIUX } from "@/components/copywriting-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/copywriting-section/prototype-design";
import { Projects } from "@/components/copywriting-section/projects";
import { Pricing } from "@/components/copywriting-section/pricing";
import { Experience } from "@/components/copywriting-section/experience";
import { StatsLogos } from "@/components/copywriting-section/stats-logos";
import { Testimonials } from "@/components/copywriting-section/testimonials";
import { BrandPotential } from "@/components/copywriting-section/brand-potential";
import { FAQ } from "@/components/copywriting-section/faq";
import { Blog } from "@/components/copywriting-section/blog";
import { CTA } from "@/components/copywriting-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Copywriting Services | Professional Copywriting Agency USA",
  description:
    "Boost sales with our expert copywriting services. Hire a professional copywriting agency in the USA for SEO-friendly, engaging, and result-driven content.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/copywriting",
  },
};

const PAGE_PATH = "/services/copywriting";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function CopywritingPage() {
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
          <Features />
          {/* <AndroidDesign /> */}
          <MobileUIUX />
          <PrototypeDesign />
          <CustomUIUX />
          <ProcessWorkflow />
          {/* <ResponsiveUIUX /> */}
          {/* <MobileAppDesignTrends /> */}
          {/* <DevelopingDesigns /> */}
          {/* <Projects /> */}
          {/* <Pricing /> */}
          <Experience />
          {/* <StatsLogos /> */}
          <FAQ items={faqs} />
          {/* <Testimonials /> */}
          {/* <BrandPotential /> */}
          {/* <Blog /> */}
          <CTA />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
