import { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

import { ContentInset } from "./components/ContentInset";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { PrefersReducedMotion } from "./components/PrefersReducedMotion";
import { TopBar } from "./components/TopBar";
import "./global.css";

const inter = Inter({
  subsets: ["latin"],
});

export const revalidate = 120;

export const metadata: Metadata = {
  metadataBase: new URL("https://hypothermia15.github.io/neurodiversity/"),
  alternates: {
    canonical: "./",
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://hypothermia15.github.io/neurodiversity/og-image.png"],
  },
  openGraph: {
    type: "website",
    siteName: "Nöroçeşitlilik Rehberi",
    locale: "tr_TR",
    images: [
      {
        url: "https://hypothermia15.github.io/neurodiversity/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nöroçeşitlilik Rehberi — 9 durum üzerine sade Türkçe bilgi rehberi",
      },
    ],
  },
  icons: [
    { url: "/favicons/favicon.ico" },
    { url: "/favicons/favicon-16x16.png", sizes: "16x16" },
    { url: "/favicons/favicon-32x32.png", sizes: "32x32" },
    { url: "/favicons/favicon-192x192.png", sizes: "192x192" },
  ],
};

export const viewport: Viewport = {
  themeColor: "#860091",
};

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="tr" className={inter.className}>
      <body className="text-text-light dark:text-text-dark bg-background-light dark:bg-background-dark">
        {process.env.GITHUB_PAGES !== "true" && (
          <Script
            defer
            data-domain="neurodiversity.wiki"
            src="/js/script.outbound-links.js"
          ></Script>
        )}
        <PrefersReducedMotion />
        <TopBar />
        <div className="flex flex-col min-h-screen space-y-20 sm:space-y-24">
          <div className="flex-1 flex flex-col space-y-12 sm:space-y-24">
            <Navbar />

            <div className="space-y-12 w-full">
              <ContentInset size="normal">
                <div className="space-y-12">{children}</div>
              </ContentInset>
            </div>
          </div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
