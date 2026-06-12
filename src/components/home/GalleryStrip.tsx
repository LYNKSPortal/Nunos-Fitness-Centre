"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const galleryImages = [
  { src: "/Gallery/Untitled-27.jpg", alt: "Gym floor with free weights and Nuno's Fitness branding" },
  { src: "/Gallery/Untitled-33.jpg", alt: "Dumbbell rack with motivational poster" },
  { src: "/Gallery/Untitled-13.jpg", alt: "Cardio treadmill room" },
  { src: "/Gallery/Untitled-21.jpg", alt: "Cybex strength machines" },
  { src: "/Gallery/Untitled-28.jpg", alt: "Concept 2 rowing machines" },
  { src: "/Gallery/Untitled-36.jpg", alt: "Olympic weight plates" },
  { src: "/Gallery/Untitled-42.jpg", alt: "Luxura X7 sunbed" },
  { src: "/Gallery/Untitled-24.jpg", alt: "Nuno's Fitness branding wall" },
  { src: "/Gallery/Untitled-38.jpg", alt: "Preacher curl bench and dumbbell rack" },
  { src: "/Gallery/Untitled-7.jpg", alt: "Wattbikes" },
  { src: "/Gallery/Untitled-8.jpg", alt: "Drinks fridge with NOCCO and sports drinks" },
  { src: "/Gallery/Untitled-17.jpg", alt: "Fitness trophies and medals" },
];

export default function GalleryStrip() {
  return (
    <section className="py-20 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-3">
              Inside The Gym
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              See Our <span className="text-gradient-gold">Facilities</span>
            </h2>
          </div>
          <Link
            href="/facilities"
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
          >
            View All Facilities
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative overflow-hidden rounded-2xl bg-zinc-900 group cursor-pointer aspect-square"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/25 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/facilities"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400"
          >
            View All Facilities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
