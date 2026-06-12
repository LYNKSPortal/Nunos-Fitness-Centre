import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Nuno's Fitness Centre in Douglas, Isle of Man. Call 01624 614176, email info@nunosfitness.im or visit us at Kingswood Grove, Douglas IM1 3LY.",
  keywords: [
    "contact Nuno's Fitness Centre",
    "gym Douglas Isle of Man phone",
    "gym Douglas address",
    "book gym tour Isle of Man",
  ],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
