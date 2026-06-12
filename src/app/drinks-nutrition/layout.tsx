import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Drinks & Nutrition",
  description:
    "Stock up on protein bars, sports drinks, BCAA drinks and more at Nuno's Fitness Centre. Barebells, Lucozade Sport, NOCCO, USN and more available in-gym.",
  keywords: [
    "protein bars Isle of Man",
    "NOCCO Isle of Man",
    "sports drinks gym",
    "nutrition gym Douglas",
  ],
};

export default function DrinksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
