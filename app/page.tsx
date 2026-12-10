import { TopBar } from "@/components/site/top-bar"
import { SiteHeader } from "@/components/site/site-header"
import { Hero } from "@/components/site/hero"
import { LocationIntro } from "@/components/site/location-intro"
import { StayModes } from "@/components/site/stay-modes"
import { Services } from "@/components/site/services"
import { Features } from "@/components/site/features"
import { Team } from "@/components/site/team"
import { Gallery } from "@/components/site/gallery"
import { SiteFooter } from "@/components/site/site-footer"
import { WhatsappButton } from "@/components/site/whatsapp-button"

export default function Page() {
  return (
    <>
      <TopBar />
      <SiteHeader />
      <main>
        <Hero />
        <LocationIntro />
        <StayModes />
        <Services />
        <Features />
        <Team />
        <Gallery />
      </main>
      <SiteFooter />
      <WhatsappButton />
    </>
  )
}
