"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Bike, Dumbbell, Weight, UserCheck, Sun, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const facilities = [
  {
    id: "cardio",
    icon: Bike,
    name: "Cardio Room",
    description:
      "A fully equipped, dedicated cardio zone featuring a wide range of machines to elevate your heart rate and improve your endurance.",
    features: [
      "Treadmills",
      "Wattbikes",
      "Concept 2 rowing machines",
      "Cross trainers / ellipticals",
      "Stair climbers",
      "Heart rate monitors",
    ],
    image: "/Gallery/Untitled-13.jpg",
    imageAlt: "Treadmill row in cardio room",
    gallery: [
      { src: "/Gallery/Untitled-35.jpg", alt: "Cross trainers and ellipticals" },
      { src: "/Gallery/Untitled-28.jpg", alt: "Concept 2 rowing machines" },
      { src: "/Gallery/Untitled-25.jpg", alt: "Wattbikes by window" },
      { src: "/Gallery/Untitled-14.jpg", alt: "Concept 2 PM5 performance monitor" },
    ],
  },
  {
    id: "strength",
    icon: Dumbbell,
    name: "Strength Training",
    description:
      "Purpose-built strength training areas with plate-loaded machines, cable systems, and resistance equipment across multiple floors.",
    features: [
      "Cybex plate-loaded machines",
      "Cable & pulley systems",
      "Resistance machines",
      "Squat racks & power cages",
      "Leg press",
      "Chest & shoulder press stations",
    ],
    image: "/Gallery/Untitled-21.jpg",
    imageAlt: "Cybex strength training machines",
    gallery: [
      { src: "/Gallery/Untitled-22.jpg", alt: "Strength machine corridor" },
      { src: "/Gallery/Untitled-34.jpg", alt: "Cable and pulley machine" },
      { src: "/Gallery/Untitled-32.jpg", alt: "Free weights area with motivational posters" },
      { src: "/Gallery/Untitled-26.jpg", alt: "Incline bench and weight machines" },
    ],
  },
  {
    id: "freeweights",
    icon: Weight,
    name: "Free Weights Area",
    description:
      "A dedicated free weights zone with a comprehensive selection of dumbbells, barbells, and benches for all your compound and isolation movements.",
    features: [
      "Full dumbbell rack (up to heavy weights)",
      "Olympic barbells & plates",
      "Adjustable benches",
      "EZ curl bars",
      "Kettlebells",
      "Squat racks & power cages",
    ],
    image: "/Gallery/Untitled-1.jpg",
    imageAlt: "Squat racks and dumbbell rack",
    gallery: [
      { src: "/Gallery/Untitled-33.jpg", alt: "Dumbbell rack with motivational poster" },
      { src: "/Gallery/Untitled-38.jpg", alt: "Preacher curl bench with EZ bar" },
      { src: "/Gallery/Untitled-20.jpg", alt: "Large dumbbell rack" },
      { src: "/Gallery/Untitled-31.jpg", alt: "Leg press machine" },
    ],
  },
  {
    id: "pt",
    icon: UserCheck,
    name: "Personal Training Area",
    description:
      "A designated area for personal training sessions, giving trainers and clients the space and equipment needed for focused, effective one-to-one sessions.",
    features: [
      "Dedicated PT floor space",
      "Kettlebells & functional equipment",
      "Medicine balls",
      "Resistance bands",
      "Cable machines",
      "Expert certified trainers",
    ],
    image: "/Gallery/Untitled-19.jpg",
    imageAlt: "Kettlebell row in training area",
    gallery: [
      { src: "/Gallery/Untitled-17.jpg", alt: "Fitness trophies and medals" },
      { src: "/Gallery/Untitled-23.jpg", alt: "Cable machine attachment" },
      { src: "/Gallery/Untitled-37.jpg", alt: "Primal bench close-up" },
      { src: "/Gallery/Untitled-10.jpg", alt: "Nuno's Fitness merchandise" },
    ],
  },
  {
    id: "sunbed",
    icon: Sun,
    name: "Sunbed Facilities",
    description:
      "Treat yourself to a luxurious tanning session with our premium Luxura X7 sunbed — one of the most advanced tanning systems available.",
    features: [
      "Luxura X7 sunbed",
      "Professional-grade tanning",
      "Clean & private booth",
      "Available to members",
      "Affordable session pricing",
    ],
    image: "/Gallery/Untitled-42.jpg",
    imageAlt: "Luxura X7 sunbed",
    gallery: [
      { src: "/Gallery/Untitled-41.jpg", alt: "Luxura sunbed blue glow" },
    ],
  },
];

export default function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-400/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
              Facilities
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4">
              World-Class{" "}
              <span className="text-gradient-gold">Facilities</span>
            </h1>
            <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
              Three floors, five dedicated training areas, and premium equipment — everything
              you need to reach your goals under one roof.
            </p>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-8 mt-10"
          >
            {[
              { value: "3", label: "Floors" },
              { value: "4", label: "Training Areas" },
              { value: "1", label: "Luxura X7 Sunbed" },
              { value: "100+", label: "Pieces of Equipment" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-extrabold text-amber-400">{s.value}</p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Facilities */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-24">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.id}
              id={facility.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Images */}
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="space-y-3">
                  {/* Primary image */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-zinc-800 group">
                    <Image
                      src={facility.image}
                      alt={facility.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center">
                        <facility.icon className="w-4 h-4 text-zinc-950" />
                      </div>
                      <span className="text-white font-bold text-sm">{facility.name}</span>
                    </div>
                  </div>
                  {/* Gallery thumbnails */}
                  {facility.gallery.length > 0 && (
                    <div className={`grid gap-3 ${facility.gallery.length === 1 ? "grid-cols-1" : facility.gallery.length === 2 ? "grid-cols-2" : facility.gallery.length >= 4 ? "grid-cols-4" : "grid-cols-3"}`}>
                      {facility.gallery.map((g) => (
                        <div key={g.src} className="relative rounded-xl overflow-hidden aspect-square border border-zinc-800 group">
                          <Image
                            src={g.src}
                            alt={g.alt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 1024px) 33vw, 16vw"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
                  <facility.icon className="w-3.5 h-3.5" />
                  {facility.name}
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                  {facility.name}
                </h2>
                <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                  {facility.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {facility.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-zinc-900 border-t border-zinc-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-extrabold text-white mb-4">
              Come and See For Yourself
            </h2>
            <p className="text-zinc-400 text-lg mb-8">
              Book a free tour and see all our facilities in person. Our team will
              walk you through everything and answer all your questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link href="/contact" className="flex items-center gap-2">
                  Book A Free Tour
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/memberships">View Memberships</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
