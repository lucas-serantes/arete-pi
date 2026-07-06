"use client"

import { useEffect, useState } from "react"
import { AdminHeader } from "@/components/admin/admin-header"
import { ArticleForm } from "@/components/admin/article-form"
import { useArticleForm } from "@/hooks/use-article-form"
import { getArticleCategories } from "@/lib/actions/categories"
import type { ArticleCategoryRow } from "@/lib/types"

export default function NewArticlePage() {
  const { form, onSubmit, isPending, isEditing, generateSlug } = useArticleForm()
  const [categories, setCategories] = useState<ArticleCategoryRow[]>([])

  useEffect(() => {
    getArticleCategories().then(({ data }) => setCategories(data))
  }, [])

  return (
    <>
      <AdminHeader title="Nuevo articulo" />
      <div className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-3xl">
          <ArticleForm
            form={form}
            onSubmit={onSubmit}
            isPending={isPending}
            isEditing={isEditing}
            generateSlug={generateSlug}
            categories={categories}
          />
        </div>
      </div>
    </>
  )
}
