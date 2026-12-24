import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { PostGrid } from "@/components/blog/post-grid";
import { SeoSchema } from "@/components/shared/seo-schema";
import {
  getAllPosts,
  getPageByPath,
  getSeoMetadata,
  formatDate,
  stripTags,
} from "@/lib/wordpress";

const PAGE_PATH = "/blog";

const fallbackMetadata = {
  title: "Blog | Webnex Designs",
  description:
    "Tips and insights on web design, app development, SEO, branding and digital marketing from the Webnex Designs team.",
  alternates: {
    canonical: "https://webnexdesigns.com/blog/",
  },
};

export async function generateMetadata() {
  const [metadata, posts] = await Promise.all([
    getSeoMetadata(PAGE_PATH, fallbackMetadata),
    getAllPosts(),
  ]);
  // Keep an empty blog out of Google until the first article is published.
  if (!posts.length) {
    return { ...metadata, robots: { index: false, follow: true } };
  }
  return metadata;
}

export default async function BlogPage() {
  const [posts, page] = await Promise.all([
    getAllPosts(),
    getPageByPath(PAGE_PATH),
  ]);

  // The intro under the heading is the content of the WordPress "Blog" page
  // when it has some (WordPress normally keeps the posts page empty).
  const intro =
    stripTags(page?.content?.rendered || "") ||
    "Practical ideas on design, development, SEO and marketing to help your business grow online.";

  const cards = posts.map((post) => ({
    id: post.id,
    path: post.path,
    title: post.title,
    excerpt: post.excerpt,
    image: post.image,
    categories: post.categories,
    dateLabel: formatDate(post.date),
  }));

  return (
    <div className="min-h-screen bg-black">
      <SeoSchema path={PAGE_PATH} />
      <Header />
      <main
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(1000px 600px at 50% -10%, #16162f 0%, #0b0b1a 35%, #000 75%)",
          color: "#fff",
          paddingTop: "180px",
          paddingBottom: "120px",
        }}
      >
        <div className="wn-blog-container">
          <div className="wn-blog-intro-block">
            <div className="wn-blog-eyebrow">Blog &amp; Articles</div>
            <h1
              style={{
                fontFamily: "Boldonse, BoldonseMatch, BoldonseMatchRoboto, system-ui, sans-serif",
                fontSize: "clamp(34px, 6vw, 64px)",
                lineHeight: 1.2,
                fontWeight: 900,
                textTransform: "uppercase",
                textAlign: "center",
                margin: "0 0 24px",
              }}
            >
              Insights &amp; Ideas
            </h1>
            <div className="wn-blog-intro">{intro}</div>
          </div>

          {cards.length ? (
            <PostGrid posts={cards} />
          ) : (
            <div className="wn-blog-empty">
              New articles are on the way. Check back soon.
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
