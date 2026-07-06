"use client"

import { useState, useEffect, useRef } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Normativa, NormativaCategory } from "@/lib/supabase/types"
import {
  Plus, Pencil, Trash2, X, Check, Upload, Link2,
  Loader2, FileText, ExternalLink, Eye, EyeOff,
} from "lucide-react"

type FormState = {
  title: string
  description: string
  category_id: string
  type: "pdf" | "link" | "doc"
  url: string
  year: string
  tags: string
  published: boolean
}

const empty: FormState = {
  title: "", description: "", category_id: "", type: "pdf",
  url: "", year: new Date().getFullYear().toString(), tags: "", published: true,
}

export function AdminNormativaManager() {
  const [items, setItems] = useState<Normativa[]>([])
  const [categories, setCategories] = useState<NormativaCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<FormState>(empty)
  const [saving, setSaving] = useState(false)
  const [uploadMode, setUploadMode] = useState<"url" | "file">("url")
  const [uploading, setUploading] = useState(false)
  const [uploadedFileName, setUploadedFileName] = useState("")
  const [error, setError] = useState("")
  const fileRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()

  useEffect(() => { load() }, [])

  async function load() {
    const [{ data: norm }, { data: cats }] = await Promise.all([
      supabase
        .from("normativa")
        .select("*, normativa_categories(id,name,slug)")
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
    
    setItems(norm ?? [])
    setCategories(cats ?? [])
    setLoading(false)
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError("")
    try {
      const fd = new FormData()
      fd.append("file", file)
      fd.append("folder", "normativa")
      const res = await fetch("/api/upload", { method: "POST", body: fd })
      if (!res.ok) throw new Error()
      const { url, name } = await res.json()
      setForm((f) => ({ ...f, url }))
      setUploadedFileName(name)
    } catch {
      setError("No se pudo subir el archivo. Intentá de nuevo.")
    } finally {
      setUploading(false)
    }
  }

  async function handleSave() {
    if (!form.title.trim() || !form.url.trim()) {
      setError("El título y la URL/archivo son obligatorios.")
      return
    }
    setSaving(true)
    setError("")
    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      category_id: form.category_id || null,
      type: form.type,
      url: form.url.trim(),
      year: form.year ? parseInt(form.year) : null,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      published: form.published,
    }
    if (editing) {
      await supabase.from("normativa").update(payload).eq("id", editing)
    } else {
      await supabase.from("normativa").insert(payload)
    }
    setSaving(false)
    closeForm()
    load()
  }

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar este documento?")) return
    await supabase.from("normativa").delete().eq("id", id)
    load()
  }

  async function togglePublished(item: Normativa) {
    await supabase.from("normativa").update({ published: !item.published }).eq("id", item.id)
    load()
  }

  function openEdit(item: Normativa) {
    setEditing(item.id)
    setForm({
      title: item.title,
      description: item.description ?? "",
      category_id: item.category_id ?? "",
      type: item.type,
      url: item.url,
      year: item.year?.toString() ?? "",
      tags: item.tags?.join(", ") ?? "",
      published: item.published,
    })
    setUploadedFileName("")
    setUploadMode("url")
    setError("")
    setShowForm(true)
  }

  function openNew() {
    setEditing(null)
    setForm(empty)
    setUploadedFileName("")
    setUploadMode("url")
    setError("")
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditing(null)
    setForm(empty)
    setUploadedFileName("")
    setError("")
  }

  const typeIcon = (type: string) => {
    if (type === "pdf") return <FileText className="w-4 h-4 text-accent" />
    if (type === "link") return <Link2 className="w-4 h-4 text-primary" />
    return <FileText className="w-4 h-4 text-muted-foreground" />
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-medium text-foreground">Normativa</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {items.length} documento{items.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 text-sm hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Nuevo documento
        </button>
      </div>

      {/* Inline form */}
      {showForm && (
        <div className="bg-card border border-border p-6 mb-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">{editing ? "Editar documento" : "Nuevo documento"}</h3>
            <button onClick={closeForm} className="text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
          </div>

          {error && (
            <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 border border-destructive/20">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Título *</label>
              <input
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                placeholder="Ej: Código Urbanístico CABA — Texto Ordenado"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Descripción</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                rows={2}
                className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent resize-none"
                placeholder="Descripción breve del documento..."
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Categoría</label>
              <select
                value={form.category_id}
                onChange={(e) => setForm((f) => ({ ...f, category_id: e.target.value }))}
                className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              >
                <option value="">Sin categoría</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Tipo</label>
              <select
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as FormState["type"] }))}
                className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              >
                <option value="pdf">PDF</option>
                <option value="link">Enlace externo</option>
                <option value="doc">Documento</option>
              </select>
            </div>

            {/* File / URL toggle */}
            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs uppercase tracking-wide text-muted-foreground">
                  Archivo / URL *
                </label>
                <div className="flex text-xs overflow-hidden border border-border">
                  <button
                    onClick={() => setUploadMode("url")}
                    className={`px-3 py-1.5 transition-colors ${uploadMode === "url" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground bg-background"}`}
                  >
                    URL
                  </button>
                  <button
                    onClick={() => setUploadMode("file")}
                    className={`px-3 py-1.5 flex items-center gap-1.5 transition-colors ${uploadMode === "file" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground bg-background"}`}
                  >
                    <Upload className="w-3 h-3" /> Subir archivo
                  </button>
                </div>
              </div>

              {uploadMode === "url" ? (
                <input
                  value={form.url}
                  onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="https://..."
                />
              ) : (
                <div>
                  <input
                    ref={fileRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                  {form.url && uploadedFileName ? (
                    <div className="flex items-center gap-3 px-3 py-2.5 border border-accent bg-accent/5">
                      <FileText className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-sm flex-1 truncate">{uploadedFileName}</span>
                      <button
                        onClick={() => { setForm((f) => ({ ...f, url: "" })); setUploadedFileName("") }}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => fileRef.current?.click()}
                      disabled={uploading}
                      className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-border hover:border-accent px-4 py-5 text-sm text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                    >
                      {uploading
                        ? <Loader2 className="w-4 h-4 animate-spin" />
                        : <Upload className="w-4 h-4" />}
                      {uploading ? "Subiendo..." : "Hacer click para seleccionar un PDF o DOC"}
                    </button>
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Año</label>
              <input
                value={form.year}
                onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                type="number" min="1990" max="2099"
                className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">
                Tags <span className="normal-case text-muted-foreground/60">(separados por coma)</span>
              </label>
              <input
                value={form.tags}
                onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
                className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                placeholder="urbanístico, CABA, 2024"
              />
            </div>

            <div className="md:col-span-2 flex items-center gap-3">
              <button
                onClick={() => setForm((f) => ({ ...f, published: !f.published }))}
                className={`relative w-10 h-5 rounded-full transition-colors shrink-0 ${form.published ? "bg-accent" : "bg-border"}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${form.published ? "translate-x-5" : ""}`} />
              </button>
              <span className="text-sm">{form.published ? "Publicado" : "Borrador"}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-border">
            <button
              onClick={handleSave}
              disabled={saving || uploading}
              className="flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 text-sm hover:bg-accent/90 disabled:opacity-50 transition-colors"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              {saving ? "Guardando..." : editing ? "Guardar cambios" : "Crear documento"}
            </button>
            <button
              onClick={closeForm}
              className="px-5 py-2.5 text-sm border border-border hover:bg-secondary transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => <div key={i} className="h-16 bg-muted animate-pulse" />)}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border">
          <FileText className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No hay documentos. Creá el primero.</p>
        </div>
      ) : (
        <div className="divide-y divide-border border border-border">
          {items.map((item) => {
            const cat = (item as Normativa & { normativa_categories?: NormativaCategory }).normativa_categories
            return (
              <div key={item.id} className="flex items-start gap-3 p-4 hover:bg-secondary/30 transition-colors">
                <div className="mt-0.5 shrink-0 w-8 h-8 bg-secondary flex items-center justify-center">
                  {typeIcon(item.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    {!item.published && (
                      <span className="shrink-0 text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 uppercase tracking-wide">
                        Borrador
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    {cat && <span className="text-[10px] text-muted-foreground">{cat.name}</span>}
                    {item.year && <span className="text-[10px] text-muted-foreground">{item.year}</span>}
                    <span className="text-[10px] uppercase text-accent bg-accent/10 px-1.5 py-0.5">{item.type}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <a
                    href={item.url} target="_blank" rel="noopener noreferrer"
                    className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => togglePublished(item)}
                    className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                    title={item.published ? "Ocultar" : "Publicar"}
                  >
                    {item.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => openEdit(item)}
                    className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
