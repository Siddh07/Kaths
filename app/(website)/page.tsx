import { getBanners } from "@/actions/banner";
import { CategoryCarousel } from "@/components/category-carousel";
import { getCategories } from "@/actions/category";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import Loader from "@/components/loader";
import { LegacySection } from "@/components/homepage/cashmere-info";
import TextSection from "@/components/homepage/text-section";
import ProductSection from "@/components/product/product-section";
import HeroSection from "@/components/herosection";

// SEO Imports
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl, ogImage } from "@/components/seo/organization-structure";

// 1. HIGH-CONVERSION METADATA
export const metadata: Metadata = {
  title: "Cashmere House of Nepal | Authentic Handmade Pashmina & Cashmere",
  description:
    "Luxury Himalayan cashmere and Chyangra pashmina. Ethical manufacturer and global exporter of handmade scarves, stoles, and blankets since 1995. Experience authentic Nepalese craftsmanship.",
  keywords: [
    "Handmade cashmere Nepal",
    "Chyangra Pashmina manufacturer",
    "Luxury cashmere exporter Kathmandu",
    "Authentic pashmina shawls",
    "Custom cashmere designs",
    "Nepalese textile heritage",
  ],
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: "Cashmere House of Nepal | Artisanal Himalayan Luxury",
    description: "Discover the world's finest handmade pashmina, crafted with ancient zeal and modern design in the heart of Kathmandu.",
    url: baseUrl,
    siteName: "Cashmere House of Nepal",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Luxury Handmade Pashmina Collection",
      },
    ],
    type: "website",
  },
};

const ProductShowcaseSection = dynamic(
  () => import("@/components/sections/product-showcase-section")
);
const TestimonialsSection = dynamic(
  () => import("@/components/sections/testimonials-section")
);

export default async function Page() {
  const [categoryResponse, bannerResponse] = await Promise.all([
    getCategories(),
    getBanners(),
  ]);

  if (
    categoryResponse.error ||
    !categoryResponse.data ||
    bannerResponse.error ||
    !bannerResponse.data
  ) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-red-400">Oops! Something went wrong while loading the homepage.</p>
      </div>
    );
  }

  return (
    <>
      {/* 2. ENHANCED MULTI-ENTITY SCHEMA (WebSite & Store) */}
      <Script
        id="home-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${baseUrl}/#website`,
                "url": baseUrl,
                "name": "Cashmere House of Nepal",
                "publisher": { "@id": `${baseUrl}/#organization` },
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": `${baseUrl}/products?search={search_term_string}`,
                  "query-input": "required name=search_term_string"
                }
              },
              {
                "@type": "Store",
                "name": "Cashmere House of Nepal",
                "url": baseUrl,
                "logo": ogImage,
                "description": "Premium manufacturer of handmade cashmere and pashmina products in Nepal.",
                "parentOrganization": { "@id": `${baseUrl}/#organization` },
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Kathmandu",
                  "addressCountry": "NP"
                }
              }
            ]
          })
        }}
      />

      <main>
        {/* Hero Section - Captures primary visual attention */}


        <HeroSection />
        {/* <HeroSection banners={bannerResponse.data || []} /> */}













        {/* 3. SEMANTIC SECTIONING WITH TARGETED HEADINGS */}
        <section aria-labelledby="category-heading" className="py-8">
          <h2 id="category-heading" className="sr-only">Our Cashmere Product Categories</h2>
          <CategoryCarousel categories={categoryResponse.data || []} />
        </section>

        <section aria-labelledby="intro-heading">
          <h2 id="intro-heading" className="sr-only">About Cashmere House of Nepal</h2>
          <TextSection />
        </section>

        <article aria-labelledby="heritage-heading" className="bg-stone-50">
          <h2 id="heritage-heading" className="sr-only">Our Himalayan Pashmina Heritage</h2>
          <LegacySection />
        </article>

        <section aria-labelledby="featured-products-heading" className="py-12">
          <h2 id="featured-products-heading" className="text-center text-2xl md:text-3xl font-semibold mb-8 uppercase tracking-widest">
            Featured Collections
          </h2>
          <ProductSection />
        </section>

        {/* Dynamic sections for performance */}
        <div className="bg-white">
          <ProductShowcaseSection />
        </div>

        <section aria-labelledby="testimonials-heading" className="py-12">
          <h2 id="testimonials-heading" className="sr-only">Customer Experiences</h2>
          <Suspense fallback={<Loader />}>
            <TestimonialsSection />
          </Suspense>
        </section>
      </main>
    </>
  );
}