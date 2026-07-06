"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import { articleFormSchema } from "@/lib/validations/article"
import type {
  ArticleRow,
  ArticleWithCategory,
  ArticleStats,
} from "@/lib/types"

interface ActionResult<T> {
  data: T | null
  error: string | null
}

export async function getArticles(options?: {
  search?: string
  categoryId?: string
  sortBy?: "created_at" | "title" | "updated_at"
  sortOrder?: "asc" | "desc"
}): Promise<ActionResult<ArticleWithCategory[]>> {
  try {
    const supabase = await createClient()
    let query = supabase
      .from("articles")
      .select("*, article_categories(*)")
      .order(options?.sortBy ?? "created_at", {
        ascending: options?.sortOrder === "asc",
      })

    if (options?.search) {
      query = query.or(
        `title.ilike.%${options.search}%,excerpt.ilike.%${options.search}%,author_name.ilike.%${options.search}%`
      )
    }

    if (options?.categoryId) {
      query = query.eq("category_id", options.categoryId)
    }

    const { data, error } = await query

    if (error) {
      console.log("[action:getArticles] error:", error.message)
      return { data: null, error: error.message }
    }

    console.log("[action:getArticles] fetched", data.length, "articles")
    return { data: data as ArticleWithCategory[], error: null }
  } catch (err) {
    console.log("[action:getArticles] unexpected error:", err)
    return { data: null, error: "Error al obtener articulos" }
  }
}

export async function getArticleById(
  id: string
): Promise<ActionResult<ArticleWithCategory>> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("articles")
      .select("*, article_categories(*)")
      .eq("id", id)
      .single()

    if (error) {
      console.log("[action:getArticleById] error:", error.message)
      return { data: null, error: error.message }
    }

    return { data: data as ArticleWithCategory, error: null }
  } catch (err) {
    console.log("[action:getArticleById] unexpected error:", err)
    return { data: null, error: "Error al obtener el articulo" }
  }
}

export async function getArticleStats(): Promise<ActionResult<ArticleStats>> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from("articles").select("published, featured")

    if (error) {
      console.log("[action:getArticleStats] error:", error.message)
      return { data: null, error: error.message }
    }

    const stats: ArticleStats = {
      total: data.length,
      published: data.filter((a) => a.published).length,
      draft: data.filter((a) => !a.published).length,
      featured: data.filter((a) => a.featured).length,
    }

    console.log("[action:getArticleStats]", stats)
    return { data: stats, error: null }
  } catch (err) {
    console.log("[action:getArticleStats] unexpected error:", err)
    return { data: null, error: "Error al obtener estadisticas" }
  }
}

export async function createArticle(
  formData: unknown
): Promise<ActionResult<ArticleRow>> {
  try {
    const parsed = articleFormSchema.safeParse(formData)
    if (!parsed.success) {
      return { data: null, error: parsed.error.errors[0].message }
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from("articles")
      .insert({
        title: parsed.data.title,
        subtitle: parsed.data.subtitle || null,
        slug: parsed.data.slug,
        excerpt: parsed.data.excerpt,
        content: parsed.data.content,
        category_id: parsed.data.category_id,
        author_name: parsed.data.author_name,
        co_authors: parsed.data.co_authors || null,
        author_role: parsed.data.author_role || null,
        featured_image: parsed.data.featured_image || null,
        published: parsed.data.published,
        featured: parsed.data.featured,
      })
      .select()
      .single()

    if (error) {
      console.log("[action:createArticle] error:", error.message)
      if (error.code === "23505") {
        return { data: null, error: "Ya existe un articulo con ese slug" }
      }
      return { data: null, error: error.message }
    }

    console.log("[action:createArticle] created:", data.id)
    revalidatePath("/admin/articulos")
    revalidatePath("/articulos")
    return { data: data as ArticleRow, error: null }
  } catch (err) {
    console.log("[action:createArticle] unexpected error:", err)
    return { data: null, error: "Error al crear el articulo" }
  }
}

export async function updateArticle(
  id: string,
  formData: unknown
): Promise<ActionResult<ArticleRow>> {
  try {
    const parsed = articleFormSchema.safeParse(formData)
    if (!parsed.success) {
      return { data: null, error: parsed.error.errors[0].message }
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from("articles")
      .update({
        title: parsed.data.title,
        subtitle: parsed.data.subtitle || null,
        slug: parsed.data.slug,
        excerpt: parsed.data.excerpt,
        content: parsed.data.content,
        category_id: parsed.data.category_id,
        author_name: parsed.data.author_name,
        co_authors: parsed.data.co_authors || null,
        author_role: parsed.data.author_role || null,
        featured_image: parsed.data.featured_image || null,
        published: parsed.data.published,
        featured: parsed.data.featured,
      })
      .eq("id", id)
      .select()
      .single()

    if (error) {
      console.log("[action:updateArticle] error:", error.message)
      if (error.code === "23505") {
        return { data: null, error: "Ya existe un articulo con ese slug" }
      }
      return { data: null, error: error.message }
    }

    console.log("[action:updateArticle] updated:", id)
    revalidatePath("/admin/articulos")
    revalidatePath("/articulos")
    revalidatePath(`/articulos/${parsed.data.slug}`)
    return { data: data as ArticleRow, error: null }
  } catch (err) {
    console.log("[action:updateArticle] unexpected error:", err)
    return { data: null, error: "Error al actualizar el articulo" }
  }
}

export async function deleteArticle(id: string): Promise<{ error: string | null }> {
  try {
    const supabase = await createClient()
    const { error } = await supabase.from("articles").delete().eq("id", id)

    if (error) {
      console.log("[action:deleteArticle] error:", error.message)
      return { error: error.message }
    }

    console.log("[action:deleteArticle] deleted:", id)
    revalidatePath("/admin/articulos")
    revalidatePath("/articulos")
    return { error: null }
  } catch (err) {
    console.log("[action:deleteArticle] unexpected error:", err)
    return { error: "Error al eliminar el articulo" }
  }
}

export async function toggleArticleStatus(
  id: string,
  field: "published" | "featured",
  value: boolean
): Promise<{ error: string | null }> {
  try {
    const supabase = await createClient()
    const { error } = await supabase
      .from("articles")
      .update({ [field]: value })
      .eq("id", id)

    if (error) {
      console.log("[action:toggleArticleStatus] error:", error.message)
      return { error: error.message }
    }

    console.log("[action:toggleArticleStatus]", id, field, "->", value)
    revalidatePath("/admin/articulos")
    revalidatePath("/articulos")
    return { error: null }
  } catch (err) {
    console.log("[action:toggleArticleStatus] unexpected error:", err)
    return { error: "Error al cambiar el estado" }
  }
}
