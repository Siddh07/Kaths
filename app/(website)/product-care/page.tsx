import React from "react";
import Banner from "@/public/page-banner/page-banner.png";
import PageHeader from "@/components/page-header";

// SEO Imports
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl } from "@/components/seo/organization-structure";

// 1. HIGH-AUTHORITY METADATA
export const metadata: Metadata = {
  title: "Cashmere Care Guide | Professional Wash & Storage Tips",
  description:
    "Protect your investment with our expert guide on washing, drying, and storing pure Himalayan pashmina. Learn moth-prevention techniques and hand-washing steps to keep your cashmere soft for years.",
  keywords: [
    "how to wash cashmere at home",
    "storing pashmina shawls correctly",
    "cashmere dry clean vs hand wash guide",
    "prevent moth damage in pashmina",
    "cleaning handmade cashmere blankets",
    "maintaining 100% chyangra pashmina",
    "best soap for cashmere washing",
  ],
  alternates: {
    canonical: `${baseUrl}/product-care`,
  },
  openGraph: {
    title: "Essential Care: Maintaining Your Luxury Cashmere",
    description: "Expert manufacturing advice on preserving the lifespan of your hand-loomed pashmina and cashmere products.",
    url: `${baseUrl}/product-care`,
    type: "article",
  },
};

export default function Page() {
  return (
    <div>
      {/* 2. ENHANCED FAQ SCHEMA - This helps you dominate "How-to" search results */}
      <Script
        id="care-faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Can I wash pure cashmere at home?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "While professional dry cleaning is often recommended to maintain shape, you can hand wash cashmere at home. Use lukewarm water and a specialized pH-neutral cashmere shampoo or mild baby shampoo to protect the delicate fibers."
                }
              },
              {
                "@type": "Question",
                "name": "How do I dry a pashmina shawl without ruining it?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Never wring or twist cashmere. Instead, press excess water out by rolling the garment in a clean towel. Lay it flat on a drying rack in its original shape, away from direct sunlight or heat sources."
                }
              },
              {
                "@type": "Question",
                "name": "How can I prevent moths from damaging my cashmere?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Always clean garments before seasonal storage as moths are attracted to body oils and scents. Store your cashmere folded flat in breathable cotton bags or airtight bins with cedar blocks or lavender sachets."
                }
              }
            ]
          })
        }}
      />

      <PageHeader image={Banner} />

      <main className="container mx-auto px-4 md:px-6 mb-12">
        <article className="bg-white text-black border border-gray-100 shadow-sm rounded-lg overflow-hidden">
          <div className="max-w-4xl mx-auto">
            {/* Semantic & SEO Friendly Header */}
            <header className="border-b border-gray-200 p-8 text-center">
              <h1 className="text-2xl font-semibold text-gray-800 tracking-wide uppercase">
                Artisanal Product Care Instructions
              </h1>
              <p className="text-gray-500 mt-2 italic">Preserving the softness and longevity of your Himalayan pashmina.</p>
            </header>

            <div className="p-8 space-y-8 text-gray-700 text-lg leading-relaxed">
              <section aria-labelledby="wash-heading">
                <h2 id="wash-heading" className="text-xl font-bold mb-3 text-gray-900">Washing & Cleaning</h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Generally, high-quality Cashmere is recommended to <strong>Dry Clean Only</strong>.</li>
                  <li>If hand washing, use room temperature water and a specialized mild detergent.</li>
                  <li>Avoid bleach or harsh fabric softeners which can strip the natural lanolin.</li>
                </ul>
              </section>

              <section aria-labelledby="dry-heading">
                <h2 id="dry-heading" className="text-xl font-bold mb-3 text-gray-900">Drying Techniques</h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Gently press out excess water; <strong>do not wring or twist</strong> the fabric.</li>
                  <li>Lay the product flat on a clean, light-colored towel in its natural shape.</li>
                  <li>Dry completely in the shade before folding.</li>
                </ul>
              </section>

              <section aria-labelledby="store-heading">
                <h2 id="store-heading" className="text-xl font-bold mb-3 text-gray-900">Storage & Protection</h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Ensure garments are 100% clean before storage; moths are attracted to organic residues.</li>
                  <li><strong>Never hang cashmere</strong>; gravity will distort the shoulders and length.</li>
                  <li>Store folded in a cool, dry place to prevent fiber stress.</li>
                </ul>
              </section>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}