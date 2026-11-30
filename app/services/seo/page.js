import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/seo-section/hero";
import { AgencyIntro } from "@/components/seo-section/agency-intro";
import { Features } from "@/components/seo-section/features";
import { CustomUIUX } from "@/components/seo-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/seo-section/process-workflow";
import { ResponsiveUIUX } from "@/components/seo-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/seo-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/seo-section/developing-designs";
import { AndroidDesign } from "@/components/seo-section/android-design";
import { MobileUIUX } from "@/components/seo-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/seo-section/prototype-design";
import { Projects } from "@/components/seo-section/projects";
import { Pricing } from "@/components/seo-section/pricing";
import { Experience } from "@/components/seo-section/experience";
import { StatsLogos } from "@/components/seo-section/stats-logos";
import { Testimonials } from "@/components/seo-section/testimonials";
import { TrustedEcommerce } from "@/components/seo-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/seo-section/benefits-of-working";
import { BrandPotential } from "@/components/seo-section/brand-potential";
import { FAQ } from "@/components/seo-section/faq";
import { Blog } from "@/components/seo-section/blog";
import { CTA } from "@/components/seo-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Affordable SEO Services in USA | Best SEO Services USA",
  description:
    "Webnex Designs offers SEO services in the USA, including technical SEO, on-page SEO, local SEO, and audits to deliver measurable growth for your business.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/seo",
  },
};

const PAGE_PATH = "/services/seo";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function SEOPage() {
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
          <Features />
          <AndroidDesign />
          <BenefitsOfWorking />
          <DevelopingDesigns />
          <CustomUIUX />
          <TrustedEcommerce />
          {/* <ResponsiveUIUX /> */}
          <MobileAppDesignTrends />
          <ProcessWorkflow />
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
