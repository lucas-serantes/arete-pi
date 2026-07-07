import { createClient } from "@/lib/supabase/server"
import { createBrowserClient } from "@supabase/ssr"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Download, Paperclip, ExternalLink } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { formatAuthors } from "@/lib/utils/articles"

import type { Article, ArticleCategory } from "@/lib/supabase/types"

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

type ArticleWithCategory = Article & { article_categories?: ArticleCategory }

type OtherArticle = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  featured_image: string | null
  created_at: string
  author_name: string
  co_authors: string | null
  article_categories: { id: string; name: string; slug: string }[] | null
}

export async function generateStaticParams() {
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
  const { data } = await supabase
    .from("articles")
    .select("slug")
    .eq("published", true)
  return (data ?? []).map((row) => ({ slug: row.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
  const { data } = await supabase
    .from("articles")
    .select("title, excerpt, featured_image")
    .eq("slug", slug)
    .eq("published", true)
    .single()

  if (!data) return { title: "Artículo no encontrado | ARETÉ" }
  return {
    title: `${data.title} | ARETÉ`,
    description: data.excerpt ?? undefined,
    openGraph: {
      title: data.title,
      description: data.excerpt ?? undefined,
      type: "article",
      ...(data.featured_image && { images: [data.featured_image] }),
    },
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: article } = await supabase
    .from("articles")
    .select("*, article_categories(id, name, slug)")
    .eq("slug", slug)
    .eq("published", true)
    .single<ArticleWithCategory>()

  if (!article) notFound()

  const { data: otherArticles } = await supabase
    .from("articles")
    .select("id, title, slug, excerpt, featured_image, created_at, author_name, co_authors, article_categories(id, name, slug)")
    .eq("published", true)
    .neq("slug", slug)
    .order("created_at", { ascending: false })
    .limit(3)
    .returns<OtherArticle[]>()

  const catColor = categoryColors[article.article_categories?.name ?? ""] ?? "bg-muted text-muted-foreground"

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <Navigation />

      <article className="pt-32 pb-20">
        <header className="px-6 lg:px-12 mb-12">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/articulos"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> Volver a Artículos
            </Link>
            <div className="flex items-center gap-4 mb-6">
              {article.article_categories && (
                <span className={`text-xs px-3 py-1 ${catColor}`}>
                  {article.article_categories.name}
                </span>
              )}
              <time className="text-sm text-muted-foreground">{formatDate(article.created_at)}</time>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-balance mb-6">{article.title}</h1>
            {article.subtitle && (
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mb-4">{article.subtitle}</p>
            )}
            {article.excerpt && (
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">{article.excerpt}</p>
            )}
            <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-sm text-muted-foreground">Escrito por</span>
                <p className="text-foreground font-medium mt-0.5">
                  {formatAuthors(article.author_name, article.co_authors)}
                </p>
                {article.author_role && <p className="text-sm text-muted-foreground">{article.author_role}</p>}
              </div>
              {article.attachment_url && (
                <a
                  href={article.attachment_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-4 py-2.5 text-sm hover:bg-secondary transition-colors"
                >
                  <Paperclip className="w-4 h-4 text-accent" />
                  {article.attachment_name ?? "Archivo adjunto"}
                  <Download className="w-3.5 h-3.5 text-muted-foreground" />
                </a>
              )}
            </div>
          </div>
        </header>

        {article.featured_image && (
          <div className="px-6 lg:px-12 mb-16">
            <div className="max-w-5xl mx-auto">
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                <Image
                  src={article.featured_image}
                  alt={article.title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        )}

        {article.content && (
          <div className="px-6 lg:px-12">
            <div className="max-w-3xl mx-auto">
              <div 
                className="prose prose-lg prose-neutral max-w-none
                  prose-headings:font-serif prose-headings:text-foreground prose-headings:font-normal
                  prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-12 prose-h2:mb-6
                  prose-h3:text-xl prose-h3:md:text-2xl prose-h3:mt-10 prose-h3:mb-4
                  prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-6
                  prose-strong:text-foreground prose-strong:font-medium
                  prose-ul:text-muted-foreground prose-ul:my-6 prose-ul:pl-6
                  prose-ol:text-muted-foreground prose-ol:my-6 prose-ol:pl-6
                  prose-li:my-2 prose-li:leading-relaxed prose-li:marker:text-accent
                  prose-a:text-accent prose-a:no-underline hover:prose-a:underline"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {article.source_url && (
                <div className="mt-12 pt-8 border-t border-border">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Artículo publicado originalmente
                    {article.source_name ? ` en ${article.source_name}` : ""}.{" "}
                    <a
                      href={article.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline inline-flex items-center gap-1 font-medium"
                    >
                      Ver publicación original
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </article>

      {otherArticles && otherArticles.length > 0 && (
        <section className="px-6 lg:px-12 py-20 bg-secondary">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-serif text-2xl md:text-3xl mb-12">Más artículos</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {otherArticles.map((other) => {
                const cats = other.article_categories
                const otherCategoryName = Array.isArray(cats) ? (cats[0]?.name ?? "") : (cats as { name: string } | null)?.name ?? ""
                return (
                  <Link
                    key={other.slug}
                    href={`/articulos/${other.slug}`}
                    className="group"
                  >
                    <article>
                      <div className="relative aspect-[16/10] overflow-hidden bg-muted mb-5">
                        {other.featured_image ? (
                          <Image
                            src={other.featured_image}
                            alt={other.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-card flex items-center justify-center">
                            <span className="font-serif text-4xl text-muted-foreground/20">A</span>
                          </div>
                        )}
                      </div>
                      {otherCategoryName && (
                        <span className={`text-xs px-3 py-1 ${categoryColors[otherCategoryName] ?? "bg-muted text-muted-foreground"}`}>
                          {otherCategoryName}
                        </span>
                      )}
                      <h3 className="font-serif text-lg md:text-xl mt-4 text-balance group-hover:text-accent transition-colors duration-300">
                        {other.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-3">
                        <span className="text-xs font-medium text-foreground">{formatAuthors(other.author_name, other.co_authors)}</span>
                        <span className="text-muted-foreground text-xs">|</span>
                        <time className="text-xs text-muted-foreground">{formatDate(other.created_at)}</time>
                      </div>
                    </article>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
