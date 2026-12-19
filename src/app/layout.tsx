import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import Script from "next/script";
import { baseUrl, pageDescription, pageTitle, siteUrl } from "@/lib/seo";
import { site } from "@/data/site";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

const ogImage = { url: "/images/og.jpg", width: 1200, height: 630, alt: site.name };

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: pageTitle,
  description: pageDescription,
  applicationName: site.name,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  // The original page had no robots rules. Keep an unconfigured (no site URL) deployment out of the index.
  robots: siteUrl ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: site.logo, apple: site.logo },
  openGraph: { type: "website", siteName: site.name, title: pageTitle, description: pageDescription, url: "/", images: [ogImage] },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDescription, images: [ogImage.url] },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#00708f" };

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
