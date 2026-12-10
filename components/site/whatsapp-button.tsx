import { MessageCircle } from "lucide-react"
import { site } from "@/lib/site"

export function WhatsappButton() {
  return (
    <a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-lg transition-transform hover:scale-105 md:bottom-8 md:right-8 md:size-16"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  )
}
