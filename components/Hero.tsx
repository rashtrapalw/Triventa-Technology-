"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlurText from "@/components/ui/BlurText";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.9 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.44, 0, 0.56, 1] as const },
  },
};

const avatars = [
  { label: "A", className: "bg-[linear-gradient(135deg,#171717,#5f5f5f)]" },
  { label: "R", className: "bg-[linear-gradient(135deg,#0f0f0f,#3f3f3f)]" },
  { label: "S", className: "bg-[linear-gradient(135deg,#cfcfcf,#8a8a8a)] text-[#111111]" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-background px-4 pt-36 pb-18 sm:px-8 sm:pt-44 md:pt-48"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.55),transparent_48%)]" />
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 flex flex-col items-center"
        >
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center rounded-full bg-[#262626] px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
          >
            <BlurText
              as="span"
              text="Web & Cloud Solutions"
              animateBy="letters"
              delay={20}
              stepDuration={0.16}
              className="inline-flex"
            />
          </motion.div>

          {/* <motion.div
            variants={item}
            className="mb-10 flex items-center gap-3 text-sm font-medium text-ink-muted"
          >
            <div className="flex -space-x-2">
              {avatars.map((avatar) => (
                <span
                  key={avatar.label}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-background text-xs font-semibold text-white ${avatar.className}`}
                >
                  {avatar.label}
                </span>
              ))}
            </div>
            <span>Trusted by founders.</span>
          </motion.div> */}

          <motion.h1
            variants={item}
            className="max-w-5xl font-display text-[2.85rem] leading-[0.98] font-semibold tracking-[-0.06em] text-ink sm:text-[4.5rem] md:text-[5.6rem] lg:text-[6rem]"
          >
            <BlurText
              as="span"
              text="Turn Daily Operations"
              delay={45}
              stepDuration={0.26}
              className="inline-flex justify-center"
            />
            <br />
            <BlurText
              as="span"
              text="into an"
              delay={45}
              stepDuration={0.26}
              className="inline-flex justify-center text-[rgba(19,19,19,0.58)]"
            />{" "}
            <span className="inline-flex h-[0.92em] w-[0.92em] translate-y-[0.08em] items-center justify-center rounded-full bg-[linear-gradient(145deg,#f05519,#9b2400)] text-[0.34em] font-bold text-white shadow-[0_10px_24px_rgba(240,85,25,0.32)]">
              AI
            </span>{" "}
            <BlurText
              as="span"
              text="Automated"
              delay={45}
              stepDuration={0.26}
              className="inline-flex justify-center text-accent"
            />{" "}
            <span className="inline-flex h-[0.92em] w-[0.92em] translate-y-[0.08em] items-center justify-center rounded-full bg-[linear-gradient(145deg,#252525,#545454)] text-[0.34em] font-bold text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)]">
              WEB
            </span>{" "}
            <BlurText
              as="span"
              text="Growth Engine."
              delay={45}
              stepDuration={0.26}
              className="inline-flex justify-center"
            />
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-8 max-w-2xl text-base leading-7 text-[#8a8a8a] sm:text-lg"
          >
            <BlurText
              as="p"
              text="From custom web applications and no-code business apps to complete office IT support, we build the technology infrastructure your company needs."
              delay={28}
              stepDuration={0.24}
              className="justify-center"
            />
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#3b3b3b] px-6 py-3 text-sm font-medium text-white shadow-[0_18px_30px_rgba(0,0,0,0.18)] transition-transform hover:scale-[1.03]"
            >
              <span>Transform Your Business</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-6 py-3 text-sm font-medium text-ink shadow-[0_12px_24px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-transform hover:scale-[1.03]"
            >
              <span>Talk to an Expert</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>

     
    </section>
  );
}

