import Banner from "@/public/page-banner/page-banner.png";
import PageHeader from "@/components/page-header";
import NewAddedSection from "@/components/sections/newadded-section";
import About from "@/components/about/our-story";
import ManufacturingPage from "@/components/tranditional-tecnic";

import { Metadata } from "next";
import Script from "next/script";
import { baseUrl, ogImage } from "@/components/seo/organization-structure";

// 1. HIGHLY DESCRIPTIVE METADATA
export const metadata: Metadata = {
  title: "About Us | Cashmere House of Nepal - Artisanal Manufacturing Since 1995",
  description:
    "Leading manufacturer and exporter of 100% pure Chyangra Pashmina, Silk, and Wool. Based in Kathmandu, we specialize in traditional hand-spinning, weaving, and custom artisanal designs for global export.",
  keywords: [
    "Cashmere House of Nepal history",
    "Handmade Pashmina manufacturer Kathmandu",
    "100% Chyangra pashmina exporter",
    "Traditional Nepali weaving techniques",
    "Sustainable cashmere production Nepal",
    "Custom cashmere sweater manufacturer",
    "Wholesale pashmina shawls Nepal",
    "Artisanal textile craftsmanship Kathmandu",
    "Ethical cashmere sourcing Nepal",
  ],
  alternates: {
    canonical: `${baseUrl}/about`,
  },
  openGraph: {
    title: "Our Heritage: Crafting Fine Himalayan Cashmere Since 1995",
    description: "Discover the journey of our family-based company reviving ancient pashmina art through traditional looms and innovative designs.",
    url: `${baseUrl}/about`,
    type: "article",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Artisans at work in the Cashmere House of Nepal factory",
      },
    ],
  },
};

export default async function Page() {
  return (
    <div className="bg-white">
      {/* 2. RICH JSON-LD GRAPH WITH EXPERTISE & SOCIAL PROOF */}
      <Script
        id="about-schema-graph"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "AboutPage",
                "@id": `${baseUrl}/about/#webpage`,
                "url": `${baseUrl}/about`,
                "name": "About Cashmere House of Nepal | Manufacturing Excellence",
                "description": "Established in 1995, we are a family-led manufacturer exporting premium handmade cashmere, silk, and wool textiles worldwide.",
                "mainEntity": {
                  "@type": "Organization",
                  "name": "Cashmere House of Nepal",
                  "foundingDate": "1995",
                  "areaServed": "Worldwide",
                  "knowsAbout": [
                    "Chyangra Pashmina Weaving",
                    "Hand-spinning Cashmere",
                    "Textile Exportation",
                    "Artisanal Craftsmanship",
                    "Sustainable Manufacturing"
                  ],
                  "award": "Leading Exporter of Handmade Cashmere from Nepal"
                }
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
                  { "@type": "ListItem", "position": 2, "name": "About Us", "item": `${baseUrl}/about` }
                ]
              }
            ]
          })
        }}
      />

      <PageHeader image={Banner} />

      <main>
        <article className="seo-content-wrapper">
          {/* SEO Optimized Hidden Header */}
          <header className="sr-only">
            <h1>Expert Cashmere & Pashmina Manufacturing in Nepal</h1>
            <p>Exporting luxury handmade textiles since 1995.</p>
          </header>

          <section aria-label="Our Story and Family Heritage">
            <About />
          </section>

          <section aria-label="Traditional Manufacturing and Weaving Techniques">
            <ManufacturingPage />
          </section>

          <aside aria-label="Latest Artisanal Collections">
            <NewAddedSection />
          </aside>
        </article>
      </main>
    </div>
  );
}