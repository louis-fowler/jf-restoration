import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from "@vercel/speed-insights/next"
import ClarityInit from "./ClarityInit";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const BASE = "https://jfrestoration.co.nz";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "John Fowler Restoration",
    template: "%s | John Fowler Restoration",
  },
  description:
    "Antique and vintage furniture restoration in Auckland, New Zealand. Over 25 years of experience.",
  openGraph: {
    siteName: "John Fowler Restoration",
    type: "website",
    locale: "en_NZ",
    url: BASE,
    title: "John Fowler Restoration",
    description:
      "Antique and vintage furniture restoration in Auckland, New Zealand. Over 25 years of experience.",
    images: [
      {
        url: "/images/homebanner.webp",
        width: 1200,
        height: 630,
        alt: "John Fowler Restoration workshop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Fowler Restoration",
    description: "Antique furniture restoration in Auckland, New Zealand.",
    images: ["/images/homebanner.webp"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "John Fowler Restoration",
  description:
    "Antique and vintage furniture restoration in Auckland, New Zealand. Over 25 years of experience.",
  url: BASE,
  telephone: "+6493609945",
  email: "johngrey.fowler@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5 Tuarangi Road",
    addressLocality: "Grey Lynn",
    addressRegion: "Auckland",
    postalCode: "1021",
    addressCountry: "NZ",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -36.8613,
    longitude: 174.7384,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  sameAs: ["https://www.instagram.com/johnfowlerrestoration"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
        <ClarityInit />
      </body>
    </html>
  );
}
