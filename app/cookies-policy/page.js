import CookiesPolicyPage from "@/components/legal/cookies-policy-page";
import { WordPressPage } from "@/components/wordpress/wordpress-page";
import { SeoSchema } from "@/components/shared/seo-schema";
import {
  getSeoMetadata,
  getPageByPath,
  getPageContent,
  decodeEntities,
  formatMonthYear,
} from "@/lib/wordpress";

const PAGE_PATH = "/cookies-policy";

const fallbackMetadata = {
  title: "Cookies Policy | Webnex Designs",
  description:
    "How Webnex Designs uses cookies and similar technologies on webnexdesigns.com, and how you can control them.",
  alternates: {
    canonical: "https://webnexdesigns.com/cookies-policy",
  },
};

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

// Shows the text from the WordPress page "cookies-policy" when it has content,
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
        <CookiesPolicyPage />
      )}
    </>
  );
}
