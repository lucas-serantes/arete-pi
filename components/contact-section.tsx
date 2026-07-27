"use client"

import { useState } from "react"
import { MapPin, ArrowUpRight, Info, Clock, Loader2 } from "lucide-react"

const emptyForm = {
  name: "",
  apellido: "",
  email: "",
  perfil: "",
  subject: "",
  message: "",
}

export function ContactSection() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  function update(field: keyof typeof emptyForm) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("loading")
    setError(null)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? "No se pudo enviar el mensaje.")
        setStatus("error")
        return
      }

      setStatus("success")
      setForm(emptyForm)
    } catch {
      setError("No se pudo enviar el mensaje. Probá de nuevo en unos minutos.")
      setStatus("error")
    }
  }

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
          {status === "success" ? (
            <div className="bg-background border border-accent p-8 text-center">
              <p className="font-serif text-xl text-foreground mb-2">¡Gracias por escribirnos!</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Recibimos tu consulta y te vamos a responder a la brevedad.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="text-sm text-accent hover:underline"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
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
                    required
                    value={form.name}
                    onChange={update("name")}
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
                    required
                    value={form.apellido}
                    onChange={update("apellido")}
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
                  required
                  value={form.email}
                  onChange={update("email")}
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
                  value={form.perfil}
                  onChange={update("perfil")}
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
                  required
                  value={form.subject}
                  onChange={update("subject")}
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
                  required
                  value={form.message}
                  onChange={update("message")}
                  className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors resize-none"
                  placeholder="Describanos brevemente su consulta..."
                />
              </div>

              {error && (
                <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 border border-destructive/20">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="group inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-primary transition-colors duration-300 mt-4 cursor-pointer disabled:opacity-60"
              >
                {status === "loading" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Enviar consulta
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
