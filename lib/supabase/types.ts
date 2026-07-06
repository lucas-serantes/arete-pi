export interface NormativaCategory {
  id: string
  name: string
  slug: string
  created_at: string
}

export interface Normativa {
  id: string
  title: string
  description: string | null
  category_id: string | null
  type: 'pdf' | 'link' | 'doc'
  url: string
  year: number | null
  tags: string[]
  published: boolean
  created_at: string
  updated_at: string
  normativa_categories?: NormativaCategory
}

export interface ArticleCategory {
  id: string
  name: string
  slug: string
  created_at: string
}

export interface Article {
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
  attachment_url: string | null
  attachment_name: string | null
  source_url: string | null
  source_name: string | null
  published: boolean
  featured: boolean
  created_at: string
  updated_at: string
  article_categories?: ArticleCategory
}

export interface TeamMember {
  id: string
  name: string
  role: string
  email: string | null
  bio: string | null
  photo: string | null
  area: string | null
  sort_order: number
  active: boolean
  created_at: string
}
