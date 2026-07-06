"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useRef, useEffect, useState } from "react"

const projects = [
  {
    title: "Casa de la Luz",
    category: "Residencial",
    year: "2024",
    location: "Valencia, ES",
    image: "/images/project-casa-luz.jpg",
    description: "Una vivienda que captura la esencia del Mediterraneo a traves de la luz natural y los materiales nobles.",
  },
  {
    title: "Torre Verde",
    category: "Mixto",
    year: "2023",
    location: "Madrid, ES",
    image: "/images/project-torre-verde.jpg",
    description: "Edificio de uso mixto con jardines verticales que redefinen la relacion entre arquitectura y naturaleza.",
  },
  {
    title: "Museo del Mar",
    category: "Cultural",
    year: "2022",
    location: "San Sebastian, ES",
    image: "/images/project-museo-mar.jpg",
    description: "Un espacio cultural que emerge del acantilado, fusionando el hormigon con las formas organicas del oceano.",
  },
  {
    title: "Pabellon de Sombras",
    category: "Efimero",
    year: "2023",
    location: "Barcelona, ES",
    image: "/images/project-pabellon-sombra.jpg",
    description: "Pabellon temporal que explora el dialogo entre la luz filtrada y la geometria de la celosia de madera.",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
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
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`group cursor-pointer transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="relative overflow-hidden aspect-[3/4] md:aspect-[4/5]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />

        {/* Hover overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <p className="text-sm text-primary-foreground/90 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Arrow */}
        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowUpRight className="w-4 h-4 text-foreground" />
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between">
        <div>
          <h3 className="font-serif text-xl md:text-2xl text-foreground">
            {project.title}
          </h3>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">
            {project.category}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">{project.year}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{project.location}</p>
        </div>
      </div>
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section id="proyectos" className="px-6 lg:px-12 py-24 lg:py-32">
      <div className="flex items-end justify-between mb-16">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-accent mb-3">
            Portafolio
          </p>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground text-balance">
            Proyectos seleccionados
          </h2>
        </div>
        <p className="hidden md:block text-sm text-muted-foreground max-w-xs text-right leading-relaxed">
          Cada proyecto es una conversacion entre el espacio, la materia y las personas que lo habitan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
