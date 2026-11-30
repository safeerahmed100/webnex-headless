import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/digital-marketing-section/hero";
import { AgencyIntro } from "@/components/digital-marketing-section/agency-intro";
import { Features } from "@/components/digital-marketing-section/features";
import { Projects } from "@/components/digital-marketing-section/projects";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/digital-marketing-section/experience";
import { StatsLogos } from "@/components/digital-marketing-section/stats-logos";
import { Testimonials } from "@/components/digital-marketing-section/testimonials";
import { BrandPotential } from "@/components/digital-marketing-section/brand-potential";
import { FAQ } from "@/components/digital-marketing-section/faq";
import { Blog } from "@/components/digital-marketing-section/blog";
import { CTA } from "@/components/digital-marketing-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Online Marketing Specialist, Best Online Marketing Company USA.",
  description:
    "Webnex Designs: Your reliable digital marketer. We are the best in the USA in digital marketing, including SEO, social media marketing, and branding",
  alternates: {
    canonical: "https://webnexdesigns.com/services/digital-marketing",
  },
};

const PAGE_PATH = "/services/digital-marketing";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function DigitalMarketingPage() {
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
          <Projects />
          <Pricing />
          <Experience />
          {/* <StatsLogos /> */}
          {/* <Testimonials /> */}
          <FAQ items={faqs} />
          {/* <BrandPotential /> */}
          {/* <Blog /> */}
          <CTA />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
