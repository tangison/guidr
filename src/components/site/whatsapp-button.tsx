import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function WhatsAppButton({
  message,
  phone,
  label = "Ask on WhatsApp",
  className,
  size = "default",
  variant = "ink",
}: {
  message: string;
  phone?: string;
  label?: string;
  className?: string;
  size?: "default" | "lg" | "sm";
  variant?: "ink" | "outline" | "white";
}) {
  const sizing =
    size === "lg"
      ? "btn-lg"
      : size === "sm"
        ? "btn-sm"
        : "btn-md";
  const styleClass =
    variant === "outline"
      ? "btn-outline"
      : variant === "white"
        ? "btn-white"
        : "btn-ink";
  return (
    <a
      href={waLink(message, phone)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "btn",
        styleClass,
        sizing,
        className
      )}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}
