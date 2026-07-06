"use client"

import { useState, useEffect, useRef } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Article, ArticleCategory } from "@/lib/supabase/types"
import {
  Plus, Pencil, Trash2, X, Check, Upload, Loader2, FileText,
  Eye, EyeOff, Star, ArrowLeft, Paperclip, Image as ImageIcon,
  Bold, Italic, Heading2, List, Link2,
} from "lucide-react"

type FormState = {
  title: string
  subtitle: string
  slug: string
  excerpt: string
  content: string
  category_id: string
  author_name: string
  author_role: string
  featured_image: string
  attachment_url: string
  attachment_name: string
  published: boolean
  featured: boolean
}

const empty: FormState = {
  title: "", subtitle: "", slug: "", excerpt: "", content: "",
  category_id: "", author_name: "", author_role: "",
  featured_image: "", attachment_url: "", attachment_name: "",
  published: false, featured: false,
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim()
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("es-AR", { year: "numeric", month: "short", day: "numeric" })
}

export function AdminArticulosManager() {
  const [articles, setArticles] = useState<(Article & { article_categories?: ArticleCategory })[]>([])
  const [categories, setCategories] = useState<ArticleCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [editorOpen, setEditorOpen] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(empty)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState<"image" | "attachment" | null>(null)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState<"content" | "meta" | "files">("content")
  const imageRef = useRef<HTMLInputElement>(null)
  const attachRef = useRef<HTMLInputElement>(null)
  const contentRef = useRef<HTMLTextAreaElement>(null)
  const supabase = createClient()

  useEffect(() => { load() }, [])

  async function load() {
    const [{ data: arts }, { data: cats }] = await Promise.all([
      supabase
        .from("articles")
        .select("*, article_categories(id,name,slug)")
        .order("created_at", { ascending: false }),
      supabase.from("article_categories").select("*").order("sort_order"),
    ])
    setArticles(arts ?? [])
    setCategories(cats ?? [])
    setLoading(false)
  }

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => {
      const next = { ...f, [key]: value }
      if (key === "title" && !editing) next.slug = slugify(value as string)
      return next
    })
  }

  async function handleUpload(type: "image" | "attachment", file: File) {
    setUploading(type)
    setError("")
    try {
      const fd = new FormData()
      fd.append("file", file)
      fd.append("folder", type === "image" ? "articulos/images" : "articulos/attachments")
      const res = await fetch("/api/upload", { method: "POST", body: fd })
      if (!res.ok) throw new Error()
      const { url, name } = await res.json()
      if (type === "image") setField("featured_image", url)
      else { setField("attachment_url", url); setField("attachment_name", name) }
    } catch {
      setError("Error al subir el archivo. Intentá de nuevo.")
    } finally {
      setUploading(null)
    }
  }

  function insertMarkdown(before: string, after = "") {
    const ta = contentRef.current
    if (!ta) return
    const start = ta.selectionStart
    const end = ta.selectionEnd
    const selected = form.content.substring(start, end)
    const newContent =
      form.content.substring(0, start) + before + selected + after + form.content.substring(end)
    setField("content", newContent)
    setTimeout(() => {
      ta.focus()
      ta.setSelectionRange(start + before.length, start + before.length + selected.length)
    }, 0)
  }

  async function handleSave() {
    if (!form.title.trim()) { setError("El título es obligatorio."); return }
    if (!form.slug.trim()) { setError("El slug es obligatorio."); return }
    setSaving(true)
    setError("")
    const payload = {
      title: form.title.trim(),
      subtitle: form.subtitle.trim() || null,
      slug: form.slug.trim(),
      excerpt: form.excerpt.trim() || null,
      content: form.content.trim() || null,
      category_id: form.category_id || null,
      author_name: form.author_name.trim() || "Equipo ARETÉ",
      author_role: form.author_role.trim() || null,
      featured_image: form.featured_image || null,
      attachment_url: form.attachment_url || null,
      attachment_name: form.attachment_name || null,
      published: form.published,
      featured: form.featured,
    }
    const { error: dbError } = editing
      ? await supabase.from("articles").update(payload).eq("id", editing)
      : await supabase.from("articles").insert(payload)

    if (dbError) {
      setError(dbError.message.includes("slug") ? "Ya existe un artículo con ese slug." : dbError.message)
      setSaving(false)
      return
    }
    setSaving(false)
    closeEditor()
    load()
  }

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar este artículo? Esta acción no se puede deshacer.")) return
    await supabase.from("articles").delete().eq("id", id)
    load()
  }

  async function toggleField(id: string, field: "published" | "featured", current: boolean) {
    await supabase.from("articles").update({ [field]: !current }).eq("id", id)
    load()
  }

  function openNew() {
    setEditing(null)
    setForm(empty)
    setError("")
    setActiveTab("content")
    setEditorOpen(true)
  }

  function openEdit(article: Article) {
    setEditing(article.id)
    setForm({
      title: article.title,
      subtitle: article.subtitle ?? "",
      slug: article.slug,
      excerpt: article.excerpt ?? "",
      content: article.content ?? "",
      category_id: article.category_id ?? "",
      author_name: article.author_name,
      author_role: article.author_role ?? "",
      featured_image: article.featured_image ?? "",
      attachment_url: article.attachment_url ?? "",
      attachment_name: article.attachment_name ?? "",
      published: article.published,
      featured: article.featured,
    })
    setError("")
    setActiveTab("content")
    setEditorOpen(true)
  }

  function closeEditor() {
    setEditorOpen(false)
    setEditing(null)
    setForm(empty)
    setError("")
  }

  // ── Full-screen editor ──────────────────────────────────────────────────────
  if (editorOpen) {
    return (
      <div className="fixed inset-0 bg-background z-50 flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-card shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={closeEditor}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Volver
            </button>
            <span className="text-border select-none">|</span>
            <h2 className="text-sm font-medium">{editing ? "Editar artículo" : "Nuevo artículo"}</h2>
          </div>

          <div className="flex items-center gap-2">
            {error && (
              <p className="text-xs text-destructive max-w-xs truncate hidden sm:block">{error}</p>
            )}
            <button
              onClick={() => setField("published", !form.published)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs border transition-colors ${
                form.published
                  ? "border-accent text-accent bg-accent/10"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {form.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              {form.published ? "Publicado" : "Borrador"}
            </button>
            <button
              onClick={() => setField("featured", !form.featured)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs border transition-colors ${
                form.featured
                  ? "border-yellow-400 text-yellow-600 bg-yellow-50"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <Star className="w-3 h-3" /> Destacado
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 text-sm hover:bg-accent/90 disabled:opacity-50 transition-colors"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
              {saving ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex border-b border-border bg-card px-6 shrink-0">
          {(["content", "meta", "files"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-xs uppercase tracking-wide transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "content" ? "Contenido" : tab === "meta" ? "Metadatos" : "Archivos"}
            </button>
          ))}
        </div>

        {/* Editor body */}
        <div className="flex-1 overflow-auto">
          {/* ── CONTENT ── */}
          {activeTab === "content" && (
            <div className="max-w-4xl mx-auto px-6 py-8 space-y-5">
              <input
                value={form.title}
                onChange={(e) => setField("title", e.target.value)}
                placeholder="Título del artículo"
                className="w-full text-3xl font-serif bg-transparent border-0 border-b border-border py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent"
              />
              <input
                value={form.subtitle}
                onChange={(e) => setField("subtitle", e.target.value)}
                placeholder="Subtítulo (opcional)"
                className="w-full text-lg bg-transparent border-0 border-b border-border py-2 text-muted-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-accent"
              />
              <textarea
                value={form.excerpt}
                onChange={(e) => setField("excerpt", e.target.value)}
                placeholder="Bajada / resumen del artículo (se muestra en el listado)..."
                rows={2}
                className="w-full px-0 py-2 bg-transparent border-0 border-b border-border text-muted-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-accent resize-none text-base"
              />

              {/* Markdown toolbar */}
              <div className="flex items-center gap-1 pb-2 border-b border-border">
                <span className="text-xs text-muted-foreground mr-2 select-none">Markdown</span>
                <button
                  onClick={() => insertMarkdown("**", "**")}
                  className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                  title="Negrita"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => insertMarkdown("*", "*")}
                  className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                  title="Itálica"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => insertMarkdown("\n## ", "")}
                  className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                  title="Encabezado H2"
                >
                  <Heading2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => insertMarkdown("\n- ", "")}
                  className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                  title="Lista"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => insertMarkdown("[", "](url)")}
                  className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                  title="Enlace"
                >
                  <Link2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <textarea
                ref={contentRef}
                value={form.content}
                onChange={(e) => setField("content", e.target.value)}
                placeholder={`Escribí el contenido del artículo en Markdown...\n\n## Ejemplo de sección\n\nPárrafo de contenido...`}
                className="w-full min-h-[480px] bg-transparent text-foreground placeholder:text-muted-foreground/25 focus:outline-none resize-none font-mono text-sm leading-relaxed"
              />
            </div>
          )}

          {/* ── META ── */}
          {activeTab === "meta" && (
            <div className="max-w-2xl mx-auto px-6 py-8 space-y-5">
              {error && (
                <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 border border-destructive/20">
                  {error}
                </p>
              )}
              <div>
                <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Slug (URL) *</label>
                <input
                  value={form.slug}
                  onChange={(e) => setField("slug", e.target.value)}
                  className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent font-mono"
                  placeholder="mi-articulo"
                />
                <p className="text-xs text-muted-foreground mt-1">/articulos/{form.slug || "..."}</p>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Categoría</label>
                <select
                  value={form.category_id}
                  onChange={(e) => setField("category_id", e.target.value)}
                  className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option value="">Sin categoría</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Autor</label>
                <input
                  value={form.author_name}
                  onChange={(e) => setField("author_name", e.target.value)}
                  className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="Equipo ARETÉ"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Rol del autor</label>
                <input
                  value={form.author_role}
                  onChange={(e) => setField("author_role", e.target.value)}
                  className="w-full px-3 py-2.5 border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="Ej: Arquitecto CABA"
                />
              </div>
            </div>
          )}

          {/* ── FILES ── */}
          {activeTab === "files" && (
            <div className="max-w-2xl mx-auto px-6 py-8 space-y-10">
              {/* Featured image */}
              <div>
                <label className="text-xs uppercase tracking-wide text-muted-foreground mb-3 block">Imagen destacada</label>
                <input
                  ref={imageRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleUpload("image", e.target.files[0])}
                />
                {form.featured_image ? (
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={form.featured_image}
                      alt="Imagen destacada"
                      className="w-full aspect-[16/9] object-cover"
                    />
                    <div className="absolute top-2 right-2 flex gap-1.5">
                      <button
                        onClick={() => imageRef.current?.click()}
                        className="bg-card border border-border px-2 py-1 text-xs hover:bg-secondary transition-colors"
                      >
                        Cambiar
                      </button>
                      <button
                        onClick={() => setField("featured_image", "")}
                        className="bg-card border border-border p-1 hover:bg-secondary transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => imageRef.current?.click()}
                    disabled={uploading === "image"}
                    className="w-full flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border hover:border-accent aspect-[16/9] text-sm text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                  >
                    {uploading === "image"
                      ? <Loader2 className="w-6 h-6 animate-spin" />
                      : <ImageIcon className="w-6 h-6" />}
                    <span>{uploading === "image" ? "Subiendo..." : "Subir imagen destacada"}</span>
                    <span className="text-xs opacity-60">JPG, PNG, WEBP</span>
                  </button>
                )}
                <div className="mt-3">
                  <label className="text-xs text-muted-foreground mb-1 block">O pegar URL de imagen</label>
                  <input
                    value={form.featured_image}
                    onChange={(e) => setField("featured_image", e.target.value)}
                    className="w-full px-3 py-2 border border-border bg-background text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="https://..."
                  />
                </div>
              </div>

              {/* Attachment */}
              <div>
                <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1 block">Archivo adjunto</label>
                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                  Un PDF, documento o planilla que el lector podrá descargar desde el artículo.
                </p>
                <input
                  ref={attachRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleUpload("attachment", e.target.files[0])}
                />
                {form.attachment_url ? (
                  <div className="flex items-center gap-3 p-4 border border-accent bg-accent/5">
                    <Paperclip className="w-5 h-5 text-accent shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{form.attachment_name || "Archivo adjunto"}</p>
                      <p className="text-xs text-muted-foreground truncate">{form.attachment_url}</p>
                    </div>
                    <button
                      onClick={() => { setField("attachment_url", ""); setField("attachment_name", "") }}
                      className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => attachRef.current?.click()}
                    disabled={uploading === "attachment"}
                    className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-border hover:border-accent px-4 py-6 text-sm text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                  >
                    {uploading === "attachment"
                      ? <Loader2 className="w-4 h-4 animate-spin" />
                      : <Upload className="w-4 h-4" />}
                    {uploading === "attachment" ? "Subiendo..." : "Subir adjunto (PDF, DOC, XLS)"}
                  </button>
                )}
                {!form.attachment_url && (
                  <div className="mt-3">
                    <label className="text-xs text-muted-foreground mb-1 block">O pegar URL de archivo</label>
                    <input
                      value={form.attachment_url}
                      onChange={(e) => setField("attachment_url", e.target.value)}
                      className="w-full px-3 py-2 border border-border bg-background text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                      placeholder="https://..."
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── Article list ─────────────────────────────────────────────────────────────
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-medium text-foreground">Artículos</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {articles.length} artículo{articles.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 text-sm hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Nuevo artículo
        </button>
      </div>

      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => <div key={i} className="h-16 bg-muted animate-pulse" />)}
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border">
          <FileText className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No hay artículos. Creá el primero.</p>
        </div>
      ) : (
        <div className="divide-y divide-border border border-border">
          {articles.map((article) => (
            <div key={article.id} className="flex items-start gap-3 p-4 hover:bg-secondary/30 transition-colors">
              {/* Thumbnail */}
              <div className="w-12 h-12 shrink-0 bg-secondary overflow-hidden">
                {article.featured_image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={article.featured_image} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-medium truncate">{article.title}</p>
                  {!article.published && (
                    <span className="text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 uppercase tracking-wide shrink-0">
                      Borrador
                    </span>
                  )}
                  {article.featured && (
                    <span className="text-[10px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 uppercase tracking-wide shrink-0">
                      Destacado
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  {article.article_categories && (
                    <span className="text-[10px] text-muted-foreground">{article.article_categories.name}</span>
                  )}
                  {article.attachment_url && (
                    <Paperclip className="w-3 h-3 text-muted-foreground" />
                  )}
                  <time className="text-[10px] text-muted-foreground">{formatDate(article.created_at)}</time>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => toggleField(article.id, "featured", article.featured)}
                  className={`p-1.5 transition-colors ${article.featured ? "text-yellow-500" : "text-muted-foreground hover:text-yellow-500"}`}
                  title="Marcar como destacado"
                >
                  <Star className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => toggleField(article.id, "published", article.published)}
                  className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                  title={article.published ? "Despublicar" : "Publicar"}
                >
                  {article.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => openEdit(article)}
                  className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(article.id)}
                  className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
