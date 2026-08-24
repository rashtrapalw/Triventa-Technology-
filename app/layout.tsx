import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import SplashCursor from "@/components/SplashCursor";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Triventa Technologies | IT & Digital Solutions in Pune",
  description:
    "Triventa Technologies helps businesses launch professional websites, streamline operations with AppSheet and AI automation, and stay supported with dependable IT services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="relative antialiased">
        <SplashCursor COLOR="#ff4d00" RAINBOW_MODE={false} />
        <div className="relative z-0">{children}</div>
      </body>
    </html>
  );
}
