// Posts for /blog and /rss.xml, newest first. To publish a post, add an entry
// at the top and deploy. Each string in `body` becomes one paragraph.

export type Post = {
  slug: string; // the post's address: /blog/<slug>
  title: string;
  date: string; // YYYY-MM-DD
  description: string; // shown in the post list, search results and the RSS feed
  body: string[];
};

export const SITE_URL = "https://tmitchmachine.com";

export const POSTS: Post[] = [
  {
    slug: "welcome",
    title: "Welcome to the blog",
    date: "2026-12-27",
    description: "What this blog is for, and a few of the projects I'll be writing about.",
    body: [
      "Hi, I'm Travis Mitchell. I'm a college student researcher, and I build and ship software. This is a place to write about that work.",
      "The projects page lists what I've worked on, including Heavenya, GenPlan, Return State and New Living Style. A list only shows what exists, though. Here I can explain how things were made and what I learned along the way.",
      "If you'd like to follow along, subscribe to the RSS feed. If you want to collaborate, the contact page is the best place to reach me.",
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
}
