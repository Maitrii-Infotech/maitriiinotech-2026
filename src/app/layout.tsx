import type { Metadata, Viewport } from "next";
import "./globals.css";
import PageTransition from "@/components/PageTransition";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { SITE_URL, SITE_NAME, ORGANIZATION_JSON_LD, WEBSITE_JSON_LD } from "@/lib/seo";

const HOME_TITLE = "Custom Software Development in Jaipur | Maitrii Infotech";
const HOME_DESCRIPTION =
  "Maitrii Infotech is a Jaipur-based studio building custom web apps, mobile apps, AI/ML integrations, and fintech platforms for startups and enterprises.";
// PNG, not SVG — LinkedIn/Facebook/Twitter often fail to render SVG og:image.
const HOME_LOGO_URL = `${SITE_URL}/maitrii-infotech-logo.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords: [
    "custom software development Jaipur",
    "IT services India",
    "AI development company",
    "fintech platform development",
    "web app development",
    "mobile app development",
  ],
  applicationName: SITE_NAME,
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "/" },
  icons: { icon: { url: "/maitrii-infotech-logo.svg", type: "image/svg+xml" } },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [{ url: HOME_LOGO_URL }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [HOME_LOGO_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Empty until keys are added to .env — Next omits unset meta tags, so this
  // is safe to ship now and "just works" the moment a key is filled in.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "GHTNlfucNsHF468B9qPoUuWt5i_xjmysy0ERub6aGZU",
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION || "DBF9B5CAA8AEDED2B3CACC67B61835C5",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1428",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* No-JS fallback: the falling-block heading mask can't drop without
            JS, so hide the covers entirely and show the plain headline. */}
        <noscript>
          <style>{`.fb-covers,.fb-canvas{display:none!important}`}</style>
        </noscript>
        {/* Inline (not next/script) so JS-less crawlers (Bing, Yandex, some
            AI bots) still see it. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSON_LD) }}
        />
      </head>
      <body>
        <PageTransition />
        <SmoothScroll />
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
