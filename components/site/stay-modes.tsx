import { CalendarClock, HeartPulse, Users } from "lucide-react"

const modes = [
  {
    title: "Internación paliativa",
    icon: HeartPulse,
    description:
      "Atención integral y continua para pacientes con enfermedades avanzadas, con control del dolor y de los síntomas las 24 horas.",
  },
  {
    title: "Estadías de respiro",
    icon: CalendarClock,
    description:
      "Internaciones por períodos acotados que permiten estabilizar al paciente y dar descanso a la familia que cuida en el hogar.",
  },
  {
    title: "Apoyo a la familia",
    icon: Users,
    description:
      "Orientación, contención psicológica y acompañamiento a los seres queridos durante todo el proceso, incluido el duelo.",
  },
]

export function StayModes() {
  return (
    <section aria-labelledby="modalidades-title" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 md:px-8">
        <h2
          id="modalidades-title"
          className="text-center font-heading text-3xl font-semibold text-primary text-balance md:text-4xl"
        >
          Cómo acompañamos
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {modes.map(({ title, icon: Icon, description }) => (
            <li
              key={title}
              className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-background px-8 py-10 text-center"
            >
              <span className="flex size-14 items-center justify-center rounded-full border border-accent text-accent-strong">
                <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-semibold uppercase tracking-widest text-primary">{title}</h3>
              <p className="text-base leading-relaxed text-muted-foreground text-pretty">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
