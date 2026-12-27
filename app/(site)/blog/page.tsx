import type { Metadata } from "next";
import { POSTS, formatDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | T Mitch Machine",
  description: "Posts by Travis Mitchell.",
  alternates: { types: { "application/rss+xml": "https://tmitchmachine.com/rss.xml" } },
};

export default function BlogPage() {
  return (
    <div className="section-container">
      <div className="container">
        <div className="row">
          <div className="col-sm-8 col-sm-offset-2 section-container-spacer">
            <div className="text-center">
              <h1 className="h2">09 : Blog</h1>
              <p>
                <a href="/rss.xml">RSS feed</a>
              </p>
            </div>
          </div>
          <div className="col-sm-8 col-sm-offset-2">
            {POSTS.map((post) => (
              <article key={post.slug} style={{ marginBottom: 32 }}>
                <h3>
                  <a href={`/blog/${post.slug}`}>{post.title}</a>
                </h3>
                <p>
                  <small>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </small>
                </p>
                <p>{post.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
