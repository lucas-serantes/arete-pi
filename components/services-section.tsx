"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, FileText, BookOpen, Star } from "lucide-react"

const services = [
  {
    number: "01",
    title: "Análisis y Diagnóstico de Terrenos",
    description:
      "Evaluamos el potencial normativo de parcelas según el Código Urbanístico vigente. Identificamos posibilidades de desarrollo, restricciones y oportunidades para que cuenten con información precisa antes de invertir.",
    includes: ["Diagnóstico parcelario", "Optimizaciones", "Identificación de restricciones"],
    featured: true,
  },
  {
    number: "02",
    title: "Consultoría Normativa Integral",
    description:
      "Asesoramos sobre la interpretación del Código Urbanístico y el Código de Edificación. Trabajamos tanto con desarrolladores e inversores como con ONGs y asociaciones vecinales que necesitan entender cómo las normas afectan a los proyectos.",
    includes: ["Reuniones de asesoramiento", "Informes", "Apoyo a asociaciones vecinales y ONGs"],
  },
  {
    number: "03",
    title: "Anteproyectos",
    description:
      "Desarrollamos propuestas preliminares ajustadas a la normativa vigente, asegurando que el proyecto cumpla con todas las regulaciones desde su etapa inicial. Esto reduce riesgos y optimiza tiempos en el desarrollo de la inversión.",
    includes: ["Propuestas volumétricas", "Desarrollo de anteproyectos de edificios", "Adecuaciones a códigos de edificios existentes"],
  },
  {
    number: "04",
    title: "Tramitación y Registración de Obras",
    description:
      "Gestionamos la presentación de planos y documentación de obras nuevas ante la DGIUR (Dirección General de Interpretación Urbanística) y DGROC (Dirección General de Registro de Obras y Catastro) del Gobierno de la Ciudad de Buenos Aires. Acompañamos su expediente en cada etapa del proceso administrativo —desde la presentación inicial hasta la obtención de la registración— asegurando seguimiento, asesoramiento y resolución de observaciones.",
    includes: ["Presentación ante DGIUR y DGROC", "Acompañamiento integral del expediente", "Seguimiento hasta la obtención del permiso para construir"],
  },
  {
    number: "05",
    title: "Cursos",
    description:
      "Dictamos cursos y charlas de Normativa para construir en CABA (NCBA) tanto en el ámbito privado a estudios y equipos, como en los Consejos Profesionales de Arquitectura e Ingeniería, la Sociedad Central de Arquitectos, las Universidades Torcuato Di Tella, de Belgrano y de Palermo.",
    includes: ["Cursos en instituciones", "Charlas por invitación en Universidades e Instituciones", "Capacitación privada presencial o virtual"],
  },
]

export function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="servicios" className="px-6 lg:px-12 py-24 lg:py-32">
      <div className="max-w-5xl">
        <p className="text-xs uppercase tracking-[0.4em] text-accent mb-3">
          Servicios
        </p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 text-balance">
          Cómo podemos ayudarte
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-8 leading-relaxed">
          Ofrecemos conocimiento especializado en normativa urbana para optimizar el rendimiento y calidad de los m² a construir desde el aspecto normativo. Proponemos desde una elemental información sobre gestión de suelo asegurando la viabilidad del producto, posibilidades volumétricas, hasta anteproyecto ajustado a reglamentaciones y requerimientos del inversor. En todos los casos con la respectiva presentación de planos ante el Gobierno de la Ciudad de Buenos Aires hasta su registración.
        </p>

        {/* Resource highlight box */}
        <div className="bg-secondary/50 border border-border p-6 mb-16 max-w-2xl">
          <p className="text-sm text-muted-foreground mb-4">
            Antes de consultar, podés explorar los recursos disponibles en nuestra página:
          </p>
          <div className="flex flex-wrap gap-3">
            <Link 
              href="/normativa"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 text-sm font-medium hover:bg-accent/90 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Normativa Esencial
            </Link>
            <Link 
              href="/articulos"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              Artículos de Opinión
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl">
        {services.map((service, index) => {
          const isFeatured = 'featured' in service && service.featured
          return (
            <div 
              key={service.number} 
              className={`border-t ${isFeatured ? 'border-accent bg-accent/5' : 'border-border'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className={`w-full py-8 flex items-center gap-6 lg:gap-12 group text-left cursor-pointer ${isFeatured ? 'px-4 lg:px-6' : ''}`}
              >
                <span className={`text-xs font-mono ${isFeatured ? 'text-accent font-medium' : 'text-muted-foreground'}`}>
                  {service.number}
                </span>
                <div className="flex-1 flex items-center gap-3 flex-wrap">
                  <span className={`font-serif text-xl md:text-2xl lg:text-3xl group-hover:text-accent transition-colors duration-300 ${isFeatured ? 'text-foreground' : 'text-foreground'}`}>
                    {service.title}
                  </span>
                  {isFeatured && (
                    <span className="inline-flex items-center gap-1 bg-accent text-accent-foreground text-xs px-2 py-1 font-medium">
                      <Star className="w-3 h-3" />
                      Servicio destacado
                    </span>
                  )}
                </div>
                <ArrowRight
                  className={`w-5 h-5 transition-transform duration-300 ${isFeatured ? 'text-accent' : 'text-muted-foreground'} ${
                    openIndex === index ? "rotate-90" : "group-hover:translate-x-1"
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openIndex === index ? "max-h-80 pb-8" : "max-h-0"
                }`}
              >
                <div className={`pl-10 lg:pl-[4.5rem] max-w-2xl ${isFeatured ? 'px-4 lg:px-6' : ''}`}>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className={`text-xs px-3 py-1 ${isFeatured ? 'bg-accent/20 text-accent' : 'bg-secondary text-secondary-foreground'}`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )
        })}
        <div className="border-t border-border" />
      </div>
    </section>
  )
}
