import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SmoothScroll } from "@/components/carmaxx/smooth-scroll";
import { SITE, FAQS } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#05060A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Car Detailing in Latur | CarMaxx — PPF, Ceramic & Graphene Studio",
    template: "%s | CarMaxx Latur",
  },
  description:
    "Garware-authorized PPF, ceramic & graphene studio in Latur. 4.7★ on Google. Book on WhatsApp: +91 99237 51091.",
  keywords: [
    "car detailing Latur",
    "PPF Latur",
    "paint protection film Latur",
    "ceramic coating Latur",
    "graphene coating Latur",
    "Garware PPF Latur",
    "car detailing studio near me",
    "car denting painting Latur",
    "car wash Latur",
    "CarMaxx Latur",
  ],
  authors: [{ name: "CarMaxx Car Detailing Studio" }],
  creator: "CarMaxx",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CarMaxx — Gloss Beyond Limits | Car Detailing Studio in Latur",
    description:
      "Garware-authorized PPF, ceramic & graphene coating studio in Latur. 4.7★ rated. Book instantly on WhatsApp: +91 99237 51091.",
    url: SITE.url,
    siteName: "CarMaxx Car Detailing Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-card.jpg",
        width: 1152,
        height: 864,
        alt: "CarMaxx Car Detailing Studio Latur — Gloss Beyond Limits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CarMaxx — Car Detailing Studio in Latur",
    description:
      "Garware-authorized PPF, ceramic & graphene coating in Latur. 4.7★ on Google. Book: +91 99237 51091.",
    images: ["/images/og-card.jpg"],
  },
  robots: { index: true, follow: true },
};

/** LocalBusiness schema for local SEO. */
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  alternateName: "कारमेक्सएक्स कार डिटेलिंग स्टूडियो",
  description: SITE.description,
  slogan: SITE.tagline,
  url: SITE.url,
  image: `${SITE.url}/images/og-card.jpg`,
  logo: `${SITE.url}/brand/logo.png`,
  telephone: SITE.phone,
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Card, EMI",
  address: {
    "@type": "PostalAddress",
    streetAddress: "At Thormote Lawns, Ausa - Latur Rd, in front of Tulsi Veg Hotel, Pragati Nagar",
    addressLocality: "Latur",
    addressRegion: "Maharashtra",
    postalCode: "413531",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.address.geo.lat,
    longitude: SITE.address.geo.lng,
  },
  hasMap: SITE.social.mapsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "21:00",
    },
  ],
  sameAs: [SITE.social.instagram, SITE.social.mapsUrl],
  areaServed: [
    { "@type": "City", name: "Latur" },
    { "@type": "City", name: "Ausa" },
    { "@type": "City", name: "Nilanga" },
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Paint Protection Film (PPF) Installation", description: "Garware PPF with up to 10-year e-warranty" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Ceramic Coating", description: "9H ceramic coating with up to 5-year warranty" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Graphene Coating", description: "Flagship graphene coating with deep wet-look gloss" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Paintless Dent Repair", description: "PDR dent removal keeping original factory paint" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Car Painting", description: "Computerised colour matching and premium resprays" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Car Accessories", description: "7D mats, ambient lighting, sunfilms, body kits with expert fitting" },
    },
  ],
};

/** FAQ schema for rich results — mirrors all on-page FAQs. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} ${grotesk.variable} antialiased bg-background text-foreground overflow-x-clip`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        {/* Website Management: loads the visual live-edit overlay on public pages
            when an armed admin session exists (flag + token in localStorage). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(location.pathname.indexOf('/admin')===0)return;if(localStorage.getItem('cmx_live_edit')!=='1')return;if(!localStorage.getItem('cmx_admin_token')){localStorage.removeItem('cmx_live_edit');return;}var s=document.createElement('script');s.src='/live-edit/client.js';document.head.appendChild(s);}catch(e){}})();",
          }}
        />
        <SmoothScroll />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
