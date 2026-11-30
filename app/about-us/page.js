import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/about-us-section/hero";
import { AgencyIntro } from "@/components/about-us-section/agency-intro";
import { Features } from "@/components/about-us-section/features";
import { CustomUIUX } from "@/components/about-us-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/about-us-section/process-workflow";
import { ResponsiveUIUX } from "@/components/about-us-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/about-us-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/about-us-section/developing-designs";
import { AndroidDesign } from "@/components/about-us-section/android-design";
import { MobileUIUX } from "@/components/about-us-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/about-us-section/prototype-design";
import { Projects } from "@/components/about-us-section/projects";
import { Pricing } from "@/components/about-us-section/pricing";
import { Experience } from "@/components/about-us-section/experience";
import { StatsLogos } from "@/components/about-us-section/stats-logos";
import { Testimonials } from "@/components/about-us-section/testimonials";
import { TrustedEcommerce } from "@/components/about-us-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/about-us-section/benefits-of-working";
import { BrandPotential } from "@/components/about-us-section/brand-potential";
import { FAQ } from "@/components/about-us-section/faq";
import { Blog } from "@/components/about-us-section/blog";
import { CTA } from "@/components/about-us-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "About Webnex Designs | Creative Experts",
  description:
    "We are a results-driven branding and digital agency delivering creative design, development, and marketing solutions for businesses of all sizes.",
  alternates: {
    canonical: "https://webnexdesigns.com/about-us",
  },
};

const PAGE_PATH = "/about-us";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function AboutUsPage() {
  const content = await getPageContentMap(PAGE_PATH);
  const faqs = await getFaqs(PAGE_PATH);

  return (
    <ContentProvider content={content}>
      <div className="about-us-page-wrapper min-h-screen">
        <SeoSchema path={PAGE_PATH} />
        <Header />
        <main>
          <Hero />
          <PrototypeDesign />
          <MobileUIUX />
          <Experience />
          <FAQ items={faqs} />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
