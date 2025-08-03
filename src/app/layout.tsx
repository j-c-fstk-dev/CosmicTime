import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "CosmicTime - Every Moment is a Galactic Journey",
  description:
  "Transform your special moments into NASA-grade certificates showing exact planetary positions using real astronomical data. Premium space-themed keepsakes for life's most important moments.",
  keywords:
  "space certificates, NASA data, planetary positions, cosmic moments, personalized gifts, astronomy, space exploration",
  openGraph: {
    title: "CosmicTime - Every Moment is a Galactic Journey",
    description:
    "Transform your special moments into NASA-grade certificates showing exact planetary positions using real astronomical data.",
    type: "website",
    url: "https://cosmictime.com"
  },
  twitter: {
    card: "summary_large_image",
    title: "CosmicTime - Every Moment is a Galactic Journey",
    description:
    "Transform your special moments into NASA-grade certificates showing exact planetary positions using real astronomical data."
  }
};

export default function RootLayout({
  children
}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en" data-oid="b1jifow">
      <head data-oid=".f0q60y">
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          data-oid="_1r-5h3" />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
          data-oid="760qdy9" />

      </head>
      <body className="antialiased" data-oid="hqec2:a">
        {children}

        <Script
          src="https://cdn.jsdelivr.net/gh/onlook-dev/onlook@main/apps/web/client/public/onlook-preload-script.js"
          strategy="afterInteractive"
          type="module"
          id="https://cdn.jsdelivr.net/gh/onlook-dev/onlook@main/apps/web/client/public/onlook-preload-script.js"
          data-oid="9669w.e">
        </Script>
      </body>
    </html>);

}