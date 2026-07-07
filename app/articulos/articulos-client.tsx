"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Search, X } from "lucide-react"
import type { ArticleWithCategory } from "@/lib/types"
import { formatAuthors } from "@/lib/utils/articles"

const categoryColors: Record<string, string> = {
  "Caso de Estudio": "bg-accent text-accent-foreground",
  "Actualización Normativa": "bg-primary text-primary-foreground",
  Noticias: "bg-muted text-foreground",
  "Opinión": "bg-secondary text-secondary-foreground border border-border",
  Insight: "bg-accent/20 text-accent",
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

interface ArticulosClientProps {
  articles: ArticleWithCategory[]
  featuredArticle: ArticleWithCategory | null
  categories: string[]
}

export function ArticulosClient({
  articles,
  featuredArticle,
  categories,
}: ArticulosClientProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      if (article.slug === featuredArticle?.slug) return false

      const matchesSearch =
        searchQuery === "" ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (article.excerpt ?? "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.author_name.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory =
        !selectedCategory ||
        article.article_categories?.name === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory, featuredArticle?.slug, articles])

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory(null)
  }

  const hasActiveFilters = searchQuery !== "" || selectedCategory !== null

  return (
    <>
      {/* Featured Article */}
      {featuredArticle && (
        <section className="px-6 lg:px-12 pb-20">
          <div className="max-w-6xl">
            <Link
              href={`/articulos/${featuredArticle.slug}`}
              className="group block"
            >
              <article className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  {featuredArticle.featured_image ? (
                    <Image
                      src={featuredArticle.featured_image}
                      alt={featuredArticle.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-secondary" />
                  )}
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    {featuredArticle.article_categories && (
                      <span
                        className={`text-xs px-3 py-1 ${categoryColors[featuredArticle.article_categories.name] ?? ""}`}
                      >
                        {featuredArticle.article_categories.name}
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      Destacado
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-balance group-hover:text-accent transition-colors duration-300">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-sm text-foreground font-medium">
                      {formatAuthors(featuredArticle.author_name, featuredArticle.co_authors)}
                    </span>
                    <span className="text-muted-foreground">|</span>
                    <time className="text-sm text-muted-foreground">
                      {formatDate(featuredArticle.created_at)}
                    </time>
                  </div>
                  <span className="flex items-center gap-2 text-sm text-accent group-hover:gap-3 transition-all duration-300 mt-2">
                    Leer articulo
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </article>
            </Link>
          </div>
        </section>
      )}

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="border-t border-border" />
      </div>

      {/* Search and Filters */}
      <section className="px-6 lg:px-12 py-12">
        <div className="max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-6 lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar por titulo, contenido o autor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-secondary border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() =>
                    setSelectedCategory(
                      selectedCategory === category ? null : category
                    )
                  }
                  className={`px-4 py-2 text-xs transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex items-center gap-4 mt-6 pt-6 border-t border-border">
              <span className="text-sm text-muted-foreground">
                {filteredArticles.length} articulo
                {filteredArticles.length !== 1 ? "s" : ""} encontrado
                {filteredArticles.length !== 1 ? "s" : ""}
              </span>
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
              >
                <X className="w-3 h-3" />
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="px-6 lg:px-12 pb-20">
        <div className="max-w-6xl">
          {filteredArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {filteredArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/articulos/${article.slug}`}
                  className="group"
                >
                  <article className="flex flex-col h-full">
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted mb-5">
                      {article.featured_image ? (
                        <Image
                          src={article.featured_image}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-secondary flex items-center justify-center">
                          <span className="font-serif text-4xl text-muted-foreground/30">
                            A
                          </span>
                        </div>
                      )}
                    </div>
                    {article.article_categories && (
                      <span
                        className={`text-xs px-3 py-1 w-fit ${categoryColors[article.article_categories.name] ?? ""}`}
                      >
                        {article.article_categories.name}
                      </span>
                    )}
                    <h3 className="font-serif text-xl md:text-2xl mt-4 mb-3 text-balance group-hover:text-accent transition-colors duration-300">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-3 mt-4">
                      <span className="text-xs text-foreground font-medium">
                        {formatAuthors(article.author_name, article.co_authors)}
                      </span>
                      <span className="text-muted-foreground text-xs">|</span>
                      <time className="text-xs text-muted-foreground">
                        {formatDate(article.created_at)}
                      </time>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground mb-4">
                No se encontraron articulos con los filtros seleccionados.
              </p>
              <button
                onClick={clearFilters}
                className="text-accent hover:underline text-sm"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
