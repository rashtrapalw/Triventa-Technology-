"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.44, 0, 0.56, 1] as const }}
      className="text-sm font-medium text-ink-muted"
    >
      {children}
    </motion.p>
  );
}
