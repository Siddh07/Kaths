import Banner from "@/public/page-banner/page-banner2.png";
import PageHeader from "@/components/page-header";
import ContactSection from "@/components/sections/contact-section";

// SEO Imports
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl } from "@/components/seo/organization-structure";

// 1. ADVANCED DESCRIPTIVE METADATA
export const metadata: Metadata = {
  title: "Contact Us | Cashmere House of Nepal - Factory & Showroom",
  description:
    "Connect with Nepal's premier cashmere manufacturer. Visit our Thamel showroom or contact our Kathmandu factory for wholesale inquiries, custom pashmina designs, and international export support.",
  keywords: [
    "Contact Cashmere House of Nepal",
    "Cashmere manufacturer Kathmandu contact",
    "Wholesale pashmina inquiries Nepal",
    "Thamel cashmere showroom address",
    "Handmade cashmere export inquiries",
    "Custom pashmina design consultations",
    "Bulk cashmere supply Kathmandu",
  ],
  alternates: {
    canonical: `${baseUrl}/contact`,
  },
  openGraph: {
    title: "Get in Touch with Cashmere House of Nepal",
    description: "Reach out for premium pashmina wholesale, custom manufacturing, or to visit our Kathmandu showroom.",
    url: `${baseUrl}/contact`,
    type: "website",
  },
};

export default async function Page() {
  return (
    <>
      {/* 2. ENHANCED LOCAL BUSINESS & CUSTOMER SERVICE SCHEMA */}
      <Script
        id="contact-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ContactPage",
                "@id": `${baseUrl}/contact/#webpage`,
                "url": `${baseUrl}/contact`,
                "name": "Contact Cashmere House of Nepal",
                "description": "Direct contact information for wholesale, retail, and custom cashmere manufacturing inquiries."
              },
              {
                "@type": "LocalBusiness",
                "@id": `${baseUrl}/#organization`,
                "name": "Cashmere House of Nepal",
                "image": "https://cashmerehouseofnepal.com/logo.png",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Bhagawati Marga Thamel 16",
                  "addressLocality": "Kathmandu",
                  "postalCode": "44600",
                  "addressCountry": "NP"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": 27.7166132,
                  "longitude": 85.3104168
                },
                "telephone": "+9779851030301",
                "email": "chofnepal@gmail.com",
                "openingHours": "Mo-Su 09:00-21:00",
                "contactPoint": [
                  {
                    "@type": "ContactPoint",
                    "telephone": "+9779851030301",
                    "contactType": "customer service",
                    "areaServed": "Worldwide",
                    "availableLanguage": ["English", "Nepali", "Hindi"]
                  },
                  {
                    "@type": "ContactPoint",
                    "email": "chofnepal@gmail.com",
                    "contactType": "sales",
                    "areaServed": "Worldwide"
                  }
                ],
                "url": baseUrl
              }
            ]
          })
        }}
      />

      <PageHeader image={Banner} />

      <main>
        {/* 3. SEMANTIC HTML STRUCTURE */}
        <article aria-label="Contact Details and Location">
          <header className="sr-only">
            <h1>Contact our Kathmandu Office & Showroom</h1>
            <p>Expert support for international cashmere wholesale and custom manufacturing.</p>
          </header>

          {/* Main Contact Section */}
          <ContactSection />

          {/* Hidden text helps bots index your location even if it's inside an iframe map */}
          <section className="sr-only">
            <h2>Visit our Showroom in Thamel</h2>
            <p>We are located at Bhagawati Marga Thamel 16, Kathmandu 44600, Nepal. Our doors are open 7 days a week from 9:00 AM to 9:00 PM.</p>
          </section>
        </article>
      </main>
    </>
  );
}