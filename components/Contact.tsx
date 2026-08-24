"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import BlurText from "@/components/ui/BlurText";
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
          <BlurText
            as="h2"
            text="Let's Connect"
            delay={45}
            stepDuration={0.28}
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
          />
          <BlurText
            as="p"
            text="Reach out to us for a free consultation today"
            delay={24}
            stepDuration={0.24}
            className="mt-4 text-ink-muted"
          />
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
                <BlurText
                  as="span"
                  text={c.label}
                  delay={16}
                  stepDuration={0.18}
                  className="mt-5 text-xs font-medium text-ink-muted"
                />
                <BlurText
                  as="p"
                  text={c.value}
                  delay={18}
                  stepDuration={0.2}
                  className="mt-1 font-display text-lg font-medium break-words text-ink"
                />
                <BlurText
                  as="p"
                  text={c.note}
                  delay={16}
                  stepDuration={0.18}
                  className="mt-2 text-sm text-accent"
                />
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
