import React from "react";
import Banner from "@/public/page-banner/page-banner2.png";
import PageHeader from "@/components/page-header";
import { getCategories } from "@/actions/category";
import CategoriesSection from "@/components/categories-section";
import PageTextHeading from "@/components/website/page-text-heading";
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl } from "@/components/seo/organization-structure";

// 1. DESCRIPTIVE STATIC METADATA
export const metadata: Metadata = {
  title: "Shop by Category | Authentic Himalayan Cashmere Collections",
  description: "Explore our masterfully crafted categories: from 100% pure Pashmina shawls and baby cashmere stoles to luxury blankets and custom knitwear. Ethically handmade in Nepal.",
  keywords: [
    "Cashmere category catalog",
    "Pashmina shawl collections",
    "Handmade cashmere accessories Nepal",
    "Himalayan wool products",
    "Luxury textile categories",
  ],
  alternates: {
    canonical: `${baseUrl}/categories`,
  },
};

export default async function Page() {
  const response = await getCategories();
  if (response.error || !response.data) {
    return (
      <p className="h-screen flex items-center justify-center">
        OOPS! Something went wrong
      </p>
    );
  }

  return (
    <>
      {/* 2. ENHANCED BREADCRUMB & COLLECTION SCHEMA */}
      <Script
        id="categories-list-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": `${baseUrl}/categories/#webpage`,
                "name": "Cashmere & Pashmina Product Categories",
                "description": "A complete directory of handmade Himalayan textile categories.",
                "url": `${baseUrl}/categories`
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
                  { "@type": "ListItem", "position": 2, "name": "Categories", "item": `${baseUrl}/categories` }
                ]
              }
            ]
          })
        }}
      />

      <PageHeader image={Banner} />
      <main className="container mx-auto px-4 mb-12">
        <PageTextHeading
          title="Explore Our Collections"
          description="From the softest undercoat of the Himalayan goat to your wardrobe—explore our curated categories."
          className="text-center"
        />
        <CategoriesSection categories={response.data} />
      </main>
    </>
  );
}