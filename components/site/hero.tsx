import Image from "next/image"
import { BedDouble, HeartHandshake, Leaf, Users } from "lucide-react"
import { site } from "@/lib/site"

const quickLinks = [
  { label: "Ver instalaciones", href: "#instalaciones", icon: BedDouble },
  { label: "Ver servicios", href: "#servicios", icon: HeartHandshake },
  { label: "Ver bienestar", href: "#bienestar", icon: Leaf },
  { label: "Ver equipo", href: "#equipo", icon: Users },
]

export function Hero() {
  return (
    <section id="inicio" className="grid bg-primary text-primary-foreground lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-6 px-6 py-16 md:px-12 lg:py-24 xl:px-16">
        <p className="text-base font-medium text-primary-foreground/85">
          {site.tagline} en {site.city}
        </p>
        <h1 className="font-heading text-5xl font-bold uppercase leading-[1.05] tracking-tight text-balance md:text-6xl xl:text-7xl">
          Cuidados paliativos <span className="text-accent">AURA</span>
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-primary-foreground/85 text-pretty">
          Confort, dignidad y compañía en cada momento. Atención médica especializada las 24 horas, en un entorno
          sereno pensado para el paciente y su familia.
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
          {quickLinks.map(({ label, href, icon: Icon }, index) => (
            <li
              key={href}
              className={index > 0 ? "sm:border-l sm:border-primary-foreground/20" : undefined}
            >
              <a
                href={href}
                className="group flex flex-col items-center gap-3 px-2 text-center text-sm text-primary-foreground/85 transition-colors hover:text-accent"
              >
                <Icon className="size-8 text-accent" strokeWidth={1.25} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative min-h-80 lg:min-h-[640px]">
        <Image
          src="/images/fachada.png"
          alt="Fachada de AURA Cuidados Paliativos sobre Av. Bolivia, con jardín verde"
          fill
          preload
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
