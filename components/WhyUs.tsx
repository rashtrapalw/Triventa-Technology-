"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import { whyUs } from "@/lib/data";

export default function WhyUs() {
  return (
    <section id="about" className="bg-background px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>(Why Triventa)</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.44, 0, 0.56, 1] as const }}
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
          >
            Why Businesses Choose Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.44, 0, 0.56, 1] as const }}
            className="mt-4 text-ink-muted"
          >
            Trusted by businesses across Pune for reliable IT solutions
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => {
            const Icon = w.icon;
            return (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.44, 0, 0.56, 1] as const,
                }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="rounded-3xl bg-dark p-7 text-white shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <Icon size={20} className="text-accent" />
                </div>
                <h3 className="mt-5 font-display text-lg font-medium">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm text-white/60">{w.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
