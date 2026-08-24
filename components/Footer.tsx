"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { footerServices, footerLinks, contactInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="px-4 pb-6 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.44, 0, 0.56, 1] as const }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-dark px-6 py-14 text-white sm:px-12 sm:py-16"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />

        <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <span className="font-display text-xl font-semibold">
              Triventa<span className="text-accent">.</span>
            </span>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Smart IT &amp; AI Solutions for modern businesses in Pune,
              Maharashtra.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white/50">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/80 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white/50">Services</h4>
            <ul className="mt-4 space-y-3">
              {footerServices.map((s) => (
                <li key={s} className="text-sm text-white/80">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white/50">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-accent" />
                {contactInfo.phone}
              </li>
              <li className="flex items-center gap-2 break-all">
                <Mail size={14} className="shrink-0 text-accent" />
                {contactInfo.email}
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-accent" />
                {contactInfo.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="relative mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/50">
          © 2026 Triventa Technologies | Made with ❤ in Pune
        </div>
      </motion.div>
    </footer>
  );
}
