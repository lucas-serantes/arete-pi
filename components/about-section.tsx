"use client"

import { useRef, useEffect, useState } from "react"
import { TeamCard } from "./team-card"
import { TeamPhotoHover } from "./team-photo-hover"

const stats = [
  { value: "44+", label: "Años de experiencia" },
  { value: "CABA", label: "Especialización exclusiva" },
]

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="nosotros"
      ref={ref}
      className="px-6 lg:px-12 py-24 lg:py-32 bg-primary"
    >
      <div
        className={`transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Top block: image + text side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Image with hover tooltips per team member */}
          <TeamPhotoHover />

          {/* Right: Text */}
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">
              Quienes somos
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground leading-[1.1] text-balance">
              Conocimiento profundo de la normativa urbana porteña
            </h2>
            <div className="mt-8 space-y-5 text-primary-foreground/80 text-sm md:text-base leading-relaxed">
              <p>
                Desde 1980, ARETÉ se dedica exclusivamente a la consultoría
                en normativa urbana de la Ciudad de Buenos Aires. Nuestro equipo
                está conformado por profesionales con amplia experiencia en la
                interpretación del Código Urbanístico y el Código de Edificación.
              </p>
              <p>
                Trabajamos con desarrolladores inmobiliarios, inversores,
                estudios de arquitectura, ONGs y asociaciones vecinales que
                necesitan comprender cómo las regulaciones urbanas afectan
                sus proyectos o su entorno.
              </p>
              <p>
                Nuestro enfoque es brindar información clara y precisa para
                que nuestros clientes puedan tomar decisiones fundamentadas,
                ya sea para maximizar el potencial de un desarrollo o para
                participar informadamente en procesos de planificación urbana.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-primary-foreground/10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl md:text-4xl text-accent">
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-[0.15em] text-primary-foreground/50 mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team — full width below the image+text block */}
        <div className="mt-20 pt-16 border-t border-primary-foreground/10">
          <p className="text-xs uppercase tracking-[0.4em] text-accent font-semibold mb-10">
            Equipo
          </p>
          <TeamCard />
        </div>
      </div>
    </section>
  )
}
