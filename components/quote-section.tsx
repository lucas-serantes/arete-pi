"use client"

import { useRef, useEffect, useState } from "react"

export function QuoteSection() {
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
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="px-6 lg:px-12 py-24 lg:py-40 flex items-center justify-center"
    >
      <div
        className={`max-w-4xl text-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="w-12 h-px bg-accent mx-auto mb-10" aria-hidden="true" />
        <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground leading-[1.3] text-balance">
          &ldquo;Conocer la normativa no es solo cumplirla; es encontrar en ella
          las oportunidades que otros no ven.&rdquo;
        </blockquote>
        <cite className="block mt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground not-italic">
          ARETÉ Proyectos Inmobiliarios
        </cite>
        <div className="w-12 h-px bg-accent mx-auto mt-10" aria-hidden="true" />
      </div>
    </section>
  )
}
