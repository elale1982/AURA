import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"
import { site } from "@/lib/site"

export function LocationIntro() {
  return (
    <section id="instalaciones" className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28">
      <div className="flex flex-col gap-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent-strong">Ubicación</p>
        <h2 className="font-heading text-3xl font-semibold text-primary text-balance md:text-4xl">
          Sobre Av. Bolivia, en un entorno sereno
        </h2>
        <ul className="flex flex-col gap-4 text-base leading-relaxed">
          <li className="flex gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <span>
              {site.address}
              <br />
              {site.city} - {site.country}
            </span>
          </li>
          <li className="flex gap-3">
            <Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              {site.phones.map((phone) => (
                <a key={phone.href} href={phone.href} className="hover:text-primary hover:underline">
                  {phone.label}
                </a>
              ))}
            </span>
          </li>
          <li className="flex gap-3">
            <Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <a href={`mailto:${site.email}`} className="hover:text-primary hover:underline">
              {site.email}
            </a>
          </li>
        </ul>
        <a
          href={site.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
        >
          Cómo llegar
        </a>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="font-heading text-3xl font-semibold text-primary md:text-4xl">Instalaciones</h2>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty">
            AURA es un centro de cuidados paliativos de alto nivel, creado para acompañar a cada paciente con la
            mejor atención clínica y la calidez de un hogar. Cada espacio fue diseñado para aliviar, contener y
            brindar paz.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty">
            Habitaciones privadas climatizadas, equipamiento médico de última generación, lugar para que la
            familia acompañe sin restricciones y un jardín para disfrutar del aire libre. Todo pensado para que
            el paciente y sus seres queridos vivan esta etapa con tranquilidad.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/espacios-comunes.png"
              alt="Sala de estar luminosa con sillones y vista al patio"
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/jardin.png"
              alt="Jardín con bancos y pérgola"
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
