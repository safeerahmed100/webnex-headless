import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/portfolio-section/hero";
import { Projects } from "@/components/portfolio-section/projects";
import { AppShowcase } from "@/components/portfolio-section/app-showcase";
import { WebsiteShowcase } from "@/components/portfolio-section/website-showcase";
import { Testimonials } from "@/components/portfolio-section/testimonials";
import { CTA } from "@/components/portfolio-section/cta";

import { getSeoMetadata } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Portfolio | Webnex Designs",
  description:
    "Browse branding, logo, website and mobile app projects designed and developed by Webnex Designs.",
  alternates: {
    canonical: "https://webnexdesigns.com/portfolio",
  },
};

const PAGE_PATH = "/portfolio";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function PortfolioPage() {
  const content = await getPageContentMap(PAGE_PATH);
  return (
    <ContentProvider content={content}>
      <div className="min-h-screen">
        <SeoSchema path={PAGE_PATH} />
        <Header />
        <main>
          <Hero />
          <Projects />
          <AppShowcase />
          {/* <WebsiteShowcase /> */}
          {/* <Testimonials /> */}
          {/* <CTA /> */}
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
