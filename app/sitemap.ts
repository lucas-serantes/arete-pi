import type { MetadataRoute } from "next"
import { createClient } from "@/lib/supabase/server"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://areteproyectos.com.ar"

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/articulos`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/normativa`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ]

  let articleRoutes: MetadataRoute.Sitemap = []
  try {
    const supabase = await createClient()
    const { data: articles } = await supabase
      .from("articles")
      .select("slug, updated_at")
      .eq("status", "published")

    if (articles) {
      articleRoutes = articles.map((article) => ({
        url: `${baseUrl}/articulos/${article.slug}`,
        lastModified: new Date(article.updated_at),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }))
    }
  } catch {
    console.log("[sitemap] Could not fetch articles from database")
  }

  return [...staticRoutes, ...articleRoutes]
}
