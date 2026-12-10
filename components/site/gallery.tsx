import Image from "next/image"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const photos = [
  { src: "/images/fachada.png", alt: "Fachada del centro" },
  { src: "/images/habitacion.png", alt: "Habitación privada" },
  { src: "/images/jardin.png", alt: "Jardín y pérgola" },
  { src: "/images/espacios-comunes.png", alt: "Sala para la familia" },
  { src: "/images/bienestar.png", alt: "Momento de compañía en familia" },
  { src: "/images/cocina.png", alt: "Menú casero" },
  { src: "/images/seguridad.png", alt: "Pasillo con barandas" },
  { src: "/images/equipo.png", alt: "Equipo de cuidado" },
]

export function Gallery() {
  return (
    <section id="galeria" aria-labelledby="galeria-title" className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20 md:px-8 lg:py-28">
      <h2 id="galeria-title" className="text-center font-heading text-3xl font-semibold text-primary text-balance md:text-4xl">
        Galería AURA - {site.city}
      </h2>
      <ul className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
        {photos.map((photo, index) => (
          <li
            key={photo.src}
            className={cn(
              "relative overflow-hidden rounded-xl",
              index === 0 && "col-span-2 row-span-2",
              index === 5 && "col-span-2",
            )}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
