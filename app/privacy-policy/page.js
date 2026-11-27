import PrivacyPolicyPage from "@/components/legal/privacy-policy-page";
import { WordPressPage } from "@/components/wordpress/wordpress-page";
import { SeoSchema } from "@/components/shared/seo-schema";
import {
  getSeoMetadata,
  getPageByPath,
  getPageContent,
  decodeEntities,
  formatMonthYear,
} from "@/lib/wordpress";

const PAGE_PATH = "/privacy-policy";

const fallbackMetadata = {
  title: "Privacy Policy | Webnex Designs",
  description:
    "How Webnex Designs LLC collects, uses and protects your personal information when you use our website and services.",
  alternates: {
    canonical: "https://webnexdesigns.com/privacy-policy",
  },
};

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

// Shows the text from the WordPress page "privacy-policy" when it has content,
// otherwise the original hardcoded version of this page.
export default async function Page() {
  const html = await getPageContent(PAGE_PATH);
  const page = html ? await getPageByPath(PAGE_PATH) : null;

  return (
    <>
      <SeoSchema path={PAGE_PATH} />
      {page ? (
        <WordPressPage
          title={decodeEntities(page.title?.rendered)}
          html={html}
          updated={formatMonthYear(page.modified_gmt)}
        />
      ) : (
        <PrivacyPolicyPage />
      )}
    </>
  );
}
