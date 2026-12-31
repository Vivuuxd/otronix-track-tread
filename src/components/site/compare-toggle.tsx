import { Check, GitCompareArrows } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { Button, type ButtonProps } from "@/components/ui/button";
import { useCompare } from "@/lib/compare";

type CompareToggleProps = { slug: string; name: string; size?: ButtonProps["size"] };

/** Adds a product to, or removes it from, the comparison (up to three). */
export function CompareToggle({ slug, name, size = "sm" }: CompareToggleProps) {
  const { t } = useTranslation();
  const { slugs, toggle } = useCompare();
  const selected = slugs.includes(slug);
  return (
    <Button
      type="button"
      size={size}
      variant={selected ? "secondary" : "ghost"}
      aria-pressed={selected}
      aria-label={t(selected ? "card.compareRemoveOf" : "card.compareAddOf", { name })}
      onClick={() => {
        if (toggle(slug) === "full") toast.error(t("compare.full"));
      }}
    >
      {selected ? <Check aria-hidden="true" /> : <GitCompareArrows aria-hidden="true" />}
      {t(selected ? "card.compareAdded" : "card.compareAdd")}
    </Button>
  );
}
