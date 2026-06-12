"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Check, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Standard Membership",
    price: "£33.99",
    period: "per month",
    badge: null,
    description: "Full access with no contract — perfect for consistent trainers.",
    features: [
      "Full gym access 7 days a week",
      "All 3 floors & 5 training areas",
      "Cardio room included",
      "Full access to all training areas",
      "Free weights area",
      "No joining fee",
      "No contract",
      "Cancel anytime",
    ],
  },
  {
    name: "Off-Peak Membership",
    price: "£28.50",
    period: "per month",
    badge: "Best Value",
    featured: true,
    description: "Great savings for those who prefer daytime training.",
    features: [
      "Access until 4:30pm daily",
      "All 3 floors & 5 training areas",
      "Cardio room included",
      "Full access to all training areas",
      "Free weights area",
      "No joining fee",
      "No contract",
      "Cancel anytime",
    ],
  },
  {
    name: "Pay-As-You-Go",
    price: "£38.99",
    period: "per month",
    badge: null,
    description: "Ultimate flexibility — no commitment, full access.",
    features: [
      "Full gym access 7 days a week",
      "All 3 floors & 5 training areas",
      "Cardio room included",
      "Full access to all training areas",
      "Free weights area",
      "No joining fee",
      "No contract",
      "Maximum flexibility",
    ],
  },
];

const annualPlans = [
  {
    name: "12 Month Membership",
    price: "£299",
    period: "per year",
    saving: "Save £120",
    badge: "Best Annual Rate",
    description: "Commit to a year and save big — over £100 vs monthly.",
    features: [
      "Full gym access all year",
      "All 3 floors & 5 training areas",
      "Cardio room included",
      "Full access to all training areas",
      "Free weights area",
      "No joining fee",
      "Best price per month",
    ],
  },
  {
    name: "4 Month Membership",
    price: "£120",
    period: "4 months",
    saving: null,
    badge: null,
    description: "A short-term commitment for seasonal goals.",
    features: [
      "Full gym access for 4 months",
      "All 3 floors & 5 training areas",
      "Cardio room included",
      "Full access to all training areas",
      "Free weights area",
      "No joining fee",
    ],
  },
];

export default function MembershipsPage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/Gallery/Untitled-24.jpg"
            alt="Nuno's Fitness Centre"
            fill
            className="object-cover opacity-10"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/80 to-zinc-950 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
              Memberships
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4">
              Find Your Perfect{" "}
              <span className="text-gradient-gold">Plan</span>
            </h1>
            <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
              No hidden fees. No joining costs. Just straightforward, affordable
              memberships designed around you.
            </p>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-6 mt-8"
          >
            {["No Joining Fees", "No Contracts", "Cancel Anytime", "Easy Parking"].map(
              (badge) => (
                <div key={badge} className="flex items-center gap-2 text-sm text-zinc-400">
                  <Check className="w-4 h-4 text-amber-400" />
                  {badge}
                </div>
              )
            )}
          </motion.div>
        </div>
      </section>

      {/* Monthly Plans */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-zinc-300 mb-8 text-center uppercase tracking-widest"
          >
            Monthly Memberships
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  (plan as { featured?: boolean }).featured
                    ? "border-amber-400 bg-gradient-to-b from-amber-400/10 to-zinc-900 shadow-xl shadow-amber-400/10"
                    : "border-zinc-800 bg-zinc-900 hover:border-amber-400/40 hover:shadow-amber-400/5"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-zinc-950 shadow-lg shadow-amber-400/30">
                      <Star className="w-3.5 h-3.5 fill-zinc-950" />
                      {plan.badge}
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
                    {plan.name}
                  </p>
                  <div className="flex items-end gap-2 mb-2">
                    <span className="text-5xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-zinc-400 text-sm mb-2">{plan.period}</span>
                  </div>
                  <p className="text-zinc-400 text-sm">{plan.description}</p>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={(plan as { featured?: boolean }).featured ? "gold" : "outline"}
                  size="lg"
                  className="w-full"
                  asChild
                >
                  <Link href="/contact" className="flex items-center justify-center gap-2">
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Plans */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-zinc-300 mb-8 text-center uppercase tracking-widest"
          >
            Fixed Term Memberships
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {annualPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col rounded-3xl border border-zinc-800 bg-zinc-950 p-8 hover:border-amber-400/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-400/5"
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-zinc-950 shadow-lg shadow-amber-400/30">
                      {plan.badge}
                    </span>
                  </div>
                )}
                {plan.saving && (
                  <div className="absolute top-6 right-6 px-2.5 py-1 rounded-full text-xs font-bold border border-green-500/30 bg-green-500/10 text-green-400">
                    {plan.saving}
                  </div>
                )}
                <div className="mb-6">
                  <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
                    {plan.name}
                  </p>
                  <div className="flex items-end gap-2 mb-2">
                    <span className="text-5xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-zinc-400 text-sm mb-2">{plan.period}</span>
                  </div>
                  <p className="text-zinc-400 text-sm">{plan.description}</p>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="lg" className="w-full" asChild>
                  <Link href="/contact" className="flex items-center justify-center gap-2">
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ / CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-extrabold text-white mb-4">
              Not Sure Which Plan?
            </h2>
            <p className="text-zinc-400 text-lg mb-8">
              Come in for a free tour and chat with our team — we&apos;ll help
              you find the right membership for your goals and schedule.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link href="/contact" className="flex items-center gap-2">
                Book A Free Tour
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
