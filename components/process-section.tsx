"use client"

import { useRef, useEffect, useState } from "react"

const steps = [
  {
    number: "01",
    title: "Consulta inicial",
    description:
      "Recibimos la documentacion del terreno y los objetivos del proyecto. Analizamos la ubicacion y zonificacion para dar un primer panorama normativo.",
  },
  {
    number: "02",
    title: "Diagnostico",
    description:
      "Realizamos el estudio detallado de la parcela segun el Codigo Urbanistico y de Edificacion. Identificamos restricciones y oportunidades.",
  },
  {
    number: "03",
    title: "Propuesta",
    description:
      "Presentamos el informe de factibilidad con volumetria optimizada, metros edificables y recomendaciones para maximizar el proyecto.",
  },
  {
    number: "04",
    title: "Acompanamiento",
    description:
      "Asistimos durante el desarrollo del proyecto y la tramitacion ante el GCBA hasta obtener la registracion del plano.",
  },
]

export function ProcessSection() {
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
    <section id="proceso" ref={ref} className="px-6 lg:px-12 py-24 lg:py-32 bg-secondary">
      <div
        className={`transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-xs uppercase tracking-[0.4em] text-accent mb-3">
          Proceso
        </p>
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground mb-16 text-balance">
          Como trabajamos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative"
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <span className="font-serif text-5xl lg:text-6xl text-accent/20">
                {step.number}
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-foreground mt-4">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
