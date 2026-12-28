import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import Loader from "@/components/ui/Loader";
import MotionProvider from "@/components/ui/MotionProvider";
import { siteUrl } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NOCTIS — Photography & Film Studio",
    template: "%s | NOCTIS Studio",
  },
  description:
    "An independent photography and film studio crafting cinematic imagery for brands, publications and people who refuse the ordinary.",
  keywords: [
    "photography studio",
    "film studio",
    "cinematic photography",
    "editorial photography",
    "brand film",
    "Kuala Lumpur studio",
  ],
  authors: [{ name: "NOCTIS Studio" }],
  creator: "NOCTIS Studio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "NOCTIS Studio",
    title: "NOCTIS — Photography & Film Studio",
    description:
      "Cinematic photography and film for brands that refuse the ordinary.",
    images: [
      {
        url: "/images/design/hero.jpg",
        width: 1280,
        height: 720,
        alt: "NOCTIS Studio — cinematic photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOCTIS — Photography & Film Studio",
    description:
      "Cinematic photography and film for brands that refuse the ordinary.",
    images: ["/images/design/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NOCTIS Studio",
  url: siteUrl,
  description:
    "Independent photography and film studio crafting cinematic imagery.",
  email: "hello@noctis.studio",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Unit 07, Level 12, Jalan Ampang",
    addressLocality: "Kuala Lumpur",
    postalCode: "50450",
    addressCountry: "MY",
  },
  sameAs: [
    "https://instagram.com",
    "https://vimeo.com",
    "https://behance.net",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="grain bg-ink text-bone antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <Loader />
          <CustomCursor />
          <SmoothScroll />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-bone focus:px-4 focus:py-2 focus:text-ink"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
