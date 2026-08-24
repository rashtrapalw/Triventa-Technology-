"use client";

import { motion } from "framer-motion";

type Props = {
  items: string[];
  speed?: number;
  className?: string;
  dark?: boolean;
};

export default function Marquee({
  items,
  speed = 28,
  className = "",
  dark = false,
}: Props) {
  const loopItems = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden ${
        dark ? "bg-dark" : "bg-accent"
      } ${className}`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <motion.div
        className="flex w-max items-center gap-10 py-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {loopItems.map((item, i) => (
          <div key={i} className="flex items-center gap-10 shrink-0">
            <span
              className={`text-sm font-semibold tracking-wide whitespace-nowrap ${
                dark ? "text-white/80" : "text-white"
              }`}
            >
              {item}
            </span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                dark ? "bg-white/40" : "bg-white/70"
              }`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
