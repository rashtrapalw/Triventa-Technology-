"use client";

import { ReactNode } from "react";
import BlurText from "@/components/ui/BlurText";

export default function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <BlurText
      as="p"
      text={typeof children === "string" ? children : String(children)}
      delay={45}
      stepDuration={0.28}
      className="text-sm font-medium text-ink-muted"
    />
  );
}
