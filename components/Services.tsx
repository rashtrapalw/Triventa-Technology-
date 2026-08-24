"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import BlurText from "@/components/ui/BlurText";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="bg-surface px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>(What we do)</Eyebrow>
          <BlurText
            as="h2"
            text="Our Services"
            delay={45}
            stepDuration={0.28}
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
          />
          <BlurText
            as="p"
            text="Everything your business needs to thrive in the digital era"
            delay={24}
            stepDuration={0.24}
            className="mt-4 text-ink-muted"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: (i % 3) * 0.1,
                  ease: [0.44, 0, 0.56, 1] as const,
                }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col rounded-3xl border border-black/5 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dark text-white transition-colors duration-300 group-hover:bg-accent">
                  <Icon size={22} />
                </div>
                <BlurText
                  as="h3"
                  text={s.title}
                  delay={24}
                  stepDuration={0.22}
                  className="mt-5 font-display text-xl font-medium text-ink"
                />
                <BlurText
                  as="p"
                  text={s.description}
                  delay={18}
                  stepDuration={0.2}
                  className="mt-3 text-sm leading-relaxed text-ink-muted"
                />
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.features.map((f) => (
                    <BlurText
                      key={f}
                      as="span"
                      text={f}
                      animateBy="letters"
                      delay={12}
                      stepDuration={0.16}
                      className="rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-ink-muted"
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
