import Script from "next/script";
import logo from "@/public/logo/logo.jpg";

// Assets and Global Constants
export const ogImage = logo.src;
export const brandLogo = logo.src;
export const baseUrl = "https://www.cashmerehouseofnepal.com.np";

export default function OrganizationSchema() {
    return (
        <>
            <Script
                id="organization-schema"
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
                                "alternateName": ["CH of Nepal", "Cashmere House Nepal", "CHON"],
                                "url": baseUrl,
                                "logo": {
                                    "@type": "ImageObject",
                                    "url": brandLogo,
                                    "width": "600",
                                    "height": "600"
                                },
                                "image": ogImage,
                                "priceRange": "$$$", // Indicates luxury/premium positioning
                                "description":
                                    "Since 1995, Cashmere House of Nepal has been a premier family-owned manufacturer and global exporter of 100% pure Chyangra Pashmina. We specialize in handmade cashmere, silk, and wool textiles, offering custom manufacturing and wholesale services.",
                                "foundingDate": "1995",
                                "knowsAbout": ["Cashmere Manufacturing", "Pashmina Export", "Himalayan Textiles", "Hand-loomed Weaving"],

                                // Primary Manufacturing Hub
                                "address": {
                                    "@type": "PostalAddress",
                                    "streetAddress": "Arohti, Balaju 16",
                                    "addressLocality": "Kathmandu",
                                    "addressRegion": "Bagmati",
                                    "postalCode": "44600",
                                    "addressCountry": "NP"
                                },

                                // Linking the Thamel Outlet as a department/sub-brand
                                "department": [
                                    {
                                        "@type": "LocalBusiness",
                                        "name": "Cashmere House of Nepal - Thamel Factory Outlet",
                                        "image": ogImage,
                                        "telephone": "+977-9851030301",
                                        "address": {
                                            "@type": "PostalAddress",
                                            "streetAddress": "Bhagawati Marga, Thamel 16",
                                            "addressLocality": "Kathmandu",
                                            "addressCountry": "NP"
                                        }
                                    }
                                ],

                                "geo": {
                                    "@type": "GeoCoordinates",
                                    "latitude": 27.7348,
                                    "longitude": 85.3005
                                },

                                "telephone": ["+977-1-4880461", "+977-9851030301"],
                                "email": "chofnepal@gmail.com",

                                "contactPoint": [
                                    {
                                        "@type": "ContactPoint",
                                        "telephone": "+977-9851030301",
                                        "contactType": "Sales and Export",
                                        "areaServed": "Worldwide",
                                        "availableLanguage": ["English", "Nepali", "Hindi"]
                                    },
                                    {
                                        "@type": "ContactPoint",
                                        "telephone": "+977-1-4880461",
                                        "contactType": "Customer Support",
                                        "areaServed": "NP"
                                    }
                                ],

                                "sameAs": [
                                    "https://www.instagram.com/cashmerehouseofnepal"
                                    // Add LinkedIn or Pinterest if available for B2B reach
                                ]
                            },
                            {
                                "@type": "WebSite",
                                "@id": `${baseUrl}/#website`,
                                "url": baseUrl,
                                "name": "Cashmere House of Nepal",
                                "publisher": { "@id": `${baseUrl}/#organization` },
                                "inLanguage": ["en-US"]
                            },
                            {
                                "@type": "Service",
                                "name": "B2B Cashmere Manufacturing",
                                "serviceType": "Custom Textile Production",
                                "provider": { "@id": `${baseUrl}/#organization` },
                                "areaServed": "Worldwide",
                                "description": "Customized production of high-end pashmina and cashmere products for international brands and boutiques."
                            }
                        ]
                    }),
                }}
            />
        </>
    );
}