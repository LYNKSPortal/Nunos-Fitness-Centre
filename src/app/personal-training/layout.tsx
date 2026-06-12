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
  ],
};

export default function PTLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
