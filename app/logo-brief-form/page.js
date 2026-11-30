import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/logo-brief-form-section/hero";

import { getSeoMetadata } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const fallbackMetadata = {
  title: "Logo Design Brief Form | Webnex Designs",
  description:
    "Tell us about your brand so our designers can start on your logo.",
};

const PAGE_PATH = "/logo-brief-form";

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
