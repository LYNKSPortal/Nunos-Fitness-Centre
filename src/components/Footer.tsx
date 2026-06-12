import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

const quickLinks = [
  { href: "/memberships", label: "Memberships" },
  { href: "/personal-training", label: "Personal Training" },
  { href: "/facilities", label: "Facilities" },
  { href: "/drinks-nutrition", label: "Drinks & Nutrition" },
  { href: "/contact", label: "Contact" },
];

const openingHours = [
  { day: "Monday – Thursday", hours: "05:30 – 21:00" },
  { day: "Friday", hours: "05:30 – 20:00" },
  { day: "Saturday", hours: "08:00 – 16:00" },
  { day: "Sunday", hours: "09:00 – 16:00" },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex mb-4">
              <Image
                src="/nf-logo.png"
                alt="Nuno's Fitness Centre"
                width={160}
                height={64}
                className="h-12 w-auto brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Take Your Fitness To The Next Level. One of the Isle of Man&apos;s
              most welcoming and affordable fitness centres.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/nunosfitnesscentre"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-blue-600 hover:text-white transition-all duration-200"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a
                href="tel:01624614176"
                className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-amber-400 hover:text-zinc-950 transition-all duration-200"
                aria-label="Phone"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="mailto:info@nunosfitness.im"
                className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-amber-400 hover:text-zinc-950 transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Opening Hours
            </h3>
            <ul className="space-y-3">
              {openingHours.map((item) => (
                <li key={item.day} className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-zinc-300 text-sm font-medium">{item.day}</p>
                    <p className="text-zinc-500 text-xs">{item.hours}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Kingswood Grove<br />
                  Douglas, IM1 3LY<br />
                  Isle of Man
                </p>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a
                  href="tel:01624614176"
                  className="text-zinc-400 hover:text-amber-400 transition-colors text-sm"
                >
                  01624 614176
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a
                  href="mailto:info@nunosfitness.im"
                  className="text-zinc-400 hover:text-amber-400 transition-colors text-sm"
                >
                  info@nunosfitness.im
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Nuno&apos;s Fitness Centre. All rights reserved.
          </p>
          <p className="text-zinc-600 text-xs">
            Kingswood Grove, Douglas, Isle of Man IM1 3LY
          </p>
        </div>
      </div>
    </footer>
  );
}
