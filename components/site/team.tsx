import Image from "next/image"
import { VisitCta } from "./visit-cta"

export function Team() {
  return (
    <section id="equipo" aria-labelledby="equipo-title" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="flex flex-col gap-6">
          <h2 id="equipo-title" className="font-heading text-3xl font-semibold md:text-4xl">
            Nuestro equipo
          </h2>
          <p className="text-base leading-relaxed text-primary-foreground/85 text-pretty">
            Un equipo interdisciplinario de médicos paliativistas, enfermeras, psicólogos, nutricionistas,
            fisioterapeutas y acompañantes, con amplia experiencia en cuidados paliativos. Trabajamos de manera
            coordinada, anticipándonos a las necesidades de cada paciente.
          </p>
          <p className="text-base leading-relaxed text-primary-foreground/85 text-pretty">
            Nuestra misión es aliviar el sufrimiento y preservar la dignidad. En{" "}
            <strong className="font-semibold text-accent">AURA</strong> brindamos atención de excelencia y
            acompañamiento humano, para que cada persona y su familia transiten esta etapa con serenidad.
          </p>
          <div className="[&_p]:text-accent">
            <VisitCta />
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src="/images/equipo.png"
            alt="Enfermera tomando las manos de un paciente sonriente"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
