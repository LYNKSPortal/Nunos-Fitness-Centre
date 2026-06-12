import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Drinks & Nutrition",
  description:
    "Stock up on protein bars, sports drinks, BCAA drinks and more at Nuno's Fitness Centre. Barebells, Lucozade Sport, NOCCO, USN and more available in-gym.",
  keywords: [
    "protein bars Isle of Man",
    "NOCCO Isle of Man",
    "sports drinks gym Douglas",
    "nutrition gym Douglas",
    "Grenade bars Isle of Man",
    "USN supplements Isle of Man",
    "pre workout Isle of Man",
    "Barebells Isle of Man",
  ],
  alternates: {
    canonical: "https://nunosfitness.im/drinks-nutrition",
  },
  openGraph: {
    title: "Drinks & Nutrition | Nuno's Fitness Centre",
    description: "Protein bars, NOCCO, Barebells, USN and sports drinks available at Nuno's Fitness Centre, Douglas, Isle of Man.",
    url: "https://nunosfitness.im/drinks-nutrition",
    images: [{ url: "/Gallery/Untitled-8.jpg", width: 1080, height: 1080, alt: "Drinks fridge at Nuno's Fitness Centre" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Drinks & Nutrition | Nuno's Fitness Centre",
    description: "Protein bars, NOCCO, Barebells, USN and sports drinks available at Nuno's Fitness Centre, Douglas.",
    images: ["/Gallery/Untitled-8.jpg"],
  },
};

export default function DrinksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
