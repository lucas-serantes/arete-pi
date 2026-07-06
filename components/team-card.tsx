import { Mail, Phone } from "lucide-react"

interface TeamMemberData {
  name: string
  role: string
  email: string
  phone?: string
}

const teamMembers: TeamMemberData[] = [
  {
    name: "MAGDALENA EGGERS",
    role: "Arquitecta. Consultora de Códigos. Diagnósticos parcelares. Coordinación general. Cursos de códigos.",
    email: "meggers@arete-pi.com.ar",
    phone: "11 4531 7063",
  },
  {
    name: "GIMENA FERRARO",
    role: "Administración, gestión y coordinación general de trámites en el estudio y ante la SSDU del GCABA",
    email: "contacto@arete-pi.com.ar",
    phone: "11 5595 7753",
  },
  {
    name: "MICAELA ESSES",
    role: "Arquitecta. Coordinadora área técnica",
    email: "micaela@arete-pi.com.ar",
    phone: "11 4404 0763",
  },
  {
    name: "LEONEL AMOEDO",
    role: "M.M.O. Gestión general ante la SSDU del GCABA",
    email: "leonel@arete-pi.com.ar",
    phone: "11 4430 3287",
  },
  {
    name: "MILAGROS ACHÁVAL",
    role: "Arquitecta. Diagnósticos parcelares. Asistente de página Web y cursos de Códigos",
    email: "milagros@arete-pi.com.ar",
  },
]

export function TeamCard() {
  return (
    <div>
      {/* 5-column grid on large screens, 2-col on tablet, 1-col on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {teamMembers.map((member) => (
          <div
            key={member.name}
            className="flex flex-col gap-3 border-l-2 border-accent pl-5"
          >
            <p className="text-xs uppercase tracking-[0.15em] text-accent font-semibold leading-tight">
              {member.name}
            </p>
            <p className="text-sm text-primary-foreground/85 leading-relaxed font-medium">
              {member.role}
            </p>
            <div className="flex flex-col gap-1.5 mt-auto pt-3">
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-1.5 text-xs text-primary-foreground/60 hover:text-accent transition-colors"
              >
                <Mail className="w-3 h-3 shrink-0" />
                <span className="truncate">{member.email}</span>
              </a>
              {member.phone && (
                <a
                  href={`tel:${member.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-1.5 text-xs text-primary-foreground/60 hover:text-accent transition-colors"
                >
                  <Phone className="w-3 h-3 shrink-0" />
                  {member.phone}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Párédos */}
      <div className="border-t border-primary-foreground/10 pt-6 mt-10">
        <p className="text-xs text-primary-foreground/50">
          <span className="text-primary-foreground/70 uppercase tracking-[0.15em]">Párédos:</span>{" "}
          Arq. José I. Miguens
        </p>
      </div>
    </div>
  )
}
