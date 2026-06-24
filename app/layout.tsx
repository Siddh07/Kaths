import "./globals.css";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

// 1. IMPROVISED VIEWPORT & METADATA
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff", // Matches your brand aesthetic
};

export const metadata: Metadata = {
  title: {
    default: "Cashmere House of Nepal | Leading Manufacturer & Exporter of Pure Pashmina",
    template: "%s | Cashmere House of Nepal",
  },
  description:
    "Premium cashmere manufacturer in Nepal since 1995. Exporting authentic handmade pashmina, silk, and woolen products worldwide. Custom designs for scarves, blankets, and accessories crafted from Himalayan Chyangra goat wool.",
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
    "Chyangra clothes",
    "Chyangra sweater",
    "Chyangra",
    "cashmere shawl",
    "cashmere muffler",
    "cashmere blanket",
    "cashmere poncho",
    "cashmere knitwear",
    "cashmere stole",
    "cashmere cardigan",
    "cashmere cape",
    "Cashmere House of Nepal",
    "Cashmere Manufacturer Nepal",
    "Pashmina Exporter Nepal",
    "Handmade Cashmere Nepal",
    "Wholesale Pashmina Scarves",
    "Chyangra Pashmina",
    "Pure Cashmere Blanket",
    "Custom Cashmere Designs",
    "Nepal Textile Factory",
  ],
  metadataBase: new URL("https://www.cashmerehouseofnepal.com.np"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Cashmere House of Nepal | Authentic Handmade Cashmere & Pashmina",
    description: "Reviving the heritage of exclusive Himalayan art. Exporting luxury handmade cashmere worldwide since 1995.",
    url: "https://www.cashmerehouseofnepal.com.np",
    siteName: "Cashmere House of Nepal",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Exquisite Cashmere Products from Nepal",
      },
    ],
    locale: "en_NP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cashmere House of Nepal | Premium Pashmina Manufacturer",
    description: "Authentic handmade cashmere products from the heart of the Himalayas.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">

      <head><meta name="google-site-verification" content="tESmp0aYF5C-xICUnPGbd-R4cMPO91JEV2MVzThKHjA" /><meta name="google-site-verification" content="tESmp0aYF5C-xICUnPGbd-R4cMPO91JEV2MVzThKHjA" /></head>
      <body className={inter.className}>
        {/* 2. ENHANCED JSON-LD GRAPH */}
        <Script
          id="organization-structured-data"
          type="application/ld+json"
          strategy="afterInteractive" // Improved performance
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["Organization", "LocalBusiness"],
                  "@id": "https://www.cashmerehouseofnepal.com.np/#organization",
                  "name": "Cashmere House of Nepal",
                  "url": "https://www.cashmerehouseofnepal.com.np",
                  "logo": "https://www.cashmerehouseofnepal.com.np/logo.png",
                  "description": "Leading manufacturer and exporter of exclusive handmade pashmina and cashmere in Nepal since 1995.",
                  "foundingDate": "1995",
                  "areaServed": "Worldwide",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Arohti, Balaju 16",
                    "addressLocality": "Kathmandu",
                    "addressRegion": "Bagmati",
                    "postalCode": "44600",
                    "addressCountry": "NP"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 27.7348,
                    "longitude": 85.3005
                  },
                  "telephone": "+977-1-4880461",
                  "email": "chofnepal@gmail.com",
                  "sameAs": [
                    "https://www.facebook.com/cashmerehouseofnepal",
                    "https://www.instagram.com/cashmerehouseofnepal"
                  ],
                  "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                    "opens": "09:00",
                    "closes": "21:00"
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.cashmerehouseofnepal.com.np/#website",
                  "url": "https://www.cashmerehouseofnepal.com.np",
                  "name": "Cashmere House of Nepal",
                  "publisher": {
                    "@id": "https://www.cashmerehouseofnepal.com.np/#organization"
                  }
                }
              ]
            }),
          }}
        />

        {children}

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}