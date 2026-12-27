import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { POSTS, SITE_URL, formatDate, getPost } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: `${post.title} | T Mitch Machine`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { type: "article", title: post.title, description: post.description, url, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <div className="section-container">
      <div className="container">
        <div className="row">
          <article className="col-sm-8 col-sm-offset-2">
            <h1 className="h2">{post.title}</h1>
            <p>
              <small>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </small>
            </p>
            {post.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <p>
              <a href="/blog">All posts</a>
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
