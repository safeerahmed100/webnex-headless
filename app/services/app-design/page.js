import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/app-design-section/hero";
import { AgencyIntro } from "@/components/app-design-section/agency-intro";
import { DesignSolutions } from "@/components/app-design-section/design-solutions";
import { Features } from "@/components/app-design-section/features";
import { CustomUIUX } from "@/components/app-design-section/custom-ui-ux";
import { ResponsiveUIUX } from "@/components/app-design-section/responsive-ui-ux";
import { MobileAppDesignTrends } from "@/components/app-design-section/mobile-app-design-trends";
import { DevelopingDesigns } from "@/components/app-design-section/developing-designs";
import { AndroidDesign } from "@/components/app-design-section/android-design";
import { MobileUIUX } from "@/components/app-design-section/mobile-ui-ux";
import { PrototypeDesign } from "@/components/app-design-section/prototype-design";
import { Projects } from "@/components/app-design-section/projects";
import { Pricing } from "@/components/app-design-section/pricing";
import { Experience } from "@/components/app-design-section/experience";
import { StatsLogos } from "@/components/app-design-section/stats-logos";
import { Testimonials } from "@/components/app-design-section/testimonials";
import { BrandPotential } from "@/components/app-design-section/brand-potential";
import { FAQ } from "@/components/app-design-section/faq";
import { Blog } from "@/components/app-design-section/blog";
import { CTA } from "@/components/app-design-section/cta";

import { getSeoMetadata } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Mobile App UI/UX / App Design Services | Webnex Designs",
  description:
    "Webnex Designs provides professional app design services (iOS, Android, and mobile app UI/UX design services). Design applications that are responsive and easy to use.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/app-design",
  },
};

const PAGE_PATH = "/services/app-design";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function AppDesignPage() {
  const content = await getPageContentMap(PAGE_PATH);
  return (
    <ContentProvider content={content}>
      <div className="min-h-screen">
        <SeoSchema path={PAGE_PATH} />
        <Header />
        <main>
          <Hero />
          <AgencyIntro />
          <DesignSolutions />
          <ResponsiveUIUX />
          <Features />
          <MobileAppDesignTrends />
          <DevelopingDesigns />
          <Experience />
          <CTA />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
