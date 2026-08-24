"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  icon?: boolean;
  className?: string;
  onDark?: boolean;
};

export default function Button({
  href,
  children,
  variant = "primary",
  icon = true,
  className = "",
  onDark = false,
}: Props) {
  const isPrimary = variant === "primary";

  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      className={`inline-block rounded-full ${className}`}
    >
      <Link
        href={href}
        className={`relative flex items-center gap-2 overflow-hidden rounded-full px-5 py-3 text-sm font-medium transition-shadow duration-300 ${
          isPrimary
            ? "bg-dark text-white shadow-[0_12px_12px_-6px_rgba(26,26,26,0.12)]"
            : onDark
              ? "border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:border-white/40"
              : "border border-ink/15 bg-white/60 text-ink backdrop-blur-sm hover:border-ink/30"
        }`}
      >
        {isPrimary && (
          <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/10" />
        )}
        <motion.span
          variants={{ rest: { gap: 8 }, hover: { gap: 18 } }}
          className="relative z-10 flex items-center"
          transition={{ duration: 0.3 }}
        >
          <span>{children}</span>
        </motion.span>
        {icon && (
          <motion.span
            variants={{
              rest: { x: 0, opacity: isPrimary ? 1 : 0.6 },
              hover: { x: 2, opacity: 1 },
            }}
            className="relative z-10 flex h-5 w-5 items-center justify-center"
            transition={{ duration: 0.3 }}
          >
            <ArrowRight size={16} />
          </motion.span>
        )}
      </Link>
    </motion.div>
  );
}
