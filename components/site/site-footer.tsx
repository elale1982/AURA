import { Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { navItems, site } from "@/lib/site"
import { Logo } from "./logo"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer id="contacto" className="scroll-mt-24">
      <div className="bg-accent text-accent-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center md:px-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-heading text-2xl font-semibold md:text-3xl">Concretá una visita</h2>
            <p className="text-base leading-relaxed">
              Llamanos al{" "}
              {site.phones.map((phone, index) => (
                <span key={phone.href}>
                  <a href={phone.href} className="font-semibold underline-offset-4 hover:underline">
                    {phone.label}
                  </a>
                  {index < site.phones.length - 1 ? " - " : ""}
                </span>
              ))}
            </p>
          </div>
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Contactar por WhatsApp
          </a>
        </div>
      </div>

      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3 md:px-8">
          <div className="flex flex-col gap-4">
            <Logo tone="light" />
            <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/75">
              {site.tagline}. Cuidado profesional y acompañamiento cercano en {site.city}.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-accent">Contacto</h3>
            <ul className="flex flex-col gap-3 text-sm text-primary-foreground/85">
              <li className="flex gap-3">
                <MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {site.address}, {site.city} - {site.country}
                </span>
              </li>
              {site.phones.map((phone) => (
                <li key={phone.href} className="flex gap-3">
                  <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  <a href={phone.href} className="hover:text-accent">
                    (+598) {phone.label}
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="hover:text-accent">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Pie de página" className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-accent">Navegación</h3>
            <ul className="grid grid-cols-2 gap-3 text-sm text-primary-foreground/85">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-primary-foreground/15">
          <p className="mx-auto max-w-7xl px-6 py-6 text-xs text-primary-foreground/60 md:px-8">
            {"© "}
            {year} {site.fullName}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
