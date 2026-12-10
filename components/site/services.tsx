import {
  Activity,
  Apple,
  BellRing,
  Brain,
  Cctv,
  Clock,
  Flower2,
  FlaskConical,
  Footprints,
  Hand,
  HandHeart,
  Heater,
  Music,
  Pill,
  Scissors,
  Smile,
  Sofa,
  Sparkles,
  Stethoscope,
  Syringe,
  Wifi,
  Wind,
  type LucideIcon,
} from "lucide-react"

type Service = { label: string; icon: LucideIcon }

const included: Service[] = [
  { label: "Médicos paliativistas", icon: Stethoscope },
  { label: "Enfermería 24 horas", icon: Clock },
  { label: "Control del dolor y síntomas", icon: Syringe },
  { label: "Apoyo psicológico", icon: Brain },
  { label: "Acompañamiento espiritual", icon: HandHeart },
  { label: "Nutrición personalizada", icon: Apple },
  { label: "Oxígeno centralizado", icon: Wind },
  { label: "Pulsador de llamada", icon: BellRing },
  { label: "Espacio para acompañante", icon: Sofa },
  { label: "Calefacción central", icon: Heater },
  { label: "WiFi en todo el centro", icon: Wifi },
  { label: "Circuito cerrado", icon: Cctv },
]

const optional: Service[] = [
  { label: "Fisioterapia", icon: Activity },
  { label: "Musicoterapia", icon: Music },
  { label: "Masajes terapéuticos", icon: Hand },
  { label: "Aromaterapia", icon: Flower2 },
  { label: "Odontología", icon: Smile },
  { label: "Podología", icon: Footprints },
  { label: "Peluquería", icon: Scissors },
  { label: "Gestión de farmacia", icon: Pill },
  { label: "Análisis clínicos", icon: FlaskConical },
  { label: "Acupuntura", icon: Sparkles },
]

function ServiceGrid({ items }: { items: Service[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
      {items.map(({ label, icon: Icon }) => (
        <li key={label} className="flex flex-col items-center gap-3 text-center">
          <Icon className="size-8 text-primary" strokeWidth={1.25} aria-hidden="true" />
          <span className="text-sm leading-snug text-foreground/80">{label}</span>
        </li>
      ))}
    </ul>
  )
}

export function Services() {
  return (
    <section id="servicios" className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-20 md:px-8 lg:py-28">
      <div className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          <h2 className="font-heading text-3xl font-semibold text-primary text-balance md:text-4xl">
            Servicios para nuestros pacientes
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty">
            Un equipo interdisciplinario que atiende cada necesidad física, emocional y espiritual, con el foco
            puesto en el confort y la calidad de vida.
          </p>
        </div>
        <ServiceGrid items={included} />
      </div>

      <div className="flex flex-col gap-12 border-t border-border pt-20">
        <h2 className="text-center font-heading text-3xl font-semibold text-primary md:text-4xl">
          Servicios complementarios
        </h2>
        <ServiceGrid items={optional} />
      </div>
    </section>
  )
}
