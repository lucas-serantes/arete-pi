import { Resend } from "resend"
import { NextResponse } from "next/server"

const resend = new Resend(process.env.RESEND_API_KEY)

const SUBJECT_LABELS: Record<string, string> = {
  diagnostico: "Diagnóstico parcelario",
  asesoramiento: "Asesoramiento",
  gestion: "Gestiones",
  planos: "Documentación técnica",
  vecinal: "Consulta vecinal",
  otro: "Otro",
}

const SUBJECT_RECIPIENTS: Record<string, string> = {
  diagnostico: "milagros@arete-pi.com.ar",
  asesoramiento: "meggers@arete-pi.com.ar",
  gestion: "leonel@arete-pi.com.ar",
  planos: "micaela@arete-pi.com.ar",
  vecinal: "contacto@arete-pi.com.ar",
  otro: "contacto@arete-pi.com.ar",
}

const PERFIL_LABELS: Record<string, string> = {
  desarrollador: "Desarrollador inmobiliario",
  propietario: "Propietario",
  arquitecto: "Arquitecto / Estudio",
  vecino: "Vecino / Asociación vecinal",
  otro: "Otro",
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body) {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 })
  }

  const { name, apellido, email, perfil, subject, message } = body as Record<string, string>

  if (!name?.trim() || !apellido?.trim() || !email?.trim() || !message?.trim() || !subject?.trim()) {
    return NextResponse.json({ error: "Faltan campos obligatorios." }, { status: 400 })
  }
  if (!EMAIL_RE.test(email.trim())) {
    return NextResponse.json({ error: "El email no es válido." }, { status: 400 })
  }

  const recipient = SUBJECT_RECIPIENTS[subject] ?? SUBJECT_RECIPIENTS.otro
  const subjectLabel = SUBJECT_LABELS[subject] ?? "Consulta"
  const perfilLabel = perfil ? (PERFIL_LABELS[perfil] ?? perfil) : "No especificado"

  try {
    const { error } = await resend.emails.send({
      from: "ARETÉ Web <web@resend.arete-pi.com.ar>",
      to: recipient,
      replyTo: email.trim(),
      subject: `Nueva consulta (${subjectLabel}) — ${name.trim()} ${apellido.trim()}`,
      html: `
        <p><strong>Nombre:</strong> ${name.trim()} ${apellido.trim()}</p>
        <p><strong>Email:</strong> ${email.trim()}</p>
        <p><strong>Usted es:</strong> ${perfilLabel}</p>
        <p><strong>Tema de consulta:</strong> ${subjectLabel}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message.trim().replace(/\n/g, "<br>")}</p>
      `,
    })

    if (error) {
      console.error("[api/contact] Resend error:", error)
      return NextResponse.json({ error: "No se pudo enviar el mensaje." }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("[api/contact] unexpected error:", error)
    return NextResponse.json({ error: "No se pudo enviar el mensaje." }, { status: 500 })
  }
}
