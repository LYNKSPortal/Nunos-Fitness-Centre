"use client";

import { motion } from "framer-motion";
import { Trophy, Layers, LayoutGrid, Users } from "lucide-react";

const stats = [
  {
    icon: Trophy,
    value: "5 Years",
    label: "Serving The Community",
    description: "Celebrating 5 years of helping members reach their goals",
  },
  {
    icon: Layers,
    value: "3 Floors",
    label: "Of Training Space",
    description: "Dedicated areas spread across three full floors",
  },
  {
    icon: LayoutGrid,
    value: "5 Areas",
    label: "Training Rooms",
    description: "Specialist zones for every type of workout",
  },
  {
    icon: Users,
    value: "1900+",
    label: "Facebook Followers",
    description: "A thriving online and in-gym community",
  },
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-zinc-900 border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-400/20 group-hover:border-amber-400/40 transition-all duration-300">
                <stat.icon className="w-7 h-7 text-amber-400" />
              </div>
              <p className="text-4xl font-extrabold text-white mb-1">{stat.value}</p>
              <p className="text-amber-400 font-semibold text-sm uppercase tracking-wide mb-2">
                {stat.label}
              </p>
              <p className="text-zinc-500 text-sm leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
