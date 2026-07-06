"use client"

import { useState, useEffect } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { Plus, Pencil, Trash2, Save, X, GripVertical, Eye, EyeOff, Loader2, FileText, Paperclip } from "lucide-react"
import { toast } from "sonner"

type FAQAttachment = {
  name: string
  url: string
}

type FAQ = {
  id: string
  category: string
  question: string
  answer: string
  sort_order: number
  published: boolean
  attachments: FAQAttachment[]
}

const CATEGORIES = ["Tramitaciones", "Temas de Obra", "Del Proyecto", "General"]

export function AdminFAQManager() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<FAQ | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [filterCategory, setFilterCategory] = useState("all")
  const [uploading, setUploading] = useState(false)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data } = await supabase
      .from("faqs")
      .select("*")
      .order("sort_order")
    const normalized = (data ?? []).map((f) => ({
      ...f,
      attachments: Array.isArray(f.attachments) ? f.attachments : [],
    })) as FAQ[]
    setFaqs(normalized)
    setLoading(false)
  }

  function handleNew() {
    setEditing({
      id: "",
      category: "General",
      question: "",
      answer: "",
      sort_order: faqs.length + 1,
      published: true,
      attachments: [],
    })
    setIsNew(true)
  }

  function handleEdit(faq: FAQ) {
    setEditing({ ...faq })
    setIsNew(false)
  }

  async function handleSave() {
    if (!editing) return
    if (!editing.question.trim() || !editing.answer.trim()) {
      toast.error("Pregunta y respuesta son requeridas")
      return
    }

    if (isNew) {
      const { error } = await supabase.from("faqs").insert({
        category: editing.category,
        question: editing.question,
        answer: editing.answer,
        sort_order: editing.sort_order,
        published: editing.published,
        attachments: editing.attachments,
      })
      if (error) {
        toast.error("Error al crear pregunta")
        return
      }
      toast.success("Pregunta creada")
    } else {
      const { error } = await supabase
        .from("faqs")
        .update({
          category: editing.category,
          question: editing.question,
          answer: editing.answer,
          sort_order: editing.sort_order,
          published: editing.published,
          attachments: editing.attachments,
        })
        .eq("id", editing.id)
      if (error) {
        toast.error("Error al actualizar")
        return
      }
      toast.success("Pregunta actualizada")
    }

    setEditing(null)
    setIsNew(false)
    load()
  }

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar esta pregunta?")) return
    const { error } = await supabase.from("faqs").delete().eq("id", id)
    if (error) {
      toast.error("Error al eliminar")
      return
    }
    toast.success("Pregunta eliminada")
    load()
  }

  async function togglePublished(faq: FAQ) {
    const { error } = await supabase
      .from("faqs")
      .update({ published: !faq.published })
      .eq("id", faq.id)
    if (error) {
      toast.error("Error al cambiar estado")
      return
    }
    load()
  }

  async function handleAttachmentUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file || !editing) return

    if (file.size > 15 * 1024 * 1024) {
      toast.error("El archivo no puede superar 15MB")
      return
    }

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("folder", "faqs")
      const res = await fetch("/api/upload", { method: "POST", body: formData })
      if (!res.ok) {
        toast.error("Error al subir el archivo")
        return
      }
      const { url, name } = await res.json()
      setEditing({
        ...editing,
        attachments: [...editing.attachments, { name, url }],
      })
      toast.success("Archivo agregado")
    } catch {
      toast.error("Error inesperado al subir el archivo")
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  function removeAttachment(index: number) {
    if (!editing) return
    setEditing({
      ...editing,
      attachments: editing.attachments.filter((_, i) => i !== index),
    })
  }

  function renameAttachment(index: number, name: string) {
    if (!editing) return
    setEditing({
      ...editing,
      attachments: editing.attachments.map((a, i) => (i === index ? { ...a, name } : a)),
    })
  }

  const filtered = filterCategory === "all" 
    ? faqs 
    : faqs.filter((f) => f.category === filterCategory)

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground">Cargando...</div>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Preguntas Frecuentes</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {faqs.length} preguntas en total
          </p>
        </div>
        <button
          onClick={handleNew}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nueva pregunta
        </button>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilterCategory("all")}
          className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-colors ${
            filterCategory === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          Todas
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-colors ${
              filterCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-semibold">
                {isNew ? "Nueva pregunta" : "Editar pregunta"}
              </h3>
              <button onClick={() => setEditing(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Categoría
                </label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full bg-background border border-border px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Pregunta
                </label>
                <input
                  type="text"
                  value={editing.question}
                  onChange={(e) => setEditing({ ...editing, question: e.target.value })}
                  className="w-full bg-background border border-border px-3 py-2 text-sm"
                  placeholder="¿Cuál es la pregunta?"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Respuesta (soporta HTML para links)
                </label>
                <textarea
                  value={editing.answer}
                  onChange={(e) => setEditing({ ...editing, answer: e.target.value })}
                  rows={6}
                  className="w-full bg-background border border-border px-3 py-2 text-sm font-mono"
                  placeholder='La respuesta. Para links usar: <a href="url" class="text-accent hover:underline">texto</a>'
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Tip: Usa {"<br>"} para saltos de línea, {"<strong>"} para negritas, y {"<a href=\"url\">"} para enlaces.
                </p>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Orden
                </label>
                <input
                  type="number"
                  value={editing.sort_order}
                  onChange={(e) => setEditing({ ...editing, sort_order: parseInt(e.target.value) || 0 })}
                  className="w-24 bg-background border border-border px-3 py-2 text-sm"
                />
              </div>

              {/* Attachments (normativas) */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Normativas adjuntas
                </label>
                <p className="text-xs text-muted-foreground mb-3">
                  Subí los archivos de las normativas mencionadas (PDF, DOC, etc.). Aparecerán como
                  descargas debajo de la respuesta.
                </p>

                {editing.attachments.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {editing.attachments.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 bg-background border border-border px-3 py-2"
                      >
                        <FileText className="w-4 h-4 text-accent shrink-0" />
                        <input
                          type="text"
                          value={file.name}
                          onChange={(e) => renameAttachment(idx, e.target.value)}
                          className="flex-1 bg-transparent text-sm focus:outline-none"
                          placeholder="Nombre del archivo"
                        />
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-accent hover:underline shrink-0"
                        >
                          Ver
                        </a>
                        <button
                          type="button"
                          onClick={() => removeAttachment(idx)}
                          className="p-1 text-muted-foreground hover:text-destructive shrink-0"
                          title="Quitar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <label className="inline-flex items-center gap-2 border border-dashed border-border px-3 py-2 text-sm cursor-pointer hover:border-accent hover:bg-accent/5 transition-colors">
                  {uploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Paperclip className="w-4 h-4" />
                  )}
                  {uploading ? "Subiendo..." : "Agregar archivo"}
                  <input
                    type="file"
                    onChange={handleAttachmentUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="published"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                  className="w-4 h-4"
                />
                <label htmlFor="published" className="text-sm">Publicada</label>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-4 border-t border-border">
              <button
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90"
              >
                <Save className="w-4 h-4" />
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ list */}
      <div className="border border-border bg-card">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No hay preguntas en esta categoría
          </div>
        ) : (
          filtered.map((faq, idx) => (
            <div
              key={faq.id}
              className={`flex items-start gap-4 p-4 ${
                idx !== filtered.length - 1 ? "border-b border-border" : ""
              } ${!faq.published ? "opacity-50" : ""}`}
            >
              <GripVertical className="w-4 h-4 text-muted-foreground mt-1 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2">
                  <span className="text-xs px-2 py-0.5 bg-muted text-muted-foreground uppercase tracking-wider">
                    {faq.category}
                  </span>
                  {!faq.published && (
                    <span className="text-xs px-2 py-0.5 bg-yellow-500/10 text-yellow-600 uppercase tracking-wider">
                      Borrador
                    </span>
                  )}
                </div>
                <p className="font-medium mt-2 text-sm">{faq.question}</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {faq.answer.replace(/<[^>]*>/g, "")}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => togglePublished(faq)}
                  className="p-2 text-muted-foreground hover:text-foreground"
                  title={faq.published ? "Ocultar" : "Publicar"}
                >
                  {faq.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => handleEdit(faq)}
                  className="p-2 text-muted-foreground hover:text-foreground"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(faq.id)}
                  className="p-2 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
