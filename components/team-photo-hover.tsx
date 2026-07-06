"use client"

import { useState } from "react"
import Image from "next/image"

interface TeamMemberPin {
  name: string
  role: string
  /** Horizontal center of the person's head, as % of image width. */
  cx: number
  /** Left/right bounds of the person's hover zone, as % of image width. */
  x0: number
  x1: number
}

// Order and positions match the people in the photo, left to right.
const members: TeamMemberPin[] = [
  { name: "Micaela Esses", role: "Arquitecta. Coordinadora área técnica", cx: 26, x0: 0, x1: 33 },
  { name: "Leonel Amoedo", role: "M.M.O. Gestión general ante la SSDU del GCABA", cx: 40, x0: 33, x1: 47 },
  { name: "Magdalena Eggers", role: "Arquitecta. Consultora de Códigos. Coordinación general", cx: 53, x0: 47, x1: 59 },
  { name: "Milagros Achával", role: "Arquitecta. Diagnósticos parcelares", cx: 65, x0: 59, x1: 72 },
  { name: "Gimena Ferraro", role: "Administración, gestión y coordinación de trámites", cx: 86, x0: 72, x1: 100 },
]

export function TeamPhotoHover() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden select-none">
      <Image
        src="/images/estudio-arete.png"
        alt="Equipo de ARETÉ Proyectos Inmobiliarios"
        fill
        className="object-cover object-center"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />

      {/* Hover zones, one per person */}
      {members.map((member, i) => (
        <div
          key={member.name}
          className="absolute top-0 h-full cursor-help focus:outline-none"
          style={{ left: `${member.x0}%`, width: `${member.x1 - member.x0}%` }}
          tabIndex={0}
          role="button"
          aria-label={`${member.name}. ${member.role}`}
          onMouseEnter={() => setActive(i)}
          onMouseLeave={() => setActive((cur) => (cur === i ? null : cur))}
          onFocus={() => setActive(i)}
          onBlur={() => setActive((cur) => (cur === i ? null : cur))}
        >
          {/* Subtle highlight on the hovered person */}
          <div
            className={`absolute inset-0 transition-colors duration-300 ${
              active === i ? "bg-accent/15" : "bg-accent/0"
            }`}
          />
        </div>
      ))}

      {/* Single tooltip, positioned at the active person's head and clamped inside the image */}
      {active !== null && (
        <div
          className="pointer-events-none absolute bottom-4 z-10 w-44 -translate-x-1/2 transition-opacity duration-200"
          style={{ left: `clamp(90px, ${members[active].cx}%, calc(100% - 90px))` }}
        >
          <div className="border border-accent/40 bg-primary/95 px-3 py-2 shadow-lg backdrop-blur-sm">
            <p className="text-[11px] font-semibold uppercase leading-tight tracking-[0.12em] text-accent">
              {members[active].name}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-primary-foreground/85">
              {members[active].role}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
