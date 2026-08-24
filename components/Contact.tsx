"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import { contactInfo } from "@/lib/data";

const cards = [
  {
    icon: Phone,
    label: "Call Us",
    value: contactInfo.phone,
    note: contactInfo.phoneAvailability,
    href: `tel:${contactInfo.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: contactInfo.email,
    note: contactInfo.emailNote,
    href: `mailto:${contactInfo.email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: contactInfo.location,
    note: contactInfo.locationNote,
    href: undefined,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    note: contactInfo.whatsappNote,
    href: `https://wa.me/${contactInfo.phone.replace(/[^0-9]/g, "")}`,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-background px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>(Get in touch)</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.44, 0, 0.56, 1] as const }}
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
          >
            Let&apos;s Connect
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.44, 0, 0.56, 1] as const }}
            className="mt-4 text-ink-muted"
          >
            Reach out to us for a free consultation today
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => {
            const Icon = c.icon;
            const content = (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.1,
                  ease: [0.44, 0, 0.56, 1] as const,
                }}
                whileHover={{ y: -6 }}
                className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-dark text-white">
                  <Icon size={18} />
                </div>
                <span className="mt-5 text-xs font-medium text-ink-muted">
                  {c.label}
                </span>
                <p className="mt-1 font-display text-lg font-medium break-words text-ink">
                  {c.value}
                </p>
                <p className="mt-2 text-sm text-accent">{c.note}</p>
              </motion.div>
            );

            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="block"
              >
                {content}
              </a>
            ) : (
              <div key={c.label}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
