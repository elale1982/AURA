export const site = {
  name: "AURA",
  fullName: "AURA Cuidados Paliativos",
  tagline: "Centro de cuidados paliativos de alto nivel",
  city: "Montevideo",
  country: "Uruguay",
  address: "Av. Bolivia",
  email: "info@aura.uy",
  phones: [
    { label: "2600 0000", href: "tel:+59826000000" },
    { label: "099 000 000", href: "tel:+59899000000" },
  ],
  whatsapp: {
    label: "099 000 000",
    href: "https://wa.me/59899000000?text=Hola%2C%20quisiera%20recibir%20informaci%C3%B3n%20sobre%20AURA",
  },
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Av.+Bolivia+Montevideo+Uruguay",
} as const

export const navItems = [
  { label: "Instalaciones", href: "#instalaciones" },
  { label: "Servicios", href: "#servicios" },
  { label: "Bienestar", href: "#bienestar" },
  { label: "Equipo", href: "#equipo" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
] as const
