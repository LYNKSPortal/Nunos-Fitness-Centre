"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const openingHours = [
  { day: "Monday – Thursday", hours: "05:30 – 21:00" },
  { day: "Friday", hours: "05:30 – 20:00" },
  { day: "Saturday", hours: "08:00 – 16:00" },
  { day: "Sunday", hours: "09:00 – 16:00" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-400/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
              Contact Us
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4">
              We&apos;d Love To{" "}
              <span className="text-gradient-gold">Hear From You</span>
            </h1>
            <p className="text-zinc-400 text-xl max-w-xl mx-auto">
              Whether you&apos;re ready to join, have a question, or just want to pop in
              for a free tour — we&apos;re here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">
              <h2 className="text-2xl font-extrabold text-white mb-6">Send Us A Message</h2>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-zinc-400">
                    Thanks for getting in touch. We&apos;ll get back to you as soon as
                    possible.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-400 text-sm font-medium mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 text-sm font-medium mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-sm font-medium mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="01624 xxxxxx"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-sm font-medium mb-1.5">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors text-sm"
                    >
                      <option value="" disabled>Select a subject...</option>
                      <option value="membership">Membership Enquiry</option>
                      <option value="pt">Personal Training</option>
                      <option value="tour">Book A Tour</option>
                      <option value="facilities">Facilities Question</option>
                      <option value="sunbed">Sunbed Booking</option>
                      <option value="other">General Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-sm font-medium mb-1.5">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors text-sm resize-none"
                    />
                  </div>
                  <Button variant="gold" size="lg" className="w-full" type="submit">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* Contact Details */}
            <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">
              <h2 className="text-xl font-extrabold text-white mb-6">
                Contact Details
              </h2>
              <div className="space-y-4">
                <a
                  href="tel:01624614176"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-400/20 transition-colors">
                    <Phone className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-wider">Phone</p>
                    <p className="text-white font-bold group-hover:text-amber-400 transition-colors">
                      01624 614176
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:info@nunosfitness.im"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-400/20 transition-colors">
                    <Mail className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-wider">Email</p>
                    <p className="text-white font-bold group-hover:text-amber-400 transition-colors">
                      info@nunosfitness.im
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-wider">Address</p>
                    <p className="text-white font-bold">Kingswood Grove</p>
                    <p className="text-zinc-400 text-sm">Douglas, IM1 3LY</p>
                    <p className="text-zinc-400 text-sm">Isle of Man</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-5 h-5 text-amber-400" />
                <h2 className="text-xl font-extrabold text-white">Opening Hours</h2>
              </div>
              <div className="space-y-3">
                {openingHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between py-2 border-b border-zinc-800 last:border-0"
                  >
                    <span className="text-zinc-300 text-sm font-medium">{item.day}</span>
                    <span className="text-amber-400 font-bold text-sm">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Easy Parking */}
            <div className="bg-gradient-to-r from-amber-400/10 to-orange-500/5 rounded-3xl border border-amber-400/20 p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-white font-bold mb-1">Easy Parking Nearby</p>
                <p className="text-zinc-400 text-sm">
                  Convenient parking is available close to the gym, making every visit
                  as stress-free as possible.
                </p>
              </div>
            </div>

            {/* Gym photo */}
            <div className="relative rounded-3xl overflow-hidden aspect-video border border-zinc-800">
              <Image
                src="/Gallery/Untitled-40.jpg"
                alt="Nuno's Fitness Centre reception and lounge area"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
              <p className="absolute bottom-3 left-4 text-white font-bold text-sm">Reception &amp; Lounge</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden border border-zinc-800 h-96"
          >
            <iframe
              title="Nuno's Fitness Centre Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2377.4780000000003!2d-4.4760!3d54.1520!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x485e81ef87c69a5d%3A0x3e7d9e8a7ddd7fdf!2sKingswood+Grove%2C+Douglas%2C+Isle+of+Man!5e0!3m2!1sen!2suk!4v1680000000000!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
