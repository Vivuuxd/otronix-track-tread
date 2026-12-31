import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Otronix home"
      className={cn(
        "inline-flex rounded-sm text-xl font-extrabold tracking-[0.25em] text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      OTRONIX
    </Link>
  );
}
