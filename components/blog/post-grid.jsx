"use client";
import Link from "next/link";
import { useState } from "react";

import { withSlash } from "@/lib/links";

const PAGE_SIZE = 12;

/** One blog card. Styles: `.wn-blog-*` in app/globals.css. */
export function PostCard({ post }) {
  const href = `${post.path}/`;
  return (
    <article className="wn-blog-card">
      <Link href={withSlash(href)} className="wn-blog-card-media" aria-label={post.title}>
        {post.image ? (
          // Images live on the WordPress server, so a plain <img> is used.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.image.url} alt={post.image.alt || ""} loading="lazy" />
        ) : (
          <span className="wn-blog-card-placeholder">Webnex</span>
        )}
      </Link>
      <div className="wn-blog-card-body">
        <div className="wn-blog-meta">
          {post.categories?.[0] ? (
            <span className="wn-blog-cat">{post.categories[0]}</span>
          ) : null}
          {post.dateLabel ? <span>{post.dateLabel}</span> : null}
        </div>
        <h3 className="wn-blog-card-title">
          <Link href={withSlash(href)}>{post.title}</Link>
        </h3>
        {post.excerpt ? <div className="wn-blog-excerpt">{post.excerpt}</div> : null}
        <Link href={withSlash(href)} className="wn-blog-readmore">
          Read article <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}

/**
 * All posts are in the HTML (good for search engines); the button only
 * reveals more of them, 12 at a time.
 */
export function PostGrid({ posts }) {
  const [visible, setVisible] = useState(PAGE_SIZE);

  return (
    <>
      <div className="wn-blog-grid">
        {posts.map((post, index) => (
          <div key={post.id} className={index < visible ? undefined : "wn-blog-hidden"}>
            <PostCard post={post} />
          </div>
        ))}
      </div>
      {visible < posts.length ? (
        <div className="wn-blog-more">
          <button
            type="button"
            className="wn-blog-button"
            onClick={() => setVisible((count) => count + PAGE_SIZE)}
          >
            Load more articles
          </button>
        </div>
      ) : null}
    </>
  );
}
