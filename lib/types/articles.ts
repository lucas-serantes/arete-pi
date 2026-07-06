// Database row types — match Supabase tables exactly

export interface ArticleCategoryRow {
  id: string
  name: string
  slug: string
  created_at: string
}

export interface ArticleRow {
  id: string
  title: string
  subtitle: string | null
  slug: string
  excerpt: string | null
  content: string | null
  category_id: string | null
  author_name: string
  co_authors: string | null
  author_role: string | null
  featured_image: string | null
  published: boolean
  featured: boolean
  created_at: string
  updated_at: string
}

// Joined type for display (article + its category)
export interface ArticleWithCategory extends ArticleRow {
  article_categories: ArticleCategoryRow | null
}

// Form input shape
export interface ArticleFormData {
  title: string
  subtitle: string
  slug: string
  excerpt: string
  content: string
  category_id: string
  author_name: string
  co_authors: string
  author_role: string
  featured_image: string
  published: boolean
  featured: boolean
}

// Dashboard stats
export interface ArticleStats {
  total: number
  published: number
  draft: number
  featured: number
}
