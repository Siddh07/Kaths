import React from "react";
import Banner from "@/public/page-banner/page-banner.png";
import PageHeader from "@/components/page-header";
import ColorSection from "@/components/about/color-section";

// SEO Imports
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl } from "@/components/seo/organization-structure";

// 1. ADVANCED DESCRIPTIVE METADATA
export const metadata: Metadata = {
  title: "Colour Reference & Custom Dyeing | Pantone TPX & Neelam Standards",
  description:
    "We offer precision colour matching using Pantone TPX and Neelam charts. Learn about our artisanal dyeing process, custom customer shades, and the unique 5-10% natural variation in handmade pashmina.",
  keywords: [
    "Pantone TPX textile colours Nepal",
    "Neelam colour chart cashmere",
    "Custom dyed pashmina shawls",
    "Artisanal textile shade variation",
    "Cashmere sample approval process",
    "Handmade garment dyeing Kathmandu",
    "Precision textile manufacturing Nepal",
  ],
  alternates: {
    canonical: `${baseUrl}/color-reference`,
  },
  openGraph: {
    title: "Vibrant Cashmere: Our Global Colour & Dyeing Standards",
    description: "Expert colour matching for bespoke cashmere orders using international Pantone TPX standards.",
    url: `${baseUrl}/color-reference`,
    type: "website",
  },
};

export default function Page() {
  return (
    <div>
      {/* 2. RICH JSON-LD FOR TECHNICAL STANDARDS */}
      <Script
        id="color-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${baseUrl}/color-reference/#webpage`,
                "url": `${baseUrl}/color-reference`,
                "name": "Cashmere Colour Reference & Dyeing Guide",
                "description": "Technical guide on using Pantone TPX and Neelam colour systems for custom cashmere manufacturing.",
                "publisher": { "@id": `${baseUrl}/#organization` }
              },
              {
                "@type": "HowTo",
                "name": "How to Order Custom Cashmere Colours",
                "description": "Our process for ensuring colour accuracy in handmade textiles.",
                "step": [
                  {
                    "@type": "HowToStep",
                    "text": "Client provides a Pantone TPX or custom shade reference."
                  },
                  {
                    "@type": "HowToStep",
                    "text": "We create and approve a physical sample before mass production."
                  },
                  {
                    "@type": "HowToStep",
                    "text": "Artisanal hand-dyeing begins, allowing for 5-10% natural variation."
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
                  { "@type": "ListItem", "position": 2, "name": "Colour Reference", "item": `${baseUrl}/color-reference` }
                ]
              }
            ]
          })
        }}
      />

      <PageHeader image={Banner} />

      {/* 3. SEMANTIC STRUCTURE FOR CRAWLERS */}
      <main className="container mx-auto px-4 md:px-6">
        <article aria-labelledby="color-guide-heading">
          {/* SEO-focused hidden header hierarchy */}
          <header className="sr-only">
            <h1 id="color-guide-heading">Cashmere Dyeing Standards: Pantone TPX & Neelam Systems</h1>
            <p>Our commitment to colour accuracy and artisanal textile beauty.</p>
          </header>

          <ColorSection />

          {/* Hidden text for context to help search bots understand '5-10% variation' */}
          <section className="sr-only">
            <h2>Natural Colour Variation in Handmade Textiles</h2>
            <p>Due to the handmade nature of our cashmere and the effects of sunlight or room lighting, a 5-10% shade variation is a hallmark of authentic pashmina.</p>
          </section>
        </article>
      </main>
    </div>
  );
}