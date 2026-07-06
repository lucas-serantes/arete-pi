import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Normativa esencial | ARETÉ Proyectos Inmobiliarios",
  description:
    "Acceso directo a codigos urbanisticos, planes de zonificacion y guias practicas sobre normativa urbana de Buenos Aires.",
  openGraph: {
    title: "Normativa esencial | ARETÉ Proyectos Inmobiliarios",
    description:
      "Codigos urbanisticos, planes de zonificacion y guias practicas sobre normativa urbana de Buenos Aires.",
  },
}

export default function NormativaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
