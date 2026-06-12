import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Training",
  description:
    "One-to-one personal training at Nuno's Fitness Centre, Douglas, Isle of Man. Goal-based coaching, nutrition guidance and progress tracking. Sessions from £20.",
  keywords: [
    "personal trainer Isle of Man",
    "personal training Douglas",
    "PT Isle of Man",
    "one to one coaching Isle of Man",
    "personal training all levels Isle of Man",
    "4 week kick start programme Isle of Man",
    "weight loss personal trainer Isle of Man",
  ],
  alternates: {
    canonical: "https://nunosfitness.im/personal-training",
  },
  openGraph: {
    title: "Personal Training | Nuno's Fitness Centre",
    description: "One-to-one personal training in Douglas, Isle of Man. Goal-based coaching and nutrition guidance. Sessions from £20.",
    url: "https://nunosfitness.im/personal-training",
    images: [{ url: "/Nuno-perosnal-trainer.png", width: 1080, height: 1350, alt: "Nuno — Personal Trainer at Nuno's Fitness Centre" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Training | Nuno's Fitness Centre",
    description: "One-to-one personal training in Douglas, Isle of Man. Sessions from £20.",
    images: ["/Nuno-perosnal-trainer.png"],
  },
};

export default function PTLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
