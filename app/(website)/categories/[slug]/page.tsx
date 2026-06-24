import React from "react";
import PageHeader from "@/components/page-header";
import Banner from "@/public/page-banner/page-banner2.png";
import { getProductsPreviewByCategoySlug } from "@/actions/category";
import ProductCard from "@/components/product-card";
import { IProductPreview } from "@/interfaces";
import PageTextHeading from "@/components/website/page-text-heading";
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl } from "@/components/seo/organization-structure";

// 1. DESCRIPTIVE DYNAMIC METADATA
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const response = await getProductsPreviewByCategoySlug(slug);
  const categoryName = response.data?.name || "Category";

  return {
    title: `${categoryName} | Premium Handmade Cashmere Collection`,
    description: `Discover our exclusive ${categoryName}. Each piece is individually hand-loomed in Kathmandu using 100% pure Chyangra pashmina and traditional techniques. Worldwide shipping available.`,
    keywords: [
      `Handmade ${categoryName} Nepal`,
      `Pure pashmina ${categoryName}`,
      `Custom design ${categoryName} cashmere`,
      "Ethical Himalayan textiles",
    ],
    alternates: {
      canonical: `${baseUrl}/categories/${slug}`,
    },
    openGraph: {
      title: `${categoryName}: Artisanal Himalayan Luxury`,
      description: `Shop our curated selection of ${categoryName}, crafted with ancient zeal and modern design.`,
      url: `${baseUrl}/categories/${slug}`,
      type: "website",
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const response = await getProductsPreviewByCategoySlug(slug);

  if (response.error || !response.data) {
    return <p className="h-screen flex items-center justify-center">Product not found in this category</p>;
  }

  const { name: categoryName, products } = response.data;

  return (
    <>
      {/* 2. RICH ITEMLIST SCHEMA */}
      <Script
        id="category-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": `${categoryName} Collection`,
            "description": `Premium selection of handmade ${categoryName} from Nepal.`,
            "url": `${baseUrl}/categories/${slug}`,
            "mainEntity": {
              "@type": "ItemList",
              "numberOfItems": products.length,
              "itemListElement": products.map((product, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "name": product.name,
                "url": `${baseUrl}/products/${product.slug}`,
                "image": product.thumbnail1
              }))
            }
          })
        }}
      />

      <PageHeader image={Banner} />
      <main className="container mx-auto px-4 mb-12">
        <PageTextHeading
          title={categoryName}
          description={`Our ${categoryName} are a testament to the commitment of excellence and artisanal craftsmanship.`}
          className="text-center"
        />

        {/* Semantic Grid for SEO discovery */}
        <section aria-label={`${categoryName} Product Grid`} className="grid grid-cols-2 md:grid-cols-4 sm:grid-cols-2 gap-2 md:gap-4">
          {products.length > 0 ? (
            products.map((product: IProductPreview) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">No products available in this category.</p>
          )}
        </section>
      </main>
    </>
  );
}