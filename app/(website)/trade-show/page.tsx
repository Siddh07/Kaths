import React from "react";
import Banner from "@/public/page-banner/page-banner.png";
import PageHeader from "@/components/page-header";
import TradeShow from "@/components/about/trade-show";

// SEO Imports
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl } from "@/components/seo/organization-structure";

// 1. HIGH-AUTHORITY B2B METADATA
export const metadata: Metadata = {
  title: "International Trade Shows | Global Export Excellence Since 2002",
  description:
    "Cashmere House of Nepal showcases premium pashmina at world-class exhibitions. From the NY Gift Show to Frankfurt Ambience and Milan, explore our 20+ year history of international trade fairs.",
  keywords: [
    "Cashmere House of Nepal trade shows",
    "NY Gift Show participant",
    "Frankfurt Ambience Trade Fair",
    "Macef Milan exhibition",
    "International pashmina exporter",
    "Fukuoka Gift Show Nepal",
    "Global cashmere supply chain",
    "Textile trade fair history",
  ],
  alternates: {
    canonical: `${baseUrl}/trade-shows`,
  },
  openGraph: {
    title: "Global Presence: Our International Trade Show History",
    description: "Witness our journey across the world's most prestigious gift and textile fairs, showcasing authentic Nepalese craftsmanship.",
    url: `${baseUrl}/trade-shows`,
    type: "website",
  },
};

export default function Page() {
  return (
    <div>
      {/* 2. ENHANCED JSON-LD FOR GLOBAL TRUST */}
      <Script
        id="tradeshow-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${baseUrl}/trade-shows/#webpage`,
                "url": `${baseUrl}/trade-shows`,
                "name": "Global Trade Fair & Exhibition History",
                "description": "Historical record and upcoming schedule of Cashmere House of Nepal's international trade show participation.",
                "publisher": { "@id": `${baseUrl}/#organization` }
              },
              {
                "@type": "Organization",
                "@id": `${baseUrl}/#organization`,
                "name": "Cashmere House of Nepal",
                "hasCredential": [
                  {
                    "@type": "EducationalOccupationalCredential",
                    "name": "International Trade Fair Exhibitor Since 2002"
                  }
                ],
                "knowsAbout": ["International Logistics", "Global Textile Standards", "B2B Export"]
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
                  { "@type": "ListItem", "position": 2, "name": "Trade Shows", "item": `${baseUrl}/trade-shows` }
                ]
              }
            ]
          })
        }}
      />

      <PageHeader image={Banner} />

      {/* 3. SEMANTIC MAIN CONTENT */}
      <main className="container mx-auto px-4 md:px-6 mb-12">
        <article aria-labelledby="tradeshow-heading">
          <header className="sr-only">
            <h1 id="tradeshow-heading">International Trade Fair Participation - Global Pashmina Exporter</h1>
            <p>Our commitment to excellence on the global stage since 2002.</p>
          </header>

          <section>
            {/* SEO Tip: Ensure the TradeShow component uses H2 or H3 for specific fair names */}
            <TradeShow />
          </section>

          {/* Hidden context to help index specific locations mentioned in the component */}
          <section className="sr-only">
            <h2>Past Exhibitions</h2>
            <ul>
              <li>NY Gift Show, New York, USA</li>
              <li>Frankfurt Ambience / Momema, Germany</li>
              <li>Macef Milan, Italy</li>
              <li>Fukuoka International Gift Show, Japan</li>
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}