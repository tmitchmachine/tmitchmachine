import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/blog";

const BASE_URL = "https://tmitchmachine.com";

const PATHS = [
  "",
  "/about",
  "/contact",
  "/projects",
  "/media",
  "/blog",
  ...POSTS.map((post) => `/blog/${post.slug}`),
  "/deals",
  "/deals001",
  "/deals002",
  "/deals003",
  "/events",
  "/events001",
  "/events002",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${BASE_URL}${path}`,
    priority: path === "" ? 1 : 0.7,
  }));
}
