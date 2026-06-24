import React from "react";
import Banner from "@/public/page-banner/page-banner.png";
import PageHeader from "@/components/page-header";
import Donation from "@/components/about/donation";

// SEO Imports
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl } from "@/components/seo/organization-structure";

// 1. ADVANCED DESCRIPTIVE METADATA
export const metadata: Metadata = {
  title: "Our Social Impact | Philanthropy in Rural Nepal",
  description:
    "Discover how Cashmere House of Nepal gives back. A portion of our proceeds supports essential healthcare and quality education for senior citizens and children in Nepal's rural communities.",
  keywords: [
    "Cashmere House of Nepal social responsibility",
    "Ethical cashmere manufacturing",
    "Support children's education Nepal",
    "Rural healthcare donations Nepal",
    "Sustainable pashmina brand",
    "Charitable textile company Kathmandu",
    "Senior citizen welfare Nepal",
    "Giving back to Himalayan communities",
  ],
  alternates: {
    canonical: `${baseUrl}/donation`,
  },
  openGraph: {
    title: "Empowering Rural Nepal: Our Commitment to Social Impact",
    description: "Your purchase makes a difference. Learn about our donation programs for rural education and healthcare.",
    url: `${baseUrl}/donation`,
    type: "website",
    images: [
      {
        url: "/images/donation-impact-og.jpg", // Recommended: Real photo of the community or school
        width: 1200,
        height: 630,
        alt: "Community support project by Cashmere House of Nepal",
      },
    ],
  },
};

export default function Page() {
  return (
    <div>
      {/* 2. RICH JSON-LD GRAPH FOR PHILANTHROPY */}
      <Script
        id="donation-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${baseUrl}/donation/#webpage`,
                "url": `${baseUrl}/donation`,
                "name": "Social Responsibility & Philanthropy",
                "description": "Information regarding the charitable initiatives of Cashmere House of Nepal supporting healthcare and education.",
                "publisher": { "@id": `${baseUrl}/#organization` }
              },
              {
                "@type": "Service",
                "name": "Rural Community Support Program",
                "serviceType": "Charitable Giving",
                "provider": { "@id": `${baseUrl}/#organization` },
                "description": "Providing financial support for the healthcare of senior citizens and education for children in rural Nepal.",
                "areaServed": {
                  "@type": "Country",
                  "name": "Nepal"
                }
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
                  { "@type": "ListItem", "position": 2, "name": "Our Impact", "item": `${baseUrl}/donation` }
                ]
              }
            ]
          })
        }}
      />

      <PageHeader image={Banner} />

      <main>
        {/* 3. SEMANTIC HTML & HIDDEN HEADERS FOR SEO BOTS */}
        <article className="max-w-7xl mx-auto py-10">
          <header className="sr-only">
            <h1>Cashmere House of Nepal: Supporting Rural Communities</h1>
            <p>Our contribution to senior healthcare and children's education in rural Nepal.</p>
          </header>

          <section aria-label="Donation and Social Welfare Initiatives">
            <Donation />
          </section>
        </article>
      </main>
    </div>
  );
}