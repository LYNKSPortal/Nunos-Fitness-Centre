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
    "Kingswood Grove Douglas gym",
    "gym opening hours Isle of Man",
  ],
  alternates: {
    canonical: "https://nunosfitness.im/contact",
  },
  openGraph: {
    title: "Contact Us | Nuno's Fitness Centre",
    description: "Get in touch with Nuno's Fitness Centre. Call 01624 614176 or visit Kingswood Grove, Douglas IM1 3LY.",
    url: "https://nunosfitness.im/contact",
    images: [{ url: "/Gallery/Untitled-40.jpg", width: 1080, height: 720, alt: "Nuno's Fitness Centre reception" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Nuno's Fitness Centre",
    description: "Get in touch with Nuno's Fitness Centre. Call 01624 614176 or visit Kingswood Grove, Douglas IM1 3LY.",
    images: ["/Gallery/Untitled-40.jpg"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
