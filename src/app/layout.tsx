import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://nunosfitness.im"),
  title: {
    default: "Nuno's Fitness Centre | Gym in Douglas, Isle of Man",
    template: "%s | Nuno's Fitness Centre",
  },
  description:
    "Join Nuno's Fitness Centre — one of the Isle of Man's most welcoming and affordable fitness centres in Douglas. No contracts, no joining fees. Personal training available.",
  keywords: [
    "Nuno's Fitness Centre",
    "gym Douglas Isle of Man",
    "personal training Isle of Man",
    "fitness centre Douglas",
    "gym membership Isle of Man",
    "no contract gym Isle of Man",
    "affordable gym Isle of Man",
    "gym Kingswood Grove Douglas",
  ],
  authors: [{ name: "Nuno's Fitness Centre", url: "https://nunosfitness.im" }],
  creator: "Nuno's Fitness Centre",
  publisher: "Nuno's Fitness Centre",
  category: "Health & Fitness",
  alternates: {
    canonical: "https://nunosfitness.im",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://nunosfitness.im",
    siteName: "Nuno's Fitness Centre",
    title: "Nuno's Fitness Centre | Gym in Douglas, Isle of Man",
    description:
      "One of the Isle of Man's most welcoming and affordable fitness centres. No contracts, no joining fees. Personal training from £20.",
    images: [
      {
        url: "/Gallery/Untitled-27.jpg",
        width: 1080,
        height: 1080,
        alt: "Nuno's Fitness Centre gym floor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nuno's Fitness Centre | Gym in Douglas, Isle of Man",
    description:
      "One of the Isle of Man's most welcoming and affordable fitness centres. No contracts, no joining fees. Personal training from £20.",
    images: ["/Gallery/Untitled-27.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: "Nuno's Fitness Centre",
  url: "https://nunosfitness.im",
  telephone: "01624 614176",
  email: "info@nunosfitness.im",
  description:
    "One of the Isle of Man's most welcoming and affordable fitness centres in Douglas. Cardio room, free weights, strength training, personal training and Luxura X7 sunbed. No contracts, no joining fees.",
  priceRange: "££",
  image: "https://nunosfitness.im/Gallery/Untitled-27.jpg",
  logo: "https://nunosfitness.im/nf-logo.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kingswood Grove",
    addressLocality: "Douglas",
    postalCode: "IM1 3LY",
    addressRegion: "Isle of Man",
    addressCountry: "IM",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 54.1536,
    longitude: -4.4816,
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "05:30", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "05:30", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "16:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "09:00", closes: "16:00" },
  ],
  sameAs: ["https://www.facebook.com/nunosfitnesscentre"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Gym Memberships",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Standard Membership" },
        price: "33.99",
        priceCurrency: "GBP",
        priceSpecification: { "@type": "UnitPriceSpecification", unitCode: "MON" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Off-Peak Membership" },
        price: "28.50",
        priceCurrency: "GBP",
        priceSpecification: { "@type": "UnitPriceSpecification", unitCode: "MON" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Personal Training Session" },
        price: "20.00",
        priceCurrency: "GBP",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.variable} antialiased bg-zinc-950 text-white`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
