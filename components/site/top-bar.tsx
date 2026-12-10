import { Clock, MapPin, Smartphone } from "lucide-react"
import { site } from "@/lib/site"

export function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 text-sm md:px-8">
        <ul className="flex items-center">
          <li className="flex items-center gap-2 pr-6">
            <MapPin className="size-4 text-accent" aria-hidden="true" />
            <span className="text-primary-foreground/90">
              {site.address}, {site.city}
            </span>
          </li>
          <li className="hidden items-center gap-2 border-l border-primary-foreground/25 px-6 md:flex">
            <Clock className="size-4 text-accent" aria-hidden="true" />
            <span className="text-primary-foreground/90">Atención médica y de enfermería 24 horas</span>
          </li>
        </ul>
        <a
          href={site.phones[0].href}
          className="flex items-center gap-2 font-semibold transition-colors hover:text-accent"
        >
          <Smartphone className="size-4" aria-hidden="true" />
          {site.phones[0].label}
        </a>
      </div>
    </div>
  )
}
