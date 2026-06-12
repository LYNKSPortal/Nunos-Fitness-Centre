"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Standard",
    price: "£33.99",
    period: "/month",
    badge: null,
    features: ["Full gym access", "All hours", "No contract", "No joining fee"],
  },
  {
    name: "Off-Peak",
    price: "£28.50",
    period: "/month",
    badge: "Best Value",
    features: [
      "Access until 4:30pm",
      "No contract",
      "No joining fee",
      "Great savings",
    ],
  },
  {
    name: "12 Month",
    price: "£299",
    period: "/year",
    badge: "Save £120",
    features: [
      "Full gym access",
      "Best annual rate",
      "Save over a year",
      "No joining fee",
    ],
  },
  {
    name: "Pay As You Go",
    price: "£38.99",
    period: "/month",
    badge: null,
    features: [
      "Ultimate flexibility",
      "No commitment",
      "Full gym access",
      "Cancel anytime",
    ],
  },
];

export default function MembershipPreview() {
  return (
    <section className="py-24 bg-zinc-900 border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
            Memberships
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Simple, Transparent{" "}
            <span className="text-gradient-gold">Pricing</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            No hidden fees. No contracts. Choose the membership that works best
            for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group p-6 rounded-2xl border border-zinc-800 bg-zinc-950 hover:border-amber-400/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-400/10 flex flex-col"
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-zinc-950">
                    {plan.badge}
                  </span>
                </div>
              )}
              <div className="mb-4">
                <p className="text-zinc-400 text-sm font-medium uppercase tracking-wider mb-1">
                  {plan.name}
                </p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-white">
                    {plan.price}
                  </span>
                  <span className="text-zinc-500 text-sm mb-1">{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                    <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant="outline"
                className="w-full group-hover:border-amber-400 group-hover:text-amber-400"
                asChild
              >
                <Link href="/memberships">Choose Plan</Link>
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button variant="gold" size="lg" asChild>
            <Link href="/memberships" className="flex items-center gap-2">
              View All Membership Options
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
