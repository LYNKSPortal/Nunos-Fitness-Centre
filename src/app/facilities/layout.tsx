import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Explore Nuno's Fitness Centre facilities across 3 floors — cardio room, free weights, strength training, personal training zone and Luxura X7 sunbed.",
  keywords: [
    "gym facilities Isle of Man",
    "cardio room Douglas",
    "free weights Isle of Man",
    "gym for everyone Isle of Man",
    "sunbed Isle of Man",
  ],
};

export default function FacilitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
