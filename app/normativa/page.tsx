"use client"

import { useState, useEffect, useMemo } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Normativa, NormativaCategory } from "@/lib/supabase/types"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Search, FileText, Link2, File, X, ExternalLink, Download } from "lucide-react"
import Link from "next/link"

export default function NormativaPage() {
  const [normativa, setNormativa] = useState<Normativa[]>([])
  const [categories, setCategories] = useState<NormativaCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")

  useEffect(() => {
    const supabase = createClient()
    async function load() {
      const [{ data: norm }, { data: cats }] = await Promise.all([
        supabase
          .from("normativa")
          .select("*, normativa_categories(id, name, slug)")
          .eq("published", true)
          .order("created_at", { ascending: false }),
        supabase.from("normativa_categories").select("*"),
      ])
      
      // Reorder categories: Código Urbanístico, Código de Edificación, Planillas, Varios
      const categoryOrder = ["Codigo Urbanistico", "Codigo de Edificacion", "Planillas", "Varios"]
      if (cats) {
        cats.sort((a, b) => {
          const aIndex = categoryOrder.findIndex(name => a.name.includes(name.replace("ó", "o").replace("á", "a")))
          const bIndex = categoryOrder.findIndex(name => b.name.includes(name.replace("ó", "o").replace("á", "a")))
          if (aIndex === -1) return 1
          if (bIndex === -1) return -1
          return aIndex - bIndex
        })
      }
      setNormativa(norm ?? [])
      setCategories(cats ?? [])
      setLoading(false)
    }
    load()
  }, [])

  const years = useMemo(() => {
    const ys = [...new Set(normativa.map((n) => n.year).filter(Boolean))] as number[]
    return ys.sort((a, b) => b - a)
  }, [normativa])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return normativa.filter((n) => {
      const matchSearch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        (n.description ?? "").toLowerCase().includes(q) ||
        n.tags?.some((t) => t.toLowerCase().includes(q))
      const matchCat = selectedCategory === "all" || n.category_id === selectedCategory
      const matchType = selectedType === "all" || n.type === selectedType
      const matchYear = selectedYear === "all" || String(n.year) === selectedYear
      return matchSearch && matchCat && matchType && matchYear
    })
  }, [normativa, search, selectedCategory, selectedType, selectedYear])

  const hasFilters = search || selectedCategory !== "all" || selectedType !== "all" || selectedYear !== "all"

  const clearFilters = () => {
    setSearch("")
    setSelectedCategory("all")
    setSelectedType("all")
    setSelectedYear("all")
  }

  const typeIcon = (type: string) => {
    if (type === "pdf") return <FileText className="w-5 h-5 text-accent" />
    if (type === "link") return <Link2 className="w-5 h-5 text-primary" />
    return <File className="w-5 h-5 text-muted-foreground" />
  }

  return (
    <>
      <Navigation />
      <main id="main-content" className="pt-28 pb-24 min-h-screen bg-background">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3 font-medium">Recursos</p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4 text-balance">
              Normativa esencial
            </h1>
            <p className="text-muted-foreground max-w-xl leading-relaxed">
              Una selección curada de los documentos más relevantes para el desarrollo inmobiliario en Buenos Aires. No incluye la totalidad del marco normativo vigente.
            </p>
          </div>

          {/* Search + Filters */}
          <div className="bg-card border border-border p-5 mb-10 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar por título, descripción o etiqueta..."
                aria-label="Buscar documentos de normativa"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-sm border border-border bg-background text-foreground px-3 py-2 focus:outline-none focus:ring-1 focus:ring-accent"
              >
                <option value="all">Todas las categorías</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="text-sm border border-border bg-background text-foreground px-3 py-2 focus:outline-none focus:ring-1 focus:ring-accent"
              >
                <option value="all">Todos los tipos</option>
                <option value="pdf">PDF</option>
                <option value="link">Enlace</option>
              </select>
              {years.length > 0 && (
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="text-sm border border-border bg-background text-foreground px-3 py-2 focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option value="all">Todos los años</option>
                  {years.map((y) => (
                    <option key={y} value={String(y)}>{y}</option>
                  ))}
                </select>
              )}
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-2 border border-border"
                >
                  <X className="w-3 h-3" /> Limpiar filtros
                </button>
              )}
              <span className="ml-auto text-xs text-muted-foreground">
                {loading ? "Cargando..." : `${filtered.length} resultado${filtered.length !== 1 ? "s" : ""}`}
              </span>
            </div>
          </div>

          {/* Results */}
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-20 bg-muted animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24 border border-border">
              <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-foreground font-medium mb-1">Sin resultados</p>
              <p className="text-sm text-muted-foreground mb-4">Probá con otros términos o quitá algún filtro.</p>
              {hasFilters && (
                <button onClick={clearFilters} className="text-sm text-accent hover:underline">
                  Limpiar filtros
                </button>
              )}
              {!hasFilters && (
                <p className="text-sm text-muted-foreground mt-2">Aún no hay documentos publicados.</p>
              )}
            </div>
          ) : (
            <div className="divide-y divide-border border border-border">
              {filtered.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 hover:bg-secondary/50 transition-colors group"
                >
                  <div className="mt-0.5 shrink-0 w-9 h-9 bg-secondary flex items-center justify-center">
                    {typeIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors leading-snug">
                      {item.title}
                    </p>
                    {item.description && (
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">{item.description}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      {(item as Normativa & { normativa_categories?: NormativaCategory }).normativa_categories && (
                        <span className="text-[10px] uppercase tracking-wide bg-muted px-2 py-0.5 text-muted-foreground">
                          {(item as Normativa & { normativa_categories?: NormativaCategory }).normativa_categories!.name}
                        </span>
                      )}
                      <span className="text-[10px] uppercase tracking-wide bg-accent/10 text-accent px-2 py-0.5">
                        {item.type.toUpperCase()}
                      </span>
                      {item.year && <span className="text-[10px] text-muted-foreground">{item.year}</span>}
                      {item.tags?.map((tag) => (
                        <span key={tag} className="text-[10px] text-muted-foreground border border-border px-1.5 py-0.5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 mt-0.5">
                    {item.type === "pdf" || item.type === "doc" ? (
                      <Download className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                    ) : (
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                    )}
                  </div>
                </a>
              ))}
            </div>
          )}

          {/* CTA */}
          {!loading && (
            <div className="mt-16 bg-secondary border border-border p-8">
              <p className="font-serif text-xl mb-2">¿No encontrás lo que buscás?</p>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Esta selección incluye los documentos más consultados. Si necesitás normativa específica o tenés dudas sobre su interpretación, podemos ayudarte.
              </p>
              <Link
                href="/#contacto"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 text-sm hover:bg-accent/90 transition-colors"
              >
                Contactanos
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
