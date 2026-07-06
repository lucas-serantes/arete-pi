import Image from "next/image"
import Link from "next/link"
import { ArrowDown, FileText, BookOpen } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero-buenos-aires.jpg"
        alt="Desarrollo urbano en Buenos Aires"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      {/* Lighter overlay for brighter feel */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-primary/20" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full px-6 pb-16 lg:px-12 lg:pb-24">
        <div className="max-w-4xl">
          <p className="text-xs uppercase tracking-[0.4em] text-primary-foreground/70 mb-4">
            Consultoria en Normativa Urbana desde 1980
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-[1.05] text-balance">
            Conocimiento especializado en normativa urbana en la Ciudad de Buenos Aires
          </h1>
          <p className="mt-6 text-sm md:text-base text-primary-foreground/80 max-w-2xl leading-relaxed">
            Asesoramos a desarrolladores, inversores, arquitectos, ONGs y asociaciones vecinales
            en la interpretación de los Códigos Urbanístico y de Edificación de la Ciudad de Buenos Aires.
            Nuestro objetivo es brindar certeza normativa para la toma de decisiones proyectuales.
          </p>

          {/* Key phrase callout */}
          <div className="mt-8 border-l-2 border-accent pl-4">
            <p className="font-serif text-lg md:text-xl text-primary-foreground italic">
              "Un buen asesoramiento inicial es el primer paso de un buen negocio"
            </p>
          </div>

          {/* Resource links */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link 
              href="/normativa"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-primary-foreground px-5 py-3 text-sm transition-all duration-300"
            >
              <FileText className="w-4 h-4" />
              Normativa Esencial
            </Link>
            <Link 
              href="/articulos"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-primary-foreground px-5 py-3 text-sm transition-all duration-300"
            >
              <BookOpen className="w-4 h-4" />
              Artículos de Opinión
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#servicios"
          className="absolute bottom-8 right-6 lg:right-12 flex flex-col items-center gap-2 text-primary-foreground/50 hover:text-primary-foreground transition-colors"
          aria-label="Ver servicios"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] -rotate-90 origin-center translate-y-4">
            Scroll
          </span>
          <ArrowDown className="w-4 h-4 animate-bounce mt-6" />
        </a>
      </div>
    </section>
  )
}
