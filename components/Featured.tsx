"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import BlurText from "@/components/ui/BlurText";
import { featured } from "@/lib/data";

export default function Featured() {
  return (
    <section id="portfolio" className="bg-surface px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>(Selected work)</Eyebrow>
          <BlurText
            as="h2"
            text="Featured Solutions"
            delay={45}
            stepDuration={0.28}
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
          />
          <BlurText
            as="p"
            text="A glimpse of what we've built for businesses like yours"
            delay={24}
            stepDuration={0.24}
            className="mt-4 text-ink-muted"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.44, 0, 0.56, 1] as const,
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl bg-dark p-8 text-white shadow-lg"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
                </div>

                <BlurText
                  as="span"
                  text={f.category}
                  animateBy="letters"
                  delay={12}
                  stepDuration={0.16}
                  className="text-xs font-semibold tracking-widest text-accent"
                />

                <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Icon size={22} />
                </div>

                <BlurText
                  as="h3"
                  text={f.title}
                  delay={24}
                  stepDuration={0.22}
                  className="mt-6 font-display text-2xl font-medium"
                />
                <BlurText
                  as="p"
                  text={f.description}
                  delay={18}
                  stepDuration={0.2}
                  className="mt-3 text-sm leading-relaxed text-white/60"
                />

                <div className="mt-6 flex flex-wrap gap-2">
                  {f.tags.map((tag) => (
                    <BlurText
                      key={tag}
                      as="span"
                      text={tag}
                      animateBy="letters"
                      delay={12}
                      stepDuration={0.16}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70"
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
