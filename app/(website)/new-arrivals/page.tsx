import Banner from "@/public/page-banner/page-banner.png";
import PageHeader from "@/components/page-header";
import { getProductsPreview } from "@/actions/product";
import { IProductPreview } from "@/interfaces";
import NewArrivalShow from "@/components/product/new-arrival-show";

// SEO Imports
import { Metadata } from "next";
import Script from "next/script";
import { baseUrl, ogImage } from "@/components/seo/organization-structure";

// 1. DYNAMIC & DESCRIPTIVE METADATA
export const metadata: Metadata = {
  title: "New Arrivals | Latest Handmade Cashmere & Pashmina 2026",
  description:
    "Discover the newest additions to our collection. From baby cashmere stoles to artisanal wraps, explore our latest handmade luxury textiles fresh from the looms of Kathmandu, Nepal.",
  keywords: [
    "New arrival cashmere Nepal",
    "Latest pashmina designs 2026",
    "Handmade baby cashmere stoles",
    "New luxury wraps Nepal",
    "Artisanal cashmere collection",
    "Fresh Himalayan textiles",
    "Limited edition pashmina shawls",
  ],
  alternates: {
    canonical: `${baseUrl}/new-arrivals`,
  },
  openGraph: {
    title: "New Arrivals: Fresh Handmade Luxury from Nepal",
    description: "Be the first to see our latest handcrafted pashmina and cashmere designs, fresh from our traditional looms in Kathmandu.",
    url: `${baseUrl}/new-arrivals`,
    type: "website",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Latest Cashmere Arrivals from Cashmere House of Nepal",
      },
    ],
  },
};

export default async function Page() {
  const response = await getProductsPreview();

  if (response.error || !response.data) {
    return (
      <p className="h-screen flex items-center justify-center ">
        OOPS! Something went wrong
      </p>
    );
  }

  const products: IProductPreview[] = response.data;
  const newArrivals = products.filter((product) => product.new_arrival);

  return (
    <div className="mb-12">
      {/* 2. ENHANCED COLLECTION & ITEMLIST SCHEMA */}
      <Script
        id="new-arrivals-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": `${baseUrl}/new-arrivals/#webpage`,
                "url": `${baseUrl}/new-arrivals`,
                "name": "New Arrivals: Handmade Cashmere & Pashmina",
                "description": "Explore the latest 2026 collection of exclusive handmade cashmere stoles and wraps.",
                "publisher": { "@id": `${baseUrl}/#organization` }
              },
              {
                "@type": "ItemList",
                "name": "New Arrival Products",
                "numberOfItems": newArrivals.length,
                "itemListElement": newArrivals.map((product, index) => ({
                  "@type": "ListItem",
                  "position": index + 1,
                  "name": product.name,
                  "url": `${baseUrl}/products/${product.slug}`,
                  "image": product.thumbnail1
                }))
              }
            ]
          })
        }}
      />

      <PageHeader image={Banner} />

      <main>
        {/* 3. SEMANTIC HTML HIERARCHY */}
        <header className="sr-only">
          <h1>Newest Handmade Cashmere Arrivals - 2026 Collection</h1>
          <p>Discover luxury artisanal wraps and stoles handcrafted in the heart of Nepal.</p>
        </header>

        <NewArrivalShow products={newArrivals} />
      </main>
    </div>
  );
}