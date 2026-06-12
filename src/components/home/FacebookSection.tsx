"use client";

import { motion } from "framer-motion";
import { ThumbsUp, MessageCircle, Share2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

const posts = [
  {
    date: "2 days ago",
    content:
      "💪 Huge shoutout to all our members who've been smashing their goals this week! The energy in the gym has been absolutely electric. Keep pushing — you're all incredible! 🏆 #NunosFitness #IsleOfMan",
    likes: 84,
    comments: 12,
  },
  {
    date: "1 week ago",
    content:
      "🎉 We're delighted to announce that Nuno's Fitness Centre is now 5 years old! Five incredible years of helping the Isle of Man community reach their fitness goals. Thank you to every single member who has been part of this journey. ❤️",
    likes: 247,
    comments: 56,
  },
  {
    date: "2 weeks ago",
    content:
      "🌟 NEW: Our 4 Week Kick Start Programme is back and better than ever! 10 personal training sessions + goal planning + progress tracking = guaranteed results. Message us to book your spot! 🔥 #PersonalTraining #IM1",
    likes: 132,
    comments: 28,
  },
];

export default function FacebookSection() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <FacebookIcon className="w-3.5 h-3.5" />
            Latest Updates
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Follow Us on{" "}
            <span className="text-blue-400">Facebook</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Stay up to date with news, offers, and inspiration from our community of 1900+ followers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                  <FacebookIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Nuno&apos;s Fitness Centre</p>
                  <p className="text-zinc-500 text-xs">{post.date}</p>
                </div>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed mb-4">{post.content}</p>
              <div className="flex items-center gap-4 pt-3 border-t border-zinc-800">
                <span className="flex items-center gap-1.5 text-zinc-500 text-xs hover:text-blue-400 transition-colors cursor-pointer">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {post.likes}
                </span>
                <span className="flex items-center gap-1.5 text-zinc-500 text-xs hover:text-blue-400 transition-colors cursor-pointer">
                  <MessageCircle className="w-3.5 h-3.5" />
                  {post.comments}
                </span>
                <span className="flex items-center gap-1.5 text-zinc-500 text-xs hover:text-blue-400 transition-colors cursor-pointer ml-auto">
                  <Share2 className="w-3.5 h-3.5" />
                  Share
                </span>
              </div>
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
          <Button variant="secondary" size="lg" asChild>
            <a
              href="https://www.facebook.com/nunosfitnesscentre"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <FacebookIcon className="w-5 h-5 text-blue-400" />
              Follow Nuno&apos;s Fitness Centre
              <ExternalLink className="w-4 h-4 opacity-50" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
