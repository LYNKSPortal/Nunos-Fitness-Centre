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
    "Luxura X7 sunbed Isle of Man",
    "Concept 2 rowing machine Isle of Man",
    "Wattbike Isle of Man",
    "Cybex gym Isle of Man",
  ],
  alternates: {
    canonical: "https://nunosfitness.im/facilities",
  },
  openGraph: {
    title: "Facilities | Nuno's Fitness Centre",
    description: "3 floors of gym equipment in Douglas, Isle of Man. Cardio, free weights, strength training, PT zone and Luxura X7 sunbed.",
    url: "https://nunosfitness.im/facilities",
    images: [{ url: "/Gallery/Untitled-27.jpg", width: 1080, height: 1080, alt: "Nuno's Fitness Centre gym facilities" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facilities | Nuno's Fitness Centre",
    description: "3 floors of gym equipment in Douglas, Isle of Man. Cardio, free weights, strength training, PT zone and Luxura X7 sunbed.",
    images: ["/Gallery/Untitled-27.jpg"],
  },
};

export default function FacilitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
