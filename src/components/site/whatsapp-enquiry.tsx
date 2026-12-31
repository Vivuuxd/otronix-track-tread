import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappUrl, type WhatsAppEnquiry } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  enquiry: WhatsAppEnquiry;
  label?: string;
  ariaLabel?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
};

/** Opens a WhatsApp chat with the business number and a pre-filled enquiry. */
export function WhatsAppButton({
  enquiry,
  label,
  ariaLabel,
  variant = "outline",
  size = "default",
  className,
}: WhatsAppButtonProps) {
  const { t } = useTranslation();
  const text = label ?? t("common.whatsapp");
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a
        href={whatsappUrl(enquiry)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${ariaLabel ?? text} (${t("common.opensNewTab")})`}
      >
        <MessageCircle aria-hidden="true" /> {text}
      </a>
    </Button>
  );
}

/** Small floating contact button shown on every page, clear of the dock. */
export function WhatsAppFloat({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <a
      href={whatsappUrl({ context: "Sent from the Otronix website." })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t("common.whatsappChat")} (${t("common.opensNewTab")})`}
      className={cn(
        "fixed bottom-24 right-4 z-40 flex size-11 items-center justify-center rounded-full border border-border bg-primary text-primary-foreground shadow-lg outline-hidden transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring sm:right-6",
        className,
      )}
    >
      <MessageCircle aria-hidden="true" className="size-5" />
    </a>
  );
}
