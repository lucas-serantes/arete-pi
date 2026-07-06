"use client"

import { useState } from "react"
import { AdminHeader } from "@/components/admin/admin-header"
import { ArticlesToolbar } from "@/components/admin/articles-toolbar"
import { ArticlesTable } from "@/components/admin/articles-table"
import { ArticlesTableSkeleton } from "@/components/admin/articles-table-skeleton"
import { DeleteArticleDialog } from "@/components/admin/delete-article-dialog"
import { useArticles } from "@/hooks/use-articles"
import type { ArticleWithCategory } from "@/lib/types"

export default function AdminArticlesPage() {
  const {
    articles,
    categories,
    loading,
    isPending,
    filters,
    setSearch,
    setCategoryFilter,
    handleDelete,
    handleToggle,
  } = useArticles()

  const [deleteTarget, setDeleteTarget] = useState<ArticleWithCategory | null>(null)

  const onConfirmDelete = async () => {
    if (!deleteTarget) return
    await handleDelete(deleteTarget.id)
    setDeleteTarget(null)
  }

  return (
    <>
      <AdminHeader title="Articulos" />
      <div className="flex-1 space-y-4 p-4 md:p-6">
        <ArticlesToolbar
          search={filters.search}
          onSearchChange={setSearch}
          categoryId={filters.categoryId}
          onCategoryChange={(v) => setCategoryFilter(v === "all" ? "" : v)}
          categories={categories}
        />

        {loading ? (
          <ArticlesTableSkeleton />
        ) : (
          <ArticlesTable
            articles={articles}
            onToggle={handleToggle}
            onDelete={setDeleteTarget}
          />
        )}

        <DeleteArticleDialog
          open={deleteTarget !== null}
          onOpenChange={(open) => !open && setDeleteTarget(null)}
          articleTitle={deleteTarget?.title ?? ""}
          onConfirm={onConfirmDelete}
          isPending={isPending}
        />
      </div>
    </>
  )
}
