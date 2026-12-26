import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type HeroProps = {
  children: ReactNode;
  /** Softer gradient for inner page headers. */
  soft?: boolean;
  className?: string;
};

export function Hero({ children, soft = false, className }: HeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden", className)}>
      <div
        aria-hidden="true"
        className={cn("absolute inset-0 -z-10 h-full w-full", soft ? "bg-hero-soft" : "bg-hero")}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-b from-transparent to-background"
      />
      {children}
    </section>
  );
}
