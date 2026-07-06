"use server"

import { createClient } from "@/lib/supabase/server"
import type { ArticleCategoryRow } from "@/lib/types"

export async function getArticleCategories(): Promise<{
  data: ArticleCategoryRow[]
  error: string | null
}> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("article_categories")
      .select("*")
      .order("name")

    if (error) {
      console.log("[action:getArticleCategories] error:", error.message)
      return { data: [], error: error.message }
    }

    console.log("[action:getArticleCategories] fetched", data.length, "categories")
    return { data: data as ArticleCategoryRow[], error: null }
  } catch (err) {
    console.log("[action:getArticleCategories] unexpected error:", err)
    return { data: [], error: "Error al obtener categorias" }
  }
}
