import { notFound } from "next/navigation";
import { WordPressPage } from "@/components/wordpress/wordpress-page";
import { SeoSchema } from "@/components/shared/seo-schema";
import {
  getExtraPages,
  getPageByPath,
  getPageContent,
  getSeoMetadata,
  decodeEntities,
  siteUrl,
} from "@/lib/wordpress";

/**
 * Any page created in WordPress that has no page in the code (for example a
 * new landing page or policy) is built here with the simple WordPress layout.
 * Pages that exist in the app/ folder always win.
 */

const PLACEHOLDER = "__no-extra-pages";

export const dynamicParams = false;

export async function generateStaticParams() {
  const pages = await getExtraPages();
  if (!pages.length) return [{ slug: [PLACEHOLDER] }];
  return pages.map((page) => ({ slug: page.path.slice(1).split("/") }));
}

const pathFromParams = (slug) => `/${(slug || []).join("/")}`;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const path = pathFromParams(slug);
  const page = await getPageByPath(path);
  if (!page) return { robots: { index: false } };
  const title = decodeEntities(page.title?.rendered || "");
  return getSeoMetadata(path, {
    title: `${title} | Webnex Designs`,
    alternates: { canonical: siteUrl(path) },
  });
}

export default async function ExtraWordPressPage({ params }) {
  const { slug } = await params;
  const path = pathFromParams(slug);
  const page = slug?.[0] === PLACEHOLDER ? null : await getPageByPath(path);
  if (!page) notFound();

  const html = await getPageContent(path);

  return (
    <>
      <SeoSchema path={path} />
      <WordPressPage
        title={decodeEntities(page.title?.rendered || "")}
        html={html}
      />
    </>
  );
}
