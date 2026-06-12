"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Target, Salad, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const ptFeatures = [
  { icon: Target, text: "Goal-based, personalised training plans" },
  { icon: Salad, text: "Nutrition guidance and meal planning support" },
  { icon: Sparkles, text: "Welcoming to all fitness levels" },
  { icon: CheckCircle2, text: "Track your progress with guaranteed results" },
];

export default function PTPreview() {
  return (
    <section className="py-24 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <div
                className="absolute inset-0 bg-cover bg-top"
                style={{
                  backgroundImage: "url('/Nuno-perosnal-trainer.png')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-amber-400 text-zinc-950 rounded-2xl px-5 py-3 shadow-2xl shadow-amber-400/30">
              <p className="text-sm font-extrabold">From</p>
              <p className="text-3xl font-extrabold leading-none">£20</p>
              <p className="text-xs font-semibold opacity-70">per session</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
              Personal Training
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">
              Train Smarter With{" "}
              <span className="text-gradient-gold">Expert Guidance</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Our experienced personal trainers will help you set goals,
              build a programme, and keep you accountable every step of the
              way — no matter your starting point.
            </p>
            <ul className="space-y-4 mb-8">
              {ptFeatures.map((feature) => (
                <li key={feature.text} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <span className="text-zinc-300 text-sm">{feature.text}</span>
                </li>
              ))}
            </ul>

            {/* 4 Week Kickstart */}
            <div className="p-5 rounded-2xl border border-amber-400/20 bg-amber-400/5 mb-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-amber-400 font-bold text-sm uppercase tracking-wide mb-1">
                    4 Week Kick Start Programme
                  </p>
                  <p className="text-white font-extrabold text-2xl">£250</p>
                  <p className="text-zinc-400 text-sm mt-1">
                    10 PT sessions + goal planning + progress tracking
                  </p>
                </div>
                <div className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-400 text-xs font-bold whitespace-nowrap">
                  Best Seller
                </div>
              </div>
            </div>

            <Button variant="gold" size="lg" asChild>
              <Link href="/personal-training" className="flex items-center gap-2">
                Explore Personal Training
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
