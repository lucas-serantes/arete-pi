"use server"

import { createClient } from "@/lib/supabase/server"
import type { ArticleWithCategory } from "@/lib/types"

export async function getPublishedArticles(): Promise<ArticleWithCategory[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("articles")
    .select("*, article_categories(*)")
    .eq("published", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.log("[action:getPublishedArticles] error:", error.message)
    return []
  }

  console.log("[action:getPublishedArticles] fetched", data.length)
  return data as ArticleWithCategory[]
}

export async function getPublishedArticleBySlug(
  slug: string
): Promise<ArticleWithCategory | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("articles")
    .select("*, article_categories(*)")
    .eq("slug", slug)
    .eq("published", true)
    .single()

  if (error) {
    console.log("[action:getPublishedArticleBySlug] error:", error.message)
    return null
  }

  return data as ArticleWithCategory
}

export async function getFeaturedPublishedArticle(): Promise<ArticleWithCategory | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("articles")
    .select("*, article_categories(*)")
    .eq("published", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .single()

  if (error) {
    console.log("[action:getFeaturedPublishedArticle] error:", error.message)
    return null
  }

  return data as ArticleWithCategory
}

export async function getOtherPublishedArticles(
  currentSlug: string,
  limit = 3
): Promise<ArticleWithCategory[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("articles")
    .select("*, article_categories(*)")
    .eq("published", true)
    .neq("slug", currentSlug)
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) {
    console.log("[action:getOtherPublishedArticles] error:", error.message)
    return []
  }

  return data as ArticleWithCategory[]
}

export async function getAllPublishedSlugs(): Promise<string[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("articles")
    .select("slug")
    .eq("published", true)

  if (error) {
    console.log("[action:getAllPublishedSlugs] error:", error.message)
    return []
  }

  return data.map((row) => row.slug)
}
