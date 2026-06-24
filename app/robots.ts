import { MetadataRoute } from "next";
import { baseUrl } from "@/components/seo/organization-structure";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/api/",
          "/private/",
          "/temp/",
          "/404",
        ],
      },
     
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
