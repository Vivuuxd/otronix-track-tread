import { Link, useLocation } from "@tanstack/react-router";
import { Factory, Home, Info, Mail, Package } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/dock";
import { cn } from "@/lib/utils";

const items = [
  { title: "Home", to: "/", icon: Home },
  { title: "About Us", to: "/about", icon: Info },
  { title: "Products", to: "/products", icon: Package },
  { title: "Industries", to: "/", hash: "industries", icon: Factory },
  { title: "Contact", to: "/contact", icon: Mail },
] as const;

export function SiteDock() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [focused, setFocused] = useState<string | null>(null);
  const [tapped, setTapped] = useState<string | null>(null);
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (tapTimer.current) clearTimeout(tapTimer.current);
    },
    [],
  );

  const showOnTap = (title: string) => {
    if (tapTimer.current) clearTimeout(tapTimer.current);
    setTapped(title);
    tapTimer.current = setTimeout(() => setTapped(null), 1600);
  };

  return (
    <nav
      aria-label="Main"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center"
    >
      <div className="pointer-events-auto">
        <Dock className="items-end border border-border bg-card/60 pb-3 shadow-lg backdrop-blur-xl">
          {items.map((item) => {
            const { title, to, icon: Icon } = item;
            const hash = "hash" in item ? item.hash : undefined;
            const active =
              !hash && (pathname === to || (to !== "/" && pathname.startsWith(`${to}/`)));
            return (
              <Link
                key={title}
                to={to}
                {...(hash ? { hash } : {})}
                activeOptions={{ exact: true, includeHash: true }}
                aria-label={title}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setFocused(title);
                }}
                onBlur={() => setFocused((current) => (current === title ? null : current))}
                onPointerDown={(event) => {
                  if (event.pointerType !== "mouse") showOnTap(title);
                }}
                className="rounded-full outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <DockItem
                  labelVisible={focused === title || tapped === title}
                  className={cn(
                    "aspect-square rounded-full bg-secondary transition-shadow",
                    active && "shadow-glow ring-1 ring-primary/70",
                  )}
                >
                  <DockLabel>{title}</DockLabel>
                  <DockIcon>
                    <Icon aria-hidden="true" className="size-full text-primary" />
                  </DockIcon>
                </DockItem>
              </Link>
            );
          })}
        </Dock>
      </div>
    </nav>
  );
}
