"use client"

import { useEffect, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { Instagram, Save, Loader2 } from "lucide-react"
import { toast } from "sonner"

export function AdminNovedadesManager() {
  const [profile, setProfile] = useState("")
  const [enabled, setEnabled] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  useEffect(() => {
    supabase
      .from("site_settings")
      .select("key, value")
      .in("key", ["novedades_enabled", "instagram_profile"])
      .then(({ data }) => {
        const map = Object.fromEntries((data ?? []).map((r) => [r.key, r.value]))
        setProfile((map.instagram_profile ?? "").replace(/^@/, ""))
        setEnabled(map.novedades_enabled === "true")
        setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleSave() {
    setSaving(true)
    const cleanProfile = profile.trim().replace(/^@/, "")
    const { error } = await supabase.from("site_settings").upsert(
      [
        { key: "instagram_profile", value: cleanProfile, updated_at: new Date().toISOString() },
        { key: "novedades_enabled", value: enabled ? "true" : "false", updated_at: new Date().toISOString() },
      ],
      { onConflict: "key" }
    )
    setSaving(false)
    if (error) {
      toast.error("Error al guardar la configuración")
      return
    }
    setProfile(cleanProfile)
    toast.success("Configuración guardada")
  }

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground">Cargando...</div>
  }

  const cleanProfile = profile.trim().replace(/^@/, "")

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Novedades de Instagram</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Configurá el perfil de Instagram y activá la sección &quot;Últimas actualizaciones&quot; en
          la página de inicio. Mientras esté desactivada o sin perfil cargado, la sección permanece oculta.
        </p>
      </div>

      <div className="border border-border bg-card p-5 space-y-5">
        <div>
          <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
            Usuario de Instagram
          </label>
          <div className="flex items-center gap-2 bg-background border border-border px-3">
            <Instagram className="w-4 h-4 text-muted-foreground shrink-0" />
            <span className="text-sm text-muted-foreground">@</span>
            <input
              type="text"
              value={cleanProfile}
              onChange={(e) => setProfile(e.target.value)}
              placeholder="areteproyectos"
              className="w-full bg-transparent py-2 text-sm focus:outline-none"
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1.5">
            Ingresá solo el nombre de usuario, sin la URL completa.
          </p>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <input
            type="checkbox"
            id="novedades_enabled"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="w-4 h-4"
          />
          <label htmlFor="novedades_enabled" className="text-sm">
            Mostrar la sección &quot;Últimas actualizaciones&quot; en la página de inicio
          </label>
        </div>

        {enabled && !cleanProfile && (
          <p className="text-xs text-yellow-600">
            Cargá un usuario de Instagram para que la sección pueda mostrarse.
          </p>
        )}

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Guardar
          </button>
        </div>
      </div>

      {/* Live preview */}
      {enabled && cleanProfile && (
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
            Vista previa del embed
          </p>
          <div className="border border-border bg-card overflow-hidden">
            <iframe
              title={`Instagram de @${cleanProfile}`}
              src={`https://www.instagram.com/${cleanProfile}/embed`}
              className="w-full h-[480px]"
              loading="lazy"
              scrolling="no"
              frameBorder={0}
            />
          </div>
        </div>
      )}
    </div>
  )
}
