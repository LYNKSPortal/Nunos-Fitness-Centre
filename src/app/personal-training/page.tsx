"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Target,
  Salad,
  Sparkles,
  TrendingUp,
  Check,
  ArrowRight,
  Clock,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: Target,
    title: "Goal-Based Training",
    description:
      "Every programme is designed around your specific goals — whether that's weight loss, muscle building, improved fitness, or anything in between.",
  },
  {
    icon: Salad,
    title: "Nutrition Guidance",
    description:
      "Complement your training with expert nutrition advice tailored to your body and targets. Fuel right, train right, see results.",
  },
  {
    icon: Sparkles,
    title: "All Levels Welcome",
    description:
      "Whether you're a complete beginner or a seasoned trainer, sessions are adapted to your level in a comfortable, supportive environment.",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description:
      "Regular assessments and progress check-ins to keep you on track, motivated, and celebrating every milestone.",
  },
];

const sessions = [
  {
    name: "30 Minute Session",
    price: "£20",
    icon: Clock,
    description: "A focused half-hour session — ideal for targeted work.",
    features: ["One-to-one coaching", "Personalised programme", "Goal tracking"],
    popular: false,
  },
  {
    name: "1 Hour Session",
    price: "£30",
    icon: Zap,
    description: "The most popular format — full workout with warm-up and cool-down.",
    features: [
      "One-to-one coaching",
      "Full programme session",
      "Nutrition tips",
      "Progress review",
    ],
    popular: true,
  },
  {
    name: "10 Sessions",
    price: "£250",
    icon: Target,
    description: "Commit to 10 sessions and save — includes 1 month gym membership.",
    features: [
      "10 × PT sessions",
      "1 month gym membership included",
      "Full programme design",
      "Nutrition guidance",
      "Progress tracking",
    ],
    popular: false,
    badge: "Includes Gym Membership",
  },
  {
    name: "Joint PT Session",
    price: "£40",
    icon: Users,
    description: "Train with a friend or partner in one shared session.",
    features: [
      "Two people training together",
      "Shared programme",
      "One-to-one attention split",
      "Great motivation boost",
    ],
    popular: false,
  },
  {
    name: "Joint 10 Sessions",
    price: "£350",
    icon: Users,
    description: "10 buddy sessions with 1 month gym membership included.",
    features: [
      "10 × joint PT sessions",
      "1 month gym membership included",
      "Shared programme design",
      "Nutrition guidance",
      "Progress tracking",
    ],
    popular: false,
    badge: "Includes Gym Membership",
  },
];

export default function PersonalTrainingPage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: "url('/Gallery/Untitled-1.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 to-zinc-950" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
                Personal Training
              </div>
              <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4 leading-tight">
                Train Smarter,{" "}
                <span className="text-gradient-gold">Achieve More</span>
              </h1>
              <p className="text-zinc-400 text-xl leading-relaxed mb-8">
                Our experienced personal trainers work with you one-to-one to build
                a programme around your goals, lifestyle, and fitness level — then
                push you to reach them.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="gold" size="lg" asChild>
                  <Link href="/contact" className="flex items-center gap-2">
                    Book A Session
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="#pricing">View Pricing</a>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden aspect-[3/4] border border-zinc-800 relative">
                <Image
                  src="/Nuno-perosnal-trainer.png"
                  alt="Nuno — Personal Trainer at Nuno's Fitness Centre"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-zinc-900 border border-zinc-700 rounded-2xl p-4 shadow-xl">
                <p className="text-amber-400 font-bold text-xs uppercase tracking-wide mb-1">Sessions from</p>
                <p className="text-white font-extrabold text-3xl">£20</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-extrabold text-white mb-3">
              Why Choose <span className="text-gradient-gold">Personal Training?</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              Take the guesswork out of training and get expert support every step of the way.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-zinc-800 bg-zinc-950 hover:border-amber-400/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-4">
                  <b.icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-white font-bold mb-2">{b.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{b.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Week Kick Start */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-400/10 via-zinc-900 to-orange-500/5 p-10 text-center"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
                ⭐ Most Popular Programme
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-2">
                4 Week Kick Start Programme
              </h2>
              <p className="text-6xl font-extrabold text-gradient-gold mb-4">£250</p>
              <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-8">
                The ultimate way to start your fitness journey — everything you need in
                one complete, results-guaranteed package.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-lg mx-auto mb-8">
                {[
                  "10 × Personal Training Sessions",
                  "Personalised goal planning session",
                  "Weekly progress tracking & reviews",
                  "Nutrition guidance included",
                  "Full programme design",
                  "Guaranteed results messaging",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-zinc-300">
                    <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Button variant="gold" size="xl" asChild>
                <Link href="/contact" className="flex items-center gap-2">
                  Start Your Kick Start
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-zinc-900 border-t border-zinc-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-extrabold text-white mb-3">
              Session <span className="text-gradient-gold">Pricing</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Flexible options to suit every schedule and goal.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sessions.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  s.popular
                    ? "border-amber-400 bg-gradient-to-b from-amber-400/10 to-zinc-950 shadow-amber-400/10"
                    : "border-zinc-800 bg-zinc-950 hover:border-amber-400/40"
                }`}
              >
                {s.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-zinc-950">
                      Most Popular
                    </span>
                  </div>
                )}
                {s.badge && (
                  <div className="mb-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold border border-green-500/30 bg-green-500/10 text-green-400">
                      {s.badge}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
                    <s.icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <h3 className="text-white font-bold">{s.name}</h3>
                </div>
                <p className="text-4xl font-extrabold text-white mb-1">{s.price}</p>
                <p className="text-zinc-500 text-sm mb-4">{s.description}</p>
                <ul className="space-y-2 flex-1 mb-6">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={s.popular ? "gold" : "outline"}
                  className="w-full"
                  asChild
                >
                  <Link href="/contact">Book Now</Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-extrabold text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-zinc-400 text-lg mb-8">
              Get in touch today and we&apos;ll match you with the right trainer and programme for your goals.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link href="/contact" className="flex items-center gap-2">
                Contact Us Today
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
