import React, { Suspense } from "react";
import ProductDetails from "@/components/product/product-details";
import { getProductBySlug } from "@/actions/product";
import ExploreOtherProductSection from "@/components/explore-other-product-section";
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl } from "@/components/seo/organization-structure";

// 1. Dynamic Metadata using available properties
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const response = await getProductBySlug(slug);
  const product = response.data;

  if (!product) return { title: "Product Not Found" };

  // Using name and slug since description/image don't exist on the type
  return {
    title: `${product.name} | Handmade Cashmere Nepal`,
    description: `Discover our authentic handmade ${product.name}. Premium quality Himalayan cashmere and pashmina, crafted in Nepal and exported worldwide.`,
    alternates: {
      canonical: `${baseUrl}/products/${slug}`,
    },
    openGraph: {
      title: `${product.name} - Cashmere House of Nepal`,
      description: `Authentic handmade ${product.name} from the heart of the Himalayas.`,
      url: `${baseUrl}/products/${slug}`,
      images: product.thumbnail1 ? [{ url: product.thumbnail1 }] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const response = await getProductBySlug(slug);

  if (response.error || !response.data) {
    return (
      <p className="h-screen flex items-center justify-center">
        OOPS! Something went wrong
      </p>
    );
  }

  const product = response.data;

  return (
    <div>
      {/* 2. Product Structured Data using available properties */}
      <Script
        id="product-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "image": product.thumbnail1,
            "description": `Authentic handmade ${product.name} from Cashmere House of Nepal.`,
            "brand": {
              "@type": "Brand",
              "name": "Cashmere House of Nepal"
            },
            "offers": {
              "@type": "Offer",
              "url": `${baseUrl}/products/${slug}`,
              "priceCurrency": "USD",
              "availability": "https://schema.org/InStock",
              "seller": {
                "@type": "Organization",
                "name": "Cashmere House of Nepal"
              }
            }
          })
        }}
      />

      <ProductDetails product={product} />
      <Suspense fallback={<div>Loading...</div>}>
        <ExploreOtherProductSection />
      </Suspense>
    </div>
  );
}