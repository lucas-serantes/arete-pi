"use client"

import { useEffect, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { ArrowUpRight, Instagram } from "lucide-react"

export function NovedadesSection() {
  const [enabled, setEnabled] = useState(false)
  const [profile, setProfile] = useState("")
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
    supabase
      .from("site_settings")
      .select("key, value")
      .in("key", ["novedades_enabled", "instagram_profile"])
      .then(({ data }) => {
        const map = Object.fromEntries((data ?? []).map((r) => [r.key, r.value]))
        setEnabled(map.novedades_enabled === "true")
        setProfile((map.instagram_profile ?? "").trim().replace(/^@/, ""))
        setLoaded(true)
      })
  }, [])

  // Hidden until enabled from admin and an Instagram profile is set.
  if (!loaded || !enabled || !profile) return null

  const profileUrl = `https://www.instagram.com/${profile}/`

  return (
    <section className="px-6 lg:px-12 py-24 lg:py-32 bg-secondary">
      <div className="max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-accent mb-3">
              Novedades
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground text-balance">
              Ultimas actualizaciones
            </h2>
          </div>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-foreground transition-colors"
          >
            <Instagram className="w-4 h-4" />
            Seguinos en Instagram
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        {/* Official Instagram embed of the latest posts */}
        <div className="bg-card border border-border overflow-hidden">
          <iframe
            title={`Instagram de @${profile}`}
            src={`https://www.instagram.com/${profile}/embed`}
            className="w-full h-[640px]"
            loading="lazy"
            scrolling="no"
            frameBorder={0}
          />
        </div>
      </div>
    </section>
  )
}
