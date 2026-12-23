import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL;
  if (!origin) return [];

  return ["/", ...projects.map(({ slug }) => `/projects/${slug}`)].map(
    (path) => ({ url: new URL(path, origin).href }),
  );
}
