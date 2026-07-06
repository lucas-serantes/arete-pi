"use server"

import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

export async function signIn(formData: FormData): Promise<{ error: string | null }> {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) {
    return { error: "Email y contraseña son obligatorios" }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    console.log("[action:signIn] error:", error.message)
    return { error: "Credenciales invalidas" }
  }

  console.log("[action:signIn] success for:", email)
  redirect("/admin")
}

export async function signOut(): Promise<void> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  console.log("[action:signOut] user signed out")
  redirect("/admin/login")
}
