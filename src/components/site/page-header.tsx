import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Hero } from "@/components/ui/tailwind-css-background-snippet";

type PageHeaderProps = { eyebrow: string; title: string; subtitle: string };

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <Hero soft>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pt-28"
      >
        <Badge variant="secondary">{eyebrow}</Badge>
        <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg font-light text-muted-foreground">{subtitle}</p>
      </motion.div>
    </Hero>
  );
}
