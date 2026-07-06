"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useTransition, useEffect, useCallback } from "react"
import {
  articleFormSchema,
  type ArticleFormValues,
} from "@/lib/validations/article"
import { createArticle, updateArticle } from "@/lib/actions/articles"
import { slugify } from "@/lib/utils/articles"
import { toast } from "sonner"

interface UseArticleFormOptions {
  defaultValues?: Partial<ArticleFormValues>
  articleId?: string
}

export function useArticleForm(options?: UseArticleFormOptions) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const isEditing = Boolean(options?.articleId)

  const form = useForm<ArticleFormValues>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      title: "",
      subtitle: "",
      slug: "",
      excerpt: "",
      content: "",
      category_id: "",
      author_name: "Arq. Maria Elena Gonzalez",
      co_authors: "",
      author_role: "",
      featured_image: "",
      published: false,
      featured: false,
      ...options?.defaultValues,
    },
  })

  // Auto-generate slug from title when slug is empty or matches previous auto-generated value
  const watchedTitle = form.watch("title")
  const currentSlug = form.watch("slug")

  useEffect(() => {
    if (!isEditing && watchedTitle && !currentSlug) {
      const generated = slugify(watchedTitle)
      form.setValue("slug", generated, { shouldValidate: true })
    }
  }, [watchedTitle, currentSlug, isEditing, form])

  const generateSlug = useCallback(() => {
    const title = form.getValues("title")
    if (title) {
      form.setValue("slug", slugify(title), { shouldValidate: true })
    }
  }, [form])

  const onSubmit = form.handleSubmit((values) => {
    startTransition(async () => {
      console.log(
        `[hook:useArticleForm] ${isEditing ? "updating" : "creating"}`,
        values.slug
      )

      const result = isEditing
        ? await updateArticle(options!.articleId!, values)
        : await createArticle(values)

      if (result.error) {
        toast.error(result.error)
        return
      }

      toast.success(
        isEditing ? "Articulo actualizado" : "Articulo creado"
      )
      router.push("/admin/articulos")
    })
  })

  return {
    form,
    onSubmit,
    isPending,
    isEditing,
    generateSlug,
  }
}
