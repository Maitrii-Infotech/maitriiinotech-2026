import type { Metadata } from "next";
import "./globals.css";
import PageTransition from "@/components/PageTransition";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { SITE_URL, ORGANIZATION_JSON_LD, WEBSITE_JSON_LD } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Maitrii Infotech | Portfolio",
  description:
    "Maitrii Infotech — a design and full-stack studio building award-worthy digital experiences.",
  icons: { icon: { url: "/maitrii-infotech-logo.svg", type: "image/svg+xml" } },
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
