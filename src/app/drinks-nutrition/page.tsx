"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Droplets, Zap, ShoppingBag } from "lucide-react";

const showcaseImages = [
  { src: "/Gallery/Untitled-8.jpg", alt: "Drinks fridge with NOCCO and Lucozade Sport", label: "Chilled Drinks Fridge" },
  { src: "/Gallery/Untitled-9.jpg", alt: "Pre-workout supplements shelf", label: "Pre-Workout Range" },
  { src: "/Gallery/Untitled-11.jpg", alt: "USN and creatine supplements", label: "Protein & Supplements" },
  { src: "/Gallery/Untitled-16.jpg", alt: "Recovery formula bottles", label: "Recovery Formulas" },
];

type Product = {
  flavour: string;
  colour: string;
};

type ProductRange = {
  brand: string;
  category: string;
  tagline: string;
  gradient: string;
  accentColour: string;
  products: Product[];
  icon: React.ComponentType<{ className?: string }>;
};

const ranges: ProductRange[] = [
  {
    brand: "Barebells",
    category: "Protein Bar",
    tagline: "High-protein bars with real chocolate taste",
    gradient: "from-zinc-800 to-zinc-900",
    accentColour: "amber",
    icon: Zap,
    products: [
      { flavour: "Chocolate", colour: "bg-amber-900" },
      { flavour: "Banana", colour: "bg-yellow-700" },
      { flavour: "Strawberry", colour: "bg-rose-700" },
    ],
  },
  {
    brand: "Lucozade Sport",
    category: "Sports Drink",
    tagline: "Fuel your performance during training",
    gradient: "from-orange-900/30 to-zinc-900",
    accentColour: "orange",
    icon: Zap,
    products: [
      { flavour: "Orange", colour: "bg-orange-600" },
      { flavour: "Raspberry", colour: "bg-pink-700" },
    ],
  },
  {
    brand: "USN",
    category: "Protein Shake",
    tagline: "Premium muscle recovery protein shakes",
    gradient: "from-blue-900/20 to-zinc-900",
    accentColour: "blue",
    icon: Zap,
    products: [
      { flavour: "Strawberry", colour: "bg-rose-600" },
      { flavour: "Banana", colour: "bg-yellow-600" },
    ],
  },
  {
    brand: "NOCCO BCAA",
    category: "BCAA Drink",
    tagline: "Branched-chain amino acids for recovery",
    gradient: "from-purple-900/20 to-zinc-900",
    accentColour: "purple",
    icon: Zap,
    products: [
      { flavour: "Red Berries", colour: "bg-red-700" },
      { flavour: "Apple", colour: "bg-green-700" },
      { flavour: "Citrus Elderflower", colour: "bg-lime-700" },
    ],
  },
  {
    brand: "NOCCO Caffeine",
    category: "Energy + BCAA",
    tagline: "BCAA-infused energy drink with caffeine boost",
    gradient: "from-indigo-900/20 to-zinc-900",
    accentColour: "indigo",
    icon: Zap,
    products: [
      { flavour: "Caribbean", colour: "bg-teal-700" },
      { flavour: "Limon Del Sol", colour: "bg-yellow-700" },
      { flavour: "Blood Orange Del Sol", colour: "bg-orange-700" },
    ],
  },
  {
    brand: "Water",
    category: "Hydration",
    tagline: "Stay hydrated before, during, and after your workout",
    gradient: "from-sky-900/20 to-zinc-900",
    accentColour: "sky",
    icon: Droplets,
    products: [
      { flavour: "500ml Bottle", colour: "bg-sky-700" },
      { flavour: "750ml Bottle", colour: "bg-blue-700" },
    ],
  },
];

const accentMap: Record<string, string> = {
  amber: "border-amber-400/40 text-amber-400 bg-amber-400/10",
  orange: "border-orange-400/40 text-orange-400 bg-orange-400/10",
  blue: "border-blue-400/40 text-blue-400 bg-blue-400/10",
  purple: "border-purple-400/40 text-purple-400 bg-purple-400/10",
  indigo: "border-indigo-400/40 text-indigo-400 bg-indigo-400/10",
  sky: "border-sky-400/40 text-sky-400 bg-sky-400/10",
};

export default function DrinksNutritionPage() {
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
              <ShoppingBag className="w-3.5 h-3.5" />
              Drinks & Nutrition
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4">
              Fuel Your{" "}
              <span className="text-gradient-gold">Performance</span>
            </h1>
            <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
              Grab your pre-workout, post-workout protein, or refreshing sports drink
              right here at Nuno&apos;s Fitness Centre.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Real Photo Showcase */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {showcaseImages.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative rounded-2xl overflow-hidden aspect-square border border-zinc-800 group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 right-3 text-white font-bold text-xs">{img.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          {ranges.map((range, rangeIndex) => (
            <motion.div
              key={range.brand}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: rangeIndex * 0.05 }}
            >
              {/* Brand header */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold ${
                    accentMap[range.accentColour]
                  }`}
                >
                  <range.icon className="w-4 h-4" />
                  {range.brand}
                </div>
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wider">
                    {range.category}
                  </p>
                  <p className="text-zinc-300 text-sm">{range.tagline}</p>
                </div>
              </div>

              {/* Product cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {range.products.map((product, pIndex) => (
                  <motion.div
                    key={product.flavour}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: pIndex * 0.07 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className={`relative rounded-2xl border border-zinc-800 bg-gradient-to-b ${range.gradient} p-5 cursor-pointer hover:border-zinc-600 transition-all duration-300 group`}
                  >
                    {/* Colour swatch */}
                    <div
                      className={`w-12 h-12 rounded-xl ${product.colour} mb-3 mx-auto opacity-80 group-hover:opacity-100 transition-opacity`}
                    />
                    <p className="text-white font-semibold text-sm text-center">
                      {product.flavour}
                    </p>
                    <p className="text-zinc-500 text-xs text-center mt-0.5">
                      {range.brand}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Info Banner */}
      <section className="py-16 bg-zinc-900 border-t border-zinc-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <ShoppingBag className="w-10 h-10 text-amber-400 mx-auto mb-4" />
            <h2 className="text-2xl font-extrabold text-white mb-3">
              Available In-Gym
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              All products are available to purchase directly at Nuno&apos;s Fitness
              Centre. Ask a member of staff about current availability and pricing.
              Stock changes regularly, so pop in to see what&apos;s available today!
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
