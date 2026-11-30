import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import Hero from "@/components/mobile-app-brief-form-section/hero";

import { getSeoMetadata } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Mobile App Brief Form | Webnex Designs",
  description:
    "Share your mobile app idea, features, budget and timeline with Webnex Designs.",
};

const PAGE_PATH = "/mobile-app-brief-form";

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function LogoBriefFormPage() {
  const content = await getPageContentMap(PAGE_PATH);
  return (
    <ContentProvider content={content}>
      <div className="min-h-screen">
        <SeoSchema path={PAGE_PATH} />
        <Header />
        <main>
          <Hero />
        </main>
        <Footer />
      </div>
    </ContentProvider>
  );
}
