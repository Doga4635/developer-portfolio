import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { productionOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = productionOrigin;
  if (!origin) return [];

  return ["/", ...projects.map(({ slug }) => `/projects/${slug}`)].map(
    (path) => ({ url: new URL(path, origin).href }),
  );
}
