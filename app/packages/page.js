import PackagesPage from "@/components/packages-section/packages-page";
import { getSeoMetadata, getFaqs } from "@/lib/wordpress";
import { SeoSchema } from "@/components/shared/seo-schema";

import { ContentProvider } from "@/components/content/content-provider";
import { getPageContentMap } from "@/lib/content";

const PAGE_PATH = "/packages";

const fallbackMetadata = {
  title: "Packages & Pricing | Webnex Designs",
  description:
    "Compare Webnex Designs packages for website design, app development, branding, SEO and digital marketing, and pick the plan that fits your budget.",
  alternates: {
    canonical: "https://webnexdesigns.com/packages",
  },
};

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

export default async function Page() {
  const content = await getPageContentMap(PAGE_PATH);
  const faqs = await getFaqs(PAGE_PATH);

  return (
    <ContentProvider content={content}>
      <>
        <SeoSchema path={PAGE_PATH} />
        <PackagesPage faqItems={faqs} />
      </>
    </ContentProvider>
  );
}
