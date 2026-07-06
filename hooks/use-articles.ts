"use client"

import { useState, useEffect, useCallback, useTransition } from "react"
import {
  getArticles,
  deleteArticle,
  toggleArticleStatus,
} from "@/lib/actions/articles"
import { getArticleCategories } from "@/lib/actions/categories"
import type { ArticleWithCategory, ArticleCategoryRow } from "@/lib/types"
import { toast } from "sonner"

interface UseArticlesFilters {
  search: string
  categoryId: string
  sortBy: "created_at" | "title" | "updated_at"
  sortOrder: "asc" | "desc"
}

export function useArticles() {
  const [articles, setArticles] = useState<ArticleWithCategory[]>([])
  const [categories, setCategories] = useState<ArticleCategoryRow[]>([])
  const [loading, setLoading] = useState(true)
  const [isPending, startTransition] = useTransition()
  const [filters, setFilters] = useState<UseArticlesFilters>({
    search: "",
    categoryId: "",
    sortBy: "created_at",
    sortOrder: "desc",
  })

  const fetchArticles = useCallback(async () => {
    setLoading(true)
    const { data, error } = await getArticles({
      search: filters.search || undefined,
      categoryId: filters.categoryId || undefined,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
    })

    if (error) {
      toast.error(error)
    } else {
      setArticles(data ?? [])
    }
    setLoading(false)
  }, [filters])

  const fetchCategories = useCallback(async () => {
    const { data } = await getArticleCategories()
    setCategories(data)
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  useEffect(() => {
    fetchArticles()
  }, [fetchArticles])

  const handleDelete = useCallback(
    async (id: string) => {
      startTransition(async () => {
        const { error } = await deleteArticle(id)
        if (error) {
          toast.error(error)
        } else {
          toast.success("Articulo eliminado")
          setArticles((prev) => prev.filter((a) => a.id !== id))
        }
      })
    },
    []
  )

  const handleToggle = useCallback(
    async (id: string, field: "published" | "featured", value: boolean) => {
      // Optimistic update
      setArticles((prev) =>
        prev.map((a) => (a.id === id ? { ...a, [field]: value } : a))
      )

      startTransition(async () => {
        const { error } = await toggleArticleStatus(id, field, value)
        if (error) {
          toast.error(error)
          // Revert on error
          setArticles((prev) =>
            prev.map((a) => (a.id === id ? { ...a, [field]: !value } : a))
          )
        } else {
          toast.success(
            field === "published"
              ? value
                ? "Articulo publicado"
                : "Articulo despublicado"
              : value
                ? "Marcado como destacado"
                : "Desmarcado como destacado"
          )
        }
      })
    },
    []
  )

  const setSearch = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search }))
  }, [])

  const setCategoryFilter = useCallback((categoryId: string) => {
    setFilters((prev) => ({ ...prev, categoryId }))
  }, [])

  const setSort = useCallback(
    (sortBy: UseArticlesFilters["sortBy"], sortOrder: UseArticlesFilters["sortOrder"]) => {
      setFilters((prev) => ({ ...prev, sortBy, sortOrder }))
    },
    []
  )

  return {
    articles,
    categories,
    loading,
    isPending,
    filters,
    setSearch,
    setCategoryFilter,
    setSort,
    handleDelete,
    handleToggle,
    refetch: fetchArticles,
  }
}
