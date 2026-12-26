import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Otronix home"
      className={cn(
        "inline-flex rounded-md text-2xl font-extrabold tracking-tight text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="text-primary">O</span>tronix
    </Link>
  );
}
