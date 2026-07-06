import { Suspense } from "react"
import dynamic from "next/dynamic"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { TickerMarquee } from "@/components/ticker-marquee"
import { Footer } from "@/components/footer"

const ServicesSection = dynamic(() =>
  import("@/components/services-section").then((m) => ({ default: m.ServicesSection }))
)
const AboutSection = dynamic(() =>
  import("@/components/about-section").then((m) => ({ default: m.AboutSection }))
)
const NovedadesSection = dynamic(() =>
  import("@/components/novedades-section").then((m) => ({ default: m.NovedadesSection }))
)
const ContactSection = dynamic(() =>
  import("@/components/contact-section").then((m) => ({ default: m.ContactSection }))
)
const FAQSection = dynamic(() =>
  import("@/components/faq-section").then((m) => ({ default: m.FAQSection }))
)

export default function Home() {
  return (
    <main id="main-content">
      <Navigation />
      <HeroSection />
      <TickerMarquee />
      <Suspense>
        <ServicesSection />
      </Suspense>
      <Suspense>
        <AboutSection />
      </Suspense>
      <Suspense>
        <NovedadesSection />
      </Suspense>
      <Suspense>
        <FAQSection />
      </Suspense>
      <Suspense>
        <ContactSection />
      </Suspense>
      <Footer />
    </main>
  )
}
