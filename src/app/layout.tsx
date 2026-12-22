import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { siteUrl } from "../lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "See The Impact – Sustainability Scores for Brands & Products",
  description: "See The Impact helps users compare brands, analyze products, and understand sustainability scores through real-time AI-powered insights.",
  keywords: "sustainability, eco score, brand score, product analysis, environmental impact, green alternatives, see the impact",
  authors: [{ name: "See The Impact" }],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "See The Impact – Sustainability Scores for Brands & Products",
    description: "Instantly see the environmental footprint behind brands and products, powered by AI.",
    url: siteUrl,
    siteName: "See The Impact",
    type: "website",
    images: [
      {
        url: new URL("images/City-Clean.png", siteUrl).href,
        alt: "See The Impact – clean city",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "See The Impact – Sustainability Scores for Brands & Products",
    description: "Analyze the sustainability impact of brands and products with AI.",
    images: [new URL("images/City-Clean.png", siteUrl).href],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
