import { getProductsPreview } from "@/actions/product";
import { IProductPreview } from "@/interfaces";
import { MetadataRoute } from "next";
import { baseUrl } from "@/components/seo/organization-structure";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const currentDate = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "daily", // Homepage changes with banners/new products
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/new-arrivals`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/product-care`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8, // High priority because it builds trust (E-E-A-T)
    },
    {
      url: `${baseUrl}/trade-shows`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  try {
    const response = await getProductsPreview();

    if (response.error || !response.data) {
      return staticPages;
    }

    const products = response.data;

    const productPages: MetadataRoute.Sitemap = products.map(
      (product: IProductPreview) => ({
        url: `${baseUrl}/product/${product.slug}`,
        // Ensure we use the product's actual update time if available
        lastModified: product.updated_at || product.created_at || currentDate,
        changeFrequency: "weekly",
        priority: 0.8,
      })
    );

    return [...staticPages, ...productPages];
  } catch (error) {
    console.error("Sitemap generation error:", error);
    return staticPages;
  }
}
