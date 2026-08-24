"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import BlurText from "@/components/ui/BlurText";
import { contactInfo, footerLinks, footerServices } from "@/lib/data";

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
            <BlurText
              as="span"
              text="Triventa."
              animateBy="letters"
              delay={24}
              stepDuration={0.18}
              className="font-display text-xl font-semibold"
            />
            <BlurText
              as="p"
              text="Smart IT & AI Solutions for modern businesses in Pune, Maharashtra."
              delay={20}
              stepDuration={0.2}
              className="mt-4 max-w-xs text-sm text-white/60"
            />
          </div>

          <div>
            <BlurText
              as="h4"
              text="Quick Links"
              delay={20}
              stepDuration={0.18}
              className="text-sm font-semibold text-white/50"
            />
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-accent"
                  >
                    <BlurText
                      as="span"
                      text={link.label}
                      animateBy="letters"
                      delay={16}
                      stepDuration={0.16}
                      className="inline-flex"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <BlurText
              as="h4"
              text="Services"
              delay={20}
              stepDuration={0.18}
              className="text-sm font-semibold text-white/50"
            />
            <ul className="mt-4 space-y-3">
              {footerServices.map((service) => (
                <li key={service}>
                  <BlurText
                    as="span"
                    text={service}
                    delay={16}
                    stepDuration={0.16}
                    className="text-sm text-white/80"
                  />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <BlurText
              as="h4"
              text="Contact"
              delay={20}
              stepDuration={0.18}
              className="text-sm font-semibold text-white/50"
            />
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-accent" />
                <BlurText
                  as="span"
                  text={contactInfo.phone}
                  delay={12}
                  stepDuration={0.16}
                  className="inline-flex"
                />
              </li>
              <li className="flex items-center gap-2 break-all">
                <Mail size={14} className="shrink-0 text-accent" />
                <BlurText
                  as="span"
                  text={contactInfo.email}
                  delay={12}
                  stepDuration={0.16}
                  className="inline-flex"
                />
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-accent" />
                <BlurText
                  as="span"
                  text={contactInfo.location}
                  delay={12}
                  stepDuration={0.16}
                  className="inline-flex"
                />
              </li>
            </ul>
          </div>
        </div>

        <BlurText
          as="div"
          text="© 2026 Triventa Technologies | Made with love in Pune"
          delay={16}
          stepDuration={0.16}
          className="relative mt-12 justify-center border-t border-white/10 pt-6 text-center text-sm text-white/50"
        />
      </motion.div>
    </footer>
  );
}
