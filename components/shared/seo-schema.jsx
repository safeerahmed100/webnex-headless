import { getSchema } from "@/lib/wordpress";

/** Renders schema.org JSON-LD as a script tag (safe against "</script>"). */
export function JsonLd({ data }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * Outputs the schema.org structured data Yoast SEO generates for the
 * WordPress page with the same path. Renders nothing without WordPress.
 */
export async function SeoSchema({ path }) {
  const schema = await getSchema(path);
  return <JsonLd data={schema} />;
}
