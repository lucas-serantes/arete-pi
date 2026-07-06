"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Plus, Pencil, Trash2, X, Check, Loader2 } from "lucide-react"
import type { TeamMember } from "@/lib/supabase/types"

interface Props {
  initialMembers: TeamMember[]
}

const emptyForm = {
  name: "",
  role: "",
  email: "",
  area: "",
  bio: "",
  sort_order: 0,
  active: true,
}

export function AdminEquipoManager({ initialMembers }: Props) {
  const [members, setMembers] = useState<TeamMember[]>(initialMembers)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<TeamMember | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const supabase = createClient()

  function openNew() {
    setEditing(null)
    setForm({ ...emptyForm, sort_order: members.length + 1 })
    setShowForm(true)
  }

  function openEdit(m: TeamMember) {
    setEditing(m)
    setForm({
      name: m.name,
      role: m.role,
      email: m.email ?? "",
      area: m.area ?? "",
      bio: m.bio ?? "",
      sort_order: m.sort_order,
      active: m.active,
    })
    setShowForm(true)
  }

  async function handleSave() {
    setLoading(true)
    const payload = {
      name: form.name,
      role: form.role,
      email: form.email || null,
      area: form.area || null,
      bio: form.bio || null,
      sort_order: form.sort_order,
      active: form.active,
    }

    if (editing) {
      const { data, error } = await supabase
        .from("team_members")
        .update(payload)
        .eq("id", editing.id)
        .select()
        .single()
      if (!error && data) setMembers(prev => prev.map(m => m.id === editing.id ? data : m))
    } else {
      const { data, error } = await supabase
        .from("team_members")
        .insert(payload)
        .select()
        .single()
      if (!error && data) setMembers(prev => [...prev, data].sort((a, b) => a.sort_order - b.sort_order))
    }
    setLoading(false)
    setShowForm(false)
  }

  async function handleDelete(id: string) {
    await supabase.from("team_members").delete().eq("id", id)
    setMembers(prev => prev.filter(m => m.id !== id))
    setDeleteId(null)
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-3xl text-foreground">Equipo</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{members.length} integrantes</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:bg-accent/90 transition-colors">
          <Plus className="w-4 h-4" /> Agregar integrante
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h2 className="font-serif text-xl">{editing ? "Editar integrante" : "Nuevo integrante"}</h2>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
            </div>
            <div className="px-6 py-5 flex flex-col gap-4">
              <Field label="Nombre *">
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className={inputCls} />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Rol *">
                  <input value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} className={inputCls} placeholder="Diagnósticos Parcelarios" />
                </Field>
                <Field label="Área">
                  <input value={form.area} onChange={e => setForm(f => ({ ...f, area: e.target.value }))} className={inputCls} placeholder="Diagnósticos" />
                </Field>
              </div>
              <Field label="Email">
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Bio">
                <textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} rows={3} className={inputCls} />
              </Field>
              <Field label="Orden">
                <input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: parseInt(e.target.value) }))} className={inputCls} />
              </Field>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} className="accent-accent" />
                Activo
              </label>
            </div>
            <div className="px-6 py-4 border-t border-border flex justify-end gap-3">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground">Cancelar</button>
              <button
                onClick={handleSave}
                disabled={loading || !form.name || !form.role}
                className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 text-sm font-medium hover:bg-accent/90 disabled:opacity-50"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {editing ? "Guardar cambios" : "Agregar"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-card border border-border overflow-hidden">
        {members.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground text-sm">No hay integrantes. Agregá el primero.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">Nombre</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium hidden md:table-cell">Rol / Área</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium hidden md:table-cell">Email</th>
                <th className="px-4 py-3 text-right text-xs uppercase tracking-wider text-muted-foreground font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {members.map(m => (
                <tr key={m.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{m.name}</p>
                    {!m.active && <span className="text-xs text-muted-foreground">Inactivo</span>}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-muted-foreground text-xs">
                    <p>{m.role}</p>
                    {m.area && <p className="text-muted-foreground/60">{m.area}</p>}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-muted-foreground text-xs">{m.email ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(m)} className="p-1.5 text-muted-foreground hover:text-foreground transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      {deleteId === m.id ? (
                        <div className="flex items-center gap-1">
                          <button onClick={() => handleDelete(m.id)} className="p-1.5 text-red-600"><Check className="w-4 h-4" /></button>
                          <button onClick={() => setDeleteId(null)} className="p-1.5 text-muted-foreground"><X className="w-4 h-4" /></button>
                        </div>
                      ) : (
                        <button onClick={() => setDeleteId(m.id)} className="p-1.5 text-muted-foreground hover:text-red-600 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

const inputCls = "w-full border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-accent transition-colors"

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      {children}
    </div>
  )
}
