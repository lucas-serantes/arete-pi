"use client"

import { Mail, MapPin, ArrowUpRight, Info, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contacto" className="px-6 lg:px-12 py-24 lg:py-32 bg-secondary">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
        {/* Left: Info */}
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-accent mb-3">
            Contacto
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.05] text-balance">
            Consultenos
          </h2>
          <p className="mt-6 text-sm md:text-base text-muted-foreground max-w-md leading-relaxed">
            Antes de consultar, le recomendamos visitar nuestra sección de Normativa Esencial donde encontrará documentación técnica descargable, y nuestros Artículos de Opinión con análisis y novedades sobre regulación urbana en la ciudad de Buenos Aires.
          </p>

          {/* Info box */}
          <div className="mt-8 p-5 bg-background border border-border">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground mb-2">
                  Antes de consultar
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Le recomendamos visitar nuestra sección de{" "}
                  <a href="/normativa" className="text-accent hover:underline">
                    Normativa Esencial
                  </a>{" "}
                  donde encontrará documentación técnica descargable, y nuestros{" "}
                  <a href="/articulos" className="text-accent hover:underline">
                    Artículos de Opinión
                  </a>{" "}
                  con análisis y novedades sobre regulación urbana en Buenos Aires.
                </p>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="mt-10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center">
              <Clock className="w-4 h-4 text-foreground" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">Horario de atencion</p>
              <span className="text-sm text-foreground">
                Lunes a Viernes de 9 a 17hs
              </span>
            </div>
          </div>

          {/* Address */}
          <div className="mt-8 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center">
              <MapPin className="w-4 h-4 text-foreground" />
            </div>
            <span className="text-sm text-foreground">
              Buenos Aires, Argentina
            </span>
          </div>
        </div>

        {/* Right: Form */}
        <div className="flex flex-col justify-center">
          <form
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2"
                >
                  Nombre
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors"
                  placeholder="Su nombre"
                />
              </div>
              <div>
                <label
                  htmlFor="apellido"
                  className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2"
                >
                  Apellido
                </label>
                <input
                  id="apellido"
                  type="text"
                  className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors"
                  placeholder="Su apellido"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors"
                placeholder="su@email.com"
              />
            </div>

            <div>
              <label
                htmlFor="perfil"
                className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2"
              >
                Usted es
              </label>
              <select
                id="perfil"
                className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground focus:border-accent focus:outline-none transition-colors appearance-none cursor-pointer"
              >
                <option value="">Seleccione una opción</option>
                <option value="desarrollador">Desarrollador inmobiliario</option>
                <option value="propietario">Propietario</option>
                <option value="arquitecto">Arquitecto / Estudio</option>
                <option value="vecino">Vecino / Asociación vecinal</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2"
              >
                Tema de consulta
              </label>
              <select
                id="subject"
                className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground focus:border-accent focus:outline-none transition-colors appearance-none cursor-pointer"
              >
                <option value="">Seleccione una opción</option>
                <option value="diagnostico">Diagnóstico parcelario</option>
                <option value="asesoramiento">Asesoramiento</option>
                <option value="gestion">Gestiones</option>
                <option value="planos">Documentación técnica</option>
                <option value="vecinal">Consulta vecinal</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors resize-none"
                placeholder="Describanos brevemente su consulta..."
              />
            </div>

            <button
              type="submit"
              className="group inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-primary transition-colors duration-300 mt-4 cursor-pointer"
            >
              Enviar consulta
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
