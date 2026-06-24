import Banner from "@/public/page-banner/page-banner.png";
import PageHeader from "@/components/page-header";
import { getProductsPreview } from "@/actions/product";
import ProductGridShow from "@/components/product/product-grid-show";
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl, ogImage } from "@/components/seo/organization-structure";

export const metadata: Metadata = {
  title: "Shop All Products | Premium Handmade Pashmina Catalog",
  description: "Browse our complete 2026 catalog of luxury cashmere, pashmina stoles, silk blends, and wool garments. Factory-direct export from Kathmandu, Nepal.",
  keywords: ["Nepal cashmere shop", "Buy pashmina online", "Handmade cashmere catalog", "Wholesale cashmere products Nepal"],
  alternates: {
    canonical: `${baseUrl}/products`,
  },
  openGraph: {
    title: "The Cashmere House of Nepal Product Catalog",
    description: "Explore our masterfully crafted collection of Himalayan textiles.",
    images: [{ url: ogImage }],
  }
};

export default async function Page() {
  const response = await getProductsPreview();

  if (response.error || !response.data) {
    return <p className="h-screen flex items-center justify-center">OOPS! Something went wrong</p>;
  }

  const products = response.data;

  return (
    <div className="mb-12">
      {/* 2. ARCHIVE ITEMLIST SCHEMA FOR CRAWLERS */}
      <Script
        id="products-archive-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Handmade Cashmere Product Catalog",
            "description": "Comprehensive collection of authentic Nepalese cashmere and pashmina products.",
            "url": `${baseUrl}/products`,
            "mainEntity": {
              "@type": "ItemList",
              "numberOfItems": products.length,
              "itemListElement": products.map((p: any, i: number) => ({
                "@type": "ListItem",
                "position": i + 1,
                "url": `${baseUrl}/products/${p.slug}`,
                "name": p.name,
                "image": p.thumbnail1
              }))
            }
          })
        }}
      />

      <PageHeader image={Banner} />

      <main>
        <header className="sr-only">
          <h1>Complete Collection of Handmade Himalayan Pashmina</h1>
          <p>Explore our full range of ethically manufactured cashmere products.</p>
        </header>
        <ProductGridShow products={products} />
      </main>
    </div>
  );
}