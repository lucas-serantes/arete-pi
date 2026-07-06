"use client"

import { AdminHeader } from "@/components/admin/admin-header"
import { ArticleForm } from "@/components/admin/article-form"
import { useArticleForm } from "@/hooks/use-article-form"
import type { ArticleWithCategory, ArticleCategoryRow } from "@/lib/types"

interface EditArticleClientProps {
  article: ArticleWithCategory
  categories: ArticleCategoryRow[]
}

export function EditArticleClient({
  article,
  categories,
}: EditArticleClientProps) {
  const { form, onSubmit, isPending, isEditing, generateSlug } = useArticleForm({
    articleId: article.id,
    defaultValues: {
      title: article.title,
      subtitle: article.subtitle ?? "",
      slug: article.slug,
      excerpt: article.excerpt ?? "",
      content: article.content ?? "",
      category_id: article.category_id ?? "",
      author_name: article.author_name,
      co_authors: article.co_authors ?? "",
      author_role: article.author_role ?? "",
      featured_image: article.featured_image ?? "",
      published: article.published,
      featured: article.featured,
    },
  })

  return (
    <>
      <AdminHeader title="Editar articulo" />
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
