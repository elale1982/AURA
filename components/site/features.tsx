import Image from "next/image"
import { cn } from "@/lib/utils"
import { VisitCta } from "./visit-cta"

type Feature = {
  id: string
  title: string
  subtitle?: string
  image: string
  alt: string
  paragraphs: string[]
  list?: string[]
}

const features: Feature[] = [
  {
    id: "habitaciones",
    title: "Habitaciones",
    subtitle: "Privadas, con lugar para la familia",
    image: "/images/habitacion.png",
    alt: "Habitación privada con cama articulada, sillón y sofá cama para acompañante",
    paragraphs: [
      "Cada habitación combina el equipamiento clínico necesario con el confort de un hotel, para que el paciente se sienta cuidado y en un ambiente cálido.",
    ],
    list: [
      "Cama articulada eléctrica",
      "Colchón antiescaras",
      "Oxígeno centralizado",
      "Sofá cama para acompañante",
      "Baño privado adaptado",
      "Pulsador de llamada",
    ],
  },
  {
    id: "espacios-comunes",
    title: "Espacios para la familia",
    image: "/images/espacios-comunes.png",
    alt: "Sala de estar con sillones y salida a un jardín",
    paragraphs: [
      "Sabemos que la compañía es parte del cuidado. Por eso las visitas son sin restricción horaria y la familia cuenta con salas de estar, un office y un jardín para compartir momentos en calma.",
      "Ambientes luminosos y silenciosos, pensados para conversar, descansar y estar cerca.",
    ],
  },
  {
    id: "seguridad",
    title: "Atención clínica 24 horas",
    image: "/images/seguridad.png",
    alt: "Pasillo con barandas y pulsador de emergencia",
    paragraphs: [
      "Un equipo médico y de enfermería presente día y noche, con protocolos claros y respuesta inmediata.",
    ],
    list: [
      "Médico de guardia",
      "Enfermería permanente",
      "Pulsadores fijos e inalámbricos",
      "Acceso y circulación accesibles",
      "Luces de emergencia",
      "Circuito cerrado en áreas comunes",
    ],
  },
  {
    id: "bienestar",
    title: "Bienestar integral",
    image: "/images/bienestar.png",
    alt: "Hija tomando la mano de su madre que descansa en un sillón junto a la ventana",
    paragraphs: [
      "Cuidamos a la persona en todas sus dimensiones. Además del tratamiento médico, ofrecemos instancias que alivian, reconfortan y dan sentido a cada día.",
    ],
    list: [
      "Contención psicológica",
      "Acompañamiento espiritual",
      "Musicoterapia",
      "Masajes y aromaterapia",
      "Orientación a la familia",
      "Apoyo en el duelo",
    ],
  },
  {
    id: "cocina",
    title: "Nuestra cocina",
    image: "/images/cocina.png",
    alt: "Plato casero con pollo, arroz y vegetales",
    paragraphs: [
      "Cocina de elaboración propia, con materias primas de calidad y sabores caseros. Cada plan alimentario es definido junto a nuestra nutricionista según las necesidades y preferencias del paciente.",
    ],
    list: ["Texturas adaptadas", "Dietas para diabéticos", "Vegetarianos", "Gluten free", "Deslactosados", "Menú para acompañantes"],
  },
]

function FeatureRow({ feature, reversed }: { feature: Feature; reversed: boolean }) {
  return (
    <article
      id={feature.id}
      aria-labelledby={`${feature.id}-title`}
      className={cn("grid scroll-mt-24 lg:grid-cols-2", reversed ? "bg-muted" : "bg-background")}
    >
      <div className={cn("relative min-h-80 lg:min-h-[560px]", reversed && "lg:order-2")}>
        <Image src={feature.image} alt={feature.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center gap-6 px-6 py-14 md:px-12 xl:px-20">
        <div className="flex flex-col gap-2">
          <h2 id={`${feature.id}-title`} className="font-heading text-3xl font-semibold text-primary md:text-4xl">
            {feature.title}
          </h2>
          {feature.subtitle && <p className="font-semibold text-foreground">{feature.subtitle}</p>}
        </div>
        {feature.paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
            {paragraph}
          </p>
        ))}
        {feature.list && (
          <ul className="grid max-w-xl gap-2 sm:grid-cols-2">
            {feature.list.map((item) => (
              <li key={item} className="flex items-center gap-3 text-base text-foreground/85">
                <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        )}
        <VisitCta />
      </div>
    </article>
  )
}

export function Features() {
  return (
    <section aria-label="Conocé AURA">
      {features.map((feature, index) => (
        <FeatureRow key={feature.id} feature={feature} reversed={index % 2 === 1} />
      ))}
    </section>
  )
}
