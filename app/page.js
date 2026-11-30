import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/sections/hero";
import { ServicesRibbon } from "@/components/sections/services-ribbon";
import { AgencyIntro } from "@/components/sections/agency-intro";
import { Features } from "@/components/sections/features";
import { Projects } from "@/components/sections/projects";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/sections/experience";
import { StatsLogos } from "@/components/sections/stats-logos";
import { Testimonials } from "@/components/sections/testimonials";
import { BrandPotential } from "@/components/sections/brand-potential";
import { FAQ } from "@/components/sections/faq";
import { Blog } from "@/components/sections/blog";
import { CTA } from "@/components/sections/cta";
import { Newsletter } from "@/components/sections/newsletter";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Digital Brand Development Agency | Webnex Designs",
  description:
    "Webnex Designs offers creative branding, web development, app development, SEO, and digital marketing services to help your business grow and stand out online.",
  alternates: {
    canonical: "https://webnexdesigns.com",
  },
};

const PAGE_PATH = "/";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function Home() {
  const content = await getPageContentMap(PAGE_PATH);
  const faqs = await getFaqs(PAGE_PATH);

  return (
    <ContentProvider content={content}>
      <div className="min-h-screen">
        <SeoSchema path={PAGE_PATH} />
        <Header />
        <main>
          <Hero />
          <ServicesRibbon />
          <AgencyIntro />
          <Features />
          {/* <Projects /> */}
          <Pricing />
          {/* <Experience /> */}
          <StatsLogos />
          <Testimonials />
          {/* <BrandPotential /> */}
          <FAQ items={faqs} />
          {/* <Blog /> */}
          {/* <CTA /> */}
          <Newsletter />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
