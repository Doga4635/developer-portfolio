import type { MetadataRoute } from "next";
import { productionOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!productionOrigin) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", productionOrigin).href,
  };
}
