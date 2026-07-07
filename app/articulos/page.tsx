import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  getPublishedArticles,
  getFeaturedPublishedArticle,
} from "@/lib/actions/public-articles"
import { getArticleCategories } from "@/lib/actions/categories"
import { ArticulosClient } from "./articulos-client"

export const metadata: Metadata = {
  title: "Artículos de autoría | ARETÉ Proyectos Inmobiliarios",
  description:
    "Reflexiones, análisis y casos de estudio sobre normativa urbana y desarrollo inmobiliario en la Ciudad de Buenos Aires.",
  openGraph: {
    title: "Artículos de autoría | ARETÉ Proyectos Inmobiliarios",
    description:
      "Reflexiones, análisis y casos de estudio sobre normativa urbana y desarrollo inmobiliario en Buenos Aires.",
  },
}

export default async function ArticulosPage() {
  const [articles, featuredArticle, { data: categoriesData }] =
    await Promise.all([
      getPublishedArticles(),
      getFeaturedPublishedArticle(),
      getArticleCategories(),
    ])

  const categoryNames = categoriesData.map((c) => c.name)

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-5xl">
          <span className="text-xs uppercase tracking-[0.3em] text-accent">Opinión profesional</span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mt-4 text-balance max-w-3xl">
            Artículos de autoría
          </h1>
          <p className="text-muted-foreground text-lg mt-6 max-w-2xl leading-relaxed">
            Reflexiones, análisis y casos de estudio sobre normativa urbana y
            desarrollo inmobiliario en la Ciudad de Buenos Aires, desde nuestra
            experiencia profesional.
          </p>
        </div>
      </section>

      <ArticulosClient
        articles={articles}
        featuredArticle={featuredArticle}
        categories={categoryNames}
      />

      <section className="px-6 lg:px-12 py-20 bg-primary text-primary-foreground">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">¿Tiene un proyecto o consulta?</h2>
          <p className="text-primary-foreground/70 mb-8 leading-relaxed">
            Nuestro equipo puede ayudarle a entender cómo la normativa urbana afecta su proyecto o su comunidad.
          </p>
          <Link
            href="/#contacto"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
          >
            Contáctenos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
