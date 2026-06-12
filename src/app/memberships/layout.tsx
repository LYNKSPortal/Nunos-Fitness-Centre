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
  ],
};

export default function MembershipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
