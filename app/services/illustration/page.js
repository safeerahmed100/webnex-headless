import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/illustration-section/hero";
import { AgencyIntro } from "@/components/illustration-section/agency-intro";
import { Features } from "@/components/illustration-section/features";
import { CustomUIUX } from "@/components/illustration-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/illustration-section/process-workflow";
import { ResponsiveUIUX } from "@/components/illustration-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/illustration-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/illustration-section/developing-designs";
import { AndroidDesign } from "@/components/illustration-section/android-design";
import { MobileUIUX } from "@/components/illustration-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/illustration-section/prototype-design";
import { Projects } from "@/components/illustration-section/projects";
import { Pricing } from "@/components/illustration-section/pricing";
import { Experience } from "@/components/illustration-section/experience";
import { StatsLogos } from "@/components/illustration-section/stats-logos";
import { Testimonials } from "@/components/illustration-section/testimonials";
import { TrustedEcommerce } from "@/components/illustration-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/illustration-section/benefits-of-working";
import { BrandPotential } from "@/components/illustration-section/brand-potential";
import { FAQ } from "@/components/illustration-section/faq";
import { Blog } from "@/components/illustration-section/blog";
import { CTA } from "@/components/illustration-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Professional Illustration Design | Custom Digital Art Services",
  description:
    "Bring your ideas to life with custom illustration design. Webnex Designs delivers illustrations, character design and creative visuals tailored to your brand.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/illustration",
  },
};

const PAGE_PATH = "/services/illustration";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function IllustrationPage() {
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
          <FAQ items={faqs} />
          <CTA />
          {/* <Testimonials /> */}
          {/* <BrandPotential /> */}
          {/* <Blog /> */}
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
