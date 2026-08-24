"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: [0.44, 0, 0.56, 1] as const }}
          className="mt-0 flex min-w-[250px] items-center justify-center gap-2 rounded-b-[24px] bg-[#262626] px-6 py-2 text-white shadow-[0_10px_30px_rgba(0,0,0,0.16)]"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-medium">Available for New Projects</span>
        </motion.div>
      </div>

      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6, ease: [0.44, 0, 0.56, 1] as const }}
        className="fixed inset-x-0 top-10 z-40 flex justify-center px-4"
      >
        <div
          className={`grid w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-2 py-2 transition-all duration-500 sm:px-6 ${
            scrolled ? "rounded-full bg-surface/82 shadow-[0_16px_40px_rgba(0,0,0,0.08)] backdrop-blur-md" : ""
          }`}
        >
          <Link
            href="#hero"
            className="justify-self-start font-display text-[2rem] leading-none font-semibold tracking-tight text-accent"
          >
            Triventa<span className="text-accent">.</span>
          </Link>

          <nav className="hidden items-center gap-8 justify-self-center md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden justify-self-end md:block">
            <Link
              href="#contact"
              className="rounded-full bg-[#5b5b5b] px-5 py-2.5 text-sm font-medium text-white shadow-[0_12px_20px_rgba(0,0,0,0.16)] transition-transform hover:scale-[1.03]"
            >
              Contact
            </Link>
          </div>

          <button
            aria-label="Toggle menu"
            className="col-start-3 ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-black/5 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-28 z-40 rounded-3xl bg-surface p-6 shadow-xl md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-ink"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-dark px-5 py-3 text-center text-sm font-medium text-white"
              >
                Contact
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
