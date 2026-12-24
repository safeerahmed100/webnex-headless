import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { PostCard } from "@/components/blog/post-grid";
import { JsonLd } from "@/components/shared/seo-schema";
import {
  getAllPosts,
  getPostBySlug,
  metadataFromYoast,
  rewriteWpUrls,
  formatDate,
  siteUrl,
  DEFAULT_OG_IMAGE,
} from "@/lib/wordpress";

// A static export needs at least one page per dynamic route. When there are
// no posts yet, this placeholder is built and shows the 404 page.
const PLACEHOLDER = "__no-posts";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  if (!posts.length) return [{ slug: PLACEHOLDER }];
  return posts.map((post) => ({ slug: post.slug }));
}

function fallbackMetadataFor(post) {
  const url = siteUrl(post.path);
  return {
    title: `${post.title} | Webnex Designs`,
    description: post.excerpt.slice(0, 160),
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt.slice(0, 200),
      url,
      siteName: "Webnex Designs",
      images: [{ url: post.image?.url || DEFAULT_OG_IMAGE }],
      publishedTime: post.date,
      modifiedTime: post.modified,
    },
  };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not found | Webnex Designs", robots: { index: false } };
  return metadataFromYoast(post.yoast, fallbackMetadataFor(post));
}

function fallbackSchema(post) {
  const url = siteUrl(post.path);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image?.url ? [post.image.url] : undefined,
    datePublished: post.date,
    dateModified: post.modified,
    author: post.author ? { "@type": "Person", name: post.author } : undefined,
    publisher: { "@type": "Organization", name: "Webnex Designs" },
    mainEntityOfPage: url,
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = slug === PLACEHOLDER ? null : await getPostBySlug(slug);
  if (!post) notFound();

  const related = (await getAllPosts())
    .filter((item) => item.id !== post.id)
    .slice(0, 3)
    .map((item) => ({
      id: item.id,
      path: item.path,
      title: item.title,
      excerpt: item.excerpt,
      image: item.image,
      categories: item.categories,
      dateLabel: formatDate(item.date),
    }));

  const schema = post.yoast?.schema
    ? rewriteWpUrls(post.yoast.schema)
    : fallbackSchema(post);

  return (
    <div className="min-h-screen bg-black">
      <JsonLd data={schema} />
      <Header />
      <main
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(1000px 600px at 50% -10%, #16162f 0%, #0b0b1a 35%, #000 75%)",
          color: "#fff",
          paddingTop: "170px",
          paddingBottom: "120px",
        }}
      >
        <article className="wn-post">
          <Link href="/blog/" className="wn-post-back">
            ← All articles
          </Link>

          <div className="wn-post-meta">
            {post.categories[0] ? (
              <span className="wn-blog-cat">{post.categories[0]}</span>
            ) : null}
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.author ? <span>by {post.author}</span> : null}
          </div>
          <h1
            style={{
              fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
              fontSize: "clamp(28px, 4.5vw, 46px)",
              lineHeight: 1.35,
              fontWeight: 900,
              margin: 0,
            }}
          >
            {post.title}
          </h1>

          {post.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.image.url}
              alt={post.image.alt || ""}
              width={post.image.width}
              height={post.image.height}
              className="wn-post-image"
            />
          ) : (
            <div style={{ height: "40px" }} />
          )}

          <div
            className="wp-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {related.length ? (
          <div className="wn-post-related">
            <div className="wn-post-related-title">More articles</div>
            <div className="wn-blog-grid">
              {related.map((item) => (
                <PostCard key={item.id} post={item} />
              ))}
            </div>
          </div>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
