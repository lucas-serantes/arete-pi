import { notFound } from "next/navigation"
import { getArticleById } from "@/lib/actions/articles"
import { getArticleCategories } from "@/lib/actions/categories"
import { EditArticleClient } from "./edit-article-client"

interface EditArticlePageProps {
  params: Promise<{ id: string }>
}

export default async function EditArticlePage({ params }: EditArticlePageProps) {
  const { id } = await params
  const [articleResult, categoriesResult] = await Promise.all([
    getArticleById(id),
    getArticleCategories(),
  ])

  if (!articleResult.data) {
    notFound()
  }

  return (
    <EditArticleClient
      article={articleResult.data}
      categories={categoriesResult.data}
    />
  )
}
