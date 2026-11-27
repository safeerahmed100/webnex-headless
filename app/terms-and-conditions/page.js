import TermsAndConditionsPage from "@/components/legal/terms-and-conditions-page";
import { WordPressPage } from "@/components/wordpress/wordpress-page";
import { SeoSchema } from "@/components/shared/seo-schema";
import {
  getSeoMetadata,
  getPageByPath,
  getPageContent,
  decodeEntities,
  formatMonthYear,
} from "@/lib/wordpress";

const PAGE_PATH = "/terms-and-conditions";

const fallbackMetadata = {
  title: "Terms and Conditions | Webnex Designs",
  description:
    "The terms and conditions that apply when you use the Webnex Designs website and services.",
  alternates: {
    canonical: "https://webnexdesigns.com/terms-and-conditions",
  },
};

export async function generateMetadata() {
  return getSeoMetadata(PAGE_PATH, fallbackMetadata);
}

// Shows the text from the WordPress page "terms-and-conditions" when it has content,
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
        <TermsAndConditionsPage />
      )}
    </>
  );
}
