"use client";

import { motion } from "framer-motion";
import {
  FileX,
  BadgeDollarSign,
  Heart,
  UserCheck,
  Bike,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: FileX,
    title: "No Contracts",
    description:
      "Train on your terms. Month-to-month memberships with no long-term commitment required.",
  },
  {
    icon: BadgeDollarSign,
    title: "No Joining Fees",
    description:
      "Start training immediately without any hidden fees or upfront joining costs.",
  },
  {
    icon: Heart,
    title: "Friendly Community",
    description:
      "A welcoming, supportive gym community that helps you stay motivated and enjoy every session.",
  },
  {
    icon: UserCheck,
    title: "Personal Training",
    description:
      "Expert one-to-one coaching tailored to your goals, fitness level, and schedule.",
  },
  {
    icon: Bike,
    title: "Dedicated Cardio Room",
    description:
      "A fully equipped cardio space with treadmills, bikes, rowers, and more.",
  },
  {
    icon: Sparkles,
    title: "Welcoming to Everyone",
    description:
      "A friendly, non-intimidating environment where everyone feels at home — regardless of experience level.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
            Why Nuno&apos;s
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Everything You Need To{" "}
            <span className="text-gradient-gold">Succeed</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            We&apos;ve built a gym that removes every barrier between you and
            your best self.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative p-6 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-amber-400/40 hover:bg-zinc-900/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-400/5"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-4 group-hover:bg-amber-400/20 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button variant="gold" size="lg" asChild>
            <Link href="/memberships">View Memberships</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
