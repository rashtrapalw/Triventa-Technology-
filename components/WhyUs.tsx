"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import BlurText from "@/components/ui/BlurText";
import { whyUs } from "@/lib/data";

export default function WhyUs() {
  return (
    <section id="about" className="bg-background px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>(Why Triventa)</Eyebrow>
          <BlurText
            as="h2"
            text="Why Businesses Choose Us"
            delay={45}
            stepDuration={0.28}
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
          />
          <BlurText
            as="p"
            text="Trusted by businesses across Pune for reliable IT solutions"
            delay={24}
            stepDuration={0.24}
            className="mt-4 text-ink-muted"
          />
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
                <BlurText
                  as="h3"
                  text={w.title}
                  delay={24}
                  stepDuration={0.22}
                  className="mt-5 font-display text-lg font-medium"
                />
                <BlurText
                  as="p"
                  text={w.description}
                  delay={18}
                  stepDuration={0.2}
                  className="mt-2 text-sm text-white/60"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
