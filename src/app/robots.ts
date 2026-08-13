import type { MetadataRoute } from "next";
import { site } from "@/lib/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Account and checkout pages hold personal data and never belong in an index.
        disallow: ["/account", "/cart", "/checkout", "/api/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
