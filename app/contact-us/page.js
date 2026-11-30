import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/contact-us-section/hero";
import { AgencyIntro } from "@/components/contact-us-section/agency-intro";
import { Features } from "@/components/contact-us-section/features";
import { CustomUIUX } from "@/components/contact-us-section/custom-ui-ux";
import { ProcessWorkflow } from "@/components/contact-us-section/process-workflow";
import { ResponsiveUIUX } from "@/components/contact-us-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/contact-us-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/contact-us-section/developing-designs";
import { AndroidDesign } from "@/components/contact-us-section/android-design";
import { MobileUIUX } from "@/components/contact-us-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/contact-us-section/prototype-design";
import { Projects } from "@/components/contact-us-section/projects";
import { Pricing } from "@/components/contact-us-section/pricing";
import { Experience } from "@/components/contact-us-section/experience";
import { StatsLogos } from "@/components/contact-us-section/stats-logos";
import { Testimonials } from "@/components/contact-us-section/testimonials";
import { TrustedEcommerce } from "@/components/contact-us-section/trusted-ecommerce";
import { BenefitsOfWorking } from "@/components/contact-us-section/benefits-of-working";
import { BrandPotential } from "@/components/contact-us-section/brand-potential";
import { FAQ } from "@/components/sections/faq";
import { Blog } from "@/components/contact-us-section/blog";
import { CTA } from "@/components/contact-us-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Let's Connect | Webnex Designs",
  description:
    "Have an idea or need guidance? Reach out to our creative team—we're here to collaborate, listen, and bring your vision to life.",
  alternates: {
    canonical: "https://webnexdesigns.com/contact-us",
  },
};

const PAGE_PATH = "/contact-us";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function ContactUsPage() {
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
          {/* <ProcessWorkflow /> */}
          {/* <Features /> */}
          {/* <AndroidDesign /> */}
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
