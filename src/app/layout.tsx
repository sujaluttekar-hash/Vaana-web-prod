import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Nav, Footer, PreviewBanner } from "@/components/SiteChrome";
import { property } from "@/data/property";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://vaana.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Vaana by the Fort — Luxury glamping suites near Tikona Fort & Pawna Lake", template: "%s · Vaana by the Fort" },
  description:
    "Twelve canopy-roof glamping suites with private open-air jacuzzis, below Tikona Fort and facing Pawna Lake, near Lonavala. A StayVista retreat.",
  openGraph: {
    type: "website",
    siteName: property.name,
    locale: "en_IN",
    // Official StayVista cover photo for this listing (img.vistarooms.com) — used here
    // only as the link-preview image. Not placed on the page itself: we haven't
    // confirmed what scene it shows, since this workspace has no way to view a remote
    // image directly. Swap for real photography once available.
    images: ["https://img.vistarooms.com/gallery/vaana-ce374c.JPG"],
  },
  robots: process.env.NEXT_PUBLIC_PREVIEW_BANNER === "off" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#141C16", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: property.name,
  description: "Luxury glamping suites with private jacuzzis below Tikona Fort, facing Pawna Lake.",
  address: { "@type": "PostalAddress", addressRegion: "Maharashtra", addressCountry: "IN", addressLocality: "Tikona, near Lonavala" },
  numberOfRooms: property.suites.value,
  petsAllowed: false,
  aggregateRating: { "@type": "AggregateRating", ratingValue: property.rating.value, reviewCount: property.reviewCount.value, bestRating: 5 },
  amenityFeature: ["Infinity pool", "Private jacuzzi", "Restaurant", "Lawn", "Amphitheatre"].map((n) => ({ "@type": "LocationFeatureSpecification", name: n, value: true })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ivory focus:p-3">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <PreviewBanner />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
