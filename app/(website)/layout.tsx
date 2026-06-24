import React from "react";
import Footer from "@/components/homepage/footer";
import AOSInit from "@/components/aos-init";
import { Navigation } from "@/components/ui/navigation";
import { Toaster } from "@/components/ui/toaster";
import Script from "next/script";
import { Metadata, Viewport } from "next";
import { baseUrl, ogImage } from "@/components/seo/organization-structure";

// 1. ADVANCED METADATA & VIEWPORT
export const viewport: Viewport = {
  themeColor: "#ffffff", // Use your brand's primary color
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Cashmere House of Nepal | Premier Manufacturer & Global Exporter",
    template: "%s | Cashmere House of Nepal",
  },
  description:
    "Leading manufacturer of exclusive handmade cashmere, silk, and wool products in Nepal since 1995. Specializing in Chyangra Pashmina, artisanal stoles, and ethical luxury exports.",
  keywords: [
    "Cashmere Clothes",
    "Cashmere Nepal",
    "Cashmere in Nepal",
    "Cashmere Nepali",
    "Nepali Cashmere",
    "Cashmere shop nepal",
    "Pashmina",
    "Himalayan cashmere",
    "pure cashmere",
    "cashmere sweater",
    "cashmere shawl",
    "cashmere muffler",
    "cashmere blanket",
    "cashmere poncho",
    "cashmere stole",
    "cashmere cardigan",
    "cashmere cape",
  ],
  openGraph: {
    title: "Cashmere House of Nepal | Artisanal Himalayan Luxury",
    description: "Exporting authentic, hand-loomed cashmere and pashmina worldwide since 1995.",
    url: baseUrl,
    siteName: "Cashmere House of Nepal",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Premium Handmade Cashmere Collection from Nepal",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cashmere House of Nepal | Luxury Pashmina Factory",
    description: "Artisanal cashmere manufacturing from the heart of Kathmandu.",
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* 2. ENHANCED MULTI-PART SCHEMA */}
      <Script
        id="website-layout-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": ["Organization", "LocalBusiness"],
                "@id": `${baseUrl}/#organization`,
                "name": "Cashmere House of Nepal",
                "url": baseUrl,
                "logo": {
                  "@type": "ImageObject",
                  "url": `${baseUrl}/logo.png`, // Update with your direct logo path
                  "width": "180",
                  "height": "60"
                },
                "image": ogImage,
                "foundingDate": "1995",
                "description": "Premium manufacturer and global exporter of handmade pashmina and cashmere from Nepal.",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Arohti, Balaju 16",
                  "addressLocality": "Kathmandu",
                  "addressRegion": "Bagmati",
                  "postalCode": "44600",
                  "addressCountry": "NP"
                },
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": "+977-1-4880461",
                  "contactType": "customer service",
                  "email": "chofnepal@gmail.com",
                  "areaServed": "Worldwide"
                }
              },
              {
                "@type": "WebSite",
                "@id": `${baseUrl}/#website`,
                "url": baseUrl,
                "name": "Cashmere House of Nepal",
                "publisher": { "@id": `${baseUrl}/#organization` },
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": `${baseUrl}/products?q={search_term_string}`,
                  "query-input": "required name=search_term_string"
                }
              }
            ]
          })
        }}
      />

      <AOSInit />
      <Navigation />
      <Toaster />

      {/* 3. SEMANTIC MAIN WRAPPING */}
      <main
        id="main-content"
        className="flex-grow mt-[50px] md:mt-[80px] overflow-x-hidden"
      >
        {children}
      </main>

      <Footer />
    </div>
  );
}