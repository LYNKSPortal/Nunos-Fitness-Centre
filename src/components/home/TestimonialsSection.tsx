"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    since: "Member since 2022",
    rating: 5,
    text: "Nuno's is genuinely the friendliest gym I've ever been to. No judging, just great equipment and brilliant staff. The ladies area makes me feel so comfortable. Wouldn't go anywhere else!",
  },
  {
    name: "James T.",
    since: "Member since 2021",
    rating: 5,
    text: "The personal training here is exceptional. My trainer helped me go from complete beginner to hitting real milestones I never thought possible. The 4 Week Kick Start was the best investment I've made.",
  },
  {
    name: "Claire R.",
    since: "Member since 2023",
    rating: 5,
    text: "Love that there are no contracts and no joining fees — it just removes all the stress. The gym is clean, well-equipped and always welcoming. The community feel is something special.",
  },
  {
    name: "Mark D.",
    since: "Member since 2020",
    rating: 5,
    text: "Been here since almost the beginning and watched this gym grow into something amazing. Three floors of top equipment, dedicated training areas — it punches way above its weight for the price.",
  },
  {
    name: "Emma L.",
    since: "Member since 2023",
    rating: 5,
    text: "I was nervous about joining a gym but everyone made me feel so at ease from day one. The off-peak membership is incredible value and the cardio room is always well-maintained.",
  },
  {
    name: "Ryan B.",
    since: "Member since 2022",
    rating: 5,
    text: "The free weights area is brilliant. Plenty of space, great equipment and the atmosphere is focused without being intimidating. Best gym on the Isle of Man, no question.",
  },
];

export default function TestimonialsSection() {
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
            Member Reviews
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            What Our Members{" "}
            <span className="text-gradient-gold">Say</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-zinc-400 text-lg">
            Rated 5 stars by our growing community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative p-6 rounded-2xl border border-zinc-800 bg-zinc-950 hover:border-zinc-700 transition-all duration-300 flex flex-col"
            >
              <Quote className="w-8 h-8 text-amber-400/30 mb-3" />
              <p className="text-zinc-300 text-sm leading-relaxed flex-1 mb-5">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-zinc-500 text-xs">{t.since}</p>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
