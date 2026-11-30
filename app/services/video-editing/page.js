import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/video-editing-section/hero";
import { PrototypeDesign } from "@/components/video-editing-section/prototype-design";
import { ProcessWorkflow } from "@/components/video-editing-section/process-workflow";
import { Features } from "@/components/video-editing-section/features";
import { MobileUIUX } from "@/components/video-editing-section/mobile-ui-ux";
import { AndroidDesign } from "@/components/video-editing-section/android-design";
import { BenefitsOfWorking } from "@/components/video-editing-section/benefits-of-working";
import { Pricing } from "@/components/sections/pricing";
import { Experience } from "@/components/video-editing-section/experience";
import { Testimonials } from "@/components/video-editing-section/testimonials";
import { FAQ } from "@/components/video-editing-section/faq";
import { CTA } from "@/components/video-editing-section/cta";

import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Video Editing Services USA | Webnex Designs",
  description:
    "Webnex Designs delivers high-converting video editing services in the USA for Instagram Reels, TikTok, YouTube videos, corporate ads, and commercial campaigns.",
  alternates: {
    canonical: "https://webnexdesigns.com/services/video-editing",
  },
};

const PAGE_PATH = "/services/video-editing";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function VideoEditingPage() {
  const content = await getPageContentMap(PAGE_PATH);
  const faqs = await getFaqs(PAGE_PATH);

  return (
    <ContentProvider content={content}>
      <div className="min-h-screen bg-black">
        <SeoSchema path={PAGE_PATH} />
        <Header />
        <main>
          <Hero />
          <PrototypeDesign />
          <ProcessWorkflow />
          <Features />
          <MobileUIUX />
          <AndroidDesign />
          <BenefitsOfWorking />
          <Pricing />
          {/* <Experience /> */}
          <Testimonials />
          <FAQ items={faqs} />
          <CTA />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
