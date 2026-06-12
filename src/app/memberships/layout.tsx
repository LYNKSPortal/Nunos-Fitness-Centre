import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Memberships",
  description:
    "Explore Nuno's Fitness Centre membership options. Standard, Off-Peak, Pay-As-You-Go, and annual plans — no contracts, no joining fees. From £28.50/month.",
  keywords: [
    "gym membership Isle of Man",
    "no contract gym Douglas",
    "affordable gym membership",
    "fitness membership Isle of Man",
    "monthly gym membership Douglas",
    "pay as you go gym Isle of Man",
  ],
  alternates: {
    canonical: "https://nunosfitness.im/memberships",
  },
  openGraph: {
    title: "Memberships | Nuno's Fitness Centre",
    description: "No contracts, no joining fees. Gym memberships from £28.50/month in Douglas, Isle of Man.",
    url: "https://nunosfitness.im/memberships",
    images: [{ url: "/Gallery/Untitled-1.jpg", width: 1080, height: 1080, alt: "Nuno's Fitness Centre gym floor" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Memberships | Nuno's Fitness Centre",
    description: "No contracts, no joining fees. Gym memberships from £28.50/month in Douglas, Isle of Man.",
    images: ["/Gallery/Untitled-1.jpg"],
  },
};

export default function MembershipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
