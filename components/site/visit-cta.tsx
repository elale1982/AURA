import { Mail, MessageCircle, Phone } from "lucide-react"
import { site } from "@/lib/site"

export function VisitCta() {
  const links = [
    { label: `Llamar al ${site.phones[0].label}`, href: site.phones[0].href, icon: Phone, external: false },
    { label: "Escribir por WhatsApp", href: site.whatsapp.href, icon: MessageCircle, external: true },
    { label: `Enviar correo a ${site.email}`, href: `mailto:${site.email}`, icon: Mail, external: false },
  ]

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium text-accent-strong">Comuníquese para concretar una visita:</p>
      <ul className="flex gap-3">
        {links.map(({ label, href, icon: Icon, external }) => (
          <li key={href}>
            <a
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              <Icon className="size-4" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
