import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Nuno's Fitness Centre | Gym in Douglas, Isle of Man",
    template: "%s | Nuno's Fitness Centre",
  },
  description:
    "Join Nuno's Fitness Centre — one of the Isle of Man's most welcoming and affordable fitness centres in Douglas. No contracts, no joining fees. Personal training available.",
  keywords: [
    "Nuno's Fitness Centre",
    "Gym Douglas Isle of Man",
    "Personal Training Isle of Man",
    "Fitness Centre Douglas",
    "Gym Membership Isle of Man",
    "No contract gym Isle of Man",
  ],
  authors: [{ name: "Nuno's Fitness Centre" }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://nunosfitness.im",
    siteName: "Nuno's Fitness Centre",
    title: "Nuno's Fitness Centre | Gym in Douglas, Isle of Man",
    description:
      "Join Nuno's Fitness Centre — one of the Isle of Man's most welcoming and affordable fitness centres. No contracts, no joining fees.",
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: "Nuno's Fitness Centre",
  url: "https://nunosfitness.im",
  telephone: "01624 614176",
  email: "info@nunosfitness.im",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kingswood Grove",
    addressLocality: "Douglas",
    postalCode: "IM1 3LY",
    addressRegion: "Isle of Man",
    addressCountry: "IM",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "05:30", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "05:30", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "16:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "09:00", closes: "16:00" },
  ],
  sameAs: ["https://www.facebook.com/nunosfitnesscentre"],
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
