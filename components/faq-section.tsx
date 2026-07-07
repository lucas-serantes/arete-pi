"use client"

import { useEffect, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { ChevronDown, Download, FileText } from "lucide-react"

type FAQAttachment = {
  name: string
  url: string
}

type FAQ = {
  id: string
  category: string
  question: string
  answer: string
  sort_order: number
  attachments: FAQAttachment[] | null
}

export function FAQSection() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [openId, setOpenId] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>("all")

  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
    supabase
      .from("faqs")
      .select("*")
      .eq("published", true)
      .order("sort_order")
      .then(({ data }) => setFaqs(data ?? []))
  }, [])

  // The section mounts only after faqs load, so the browser's automatic
  // scroll-to-#faq (triggered right after navigation) can fire before this
  // element exists. Retry it manually once the data — and the section — is ready.
  useEffect(() => {
    if (faqs.length > 0 && window.location.hash === "#faq") {
      document.getElementById("faq")?.scrollIntoView()
    }
  }, [faqs.length])

  const categories = ["all", ...Array.from(new Set(faqs.map((f) => f.category)))]
  const filtered = activeCategory === "all" ? faqs : faqs.filter((f) => f.category === activeCategory)

  // Group by category for display
  const grouped = filtered.reduce((acc, faq) => {
    if (!acc[faq.category]) acc[faq.category] = []
    acc[faq.category].push(faq)
    return acc
  }, {} as Record<string, FAQ[]>)

  if (faqs.length === 0) return null

  return (
    <section id="faq" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">
            Recursos
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
            Preguntas frecuentes
          </h2>
          <p className="mt-6 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Respuestas a las consultas más comunes sobre normativa urbana, tramitaciones y proyectos en la Ciudad de Buenos Aires.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              {cat === "all" ? "Todas" : cat}
            </button>
          ))}
        </div>

        {/* FAQ accordion grouped by category */}
        <div className="space-y-12">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-xs uppercase tracking-[0.2em] text-accent mb-6 border-b border-border pb-3">
                {category}
              </h3>
              <div className="space-y-0 border border-border bg-card">
                {items.map((faq, idx) => (
                  <div
                    key={faq.id}
                    className={idx !== items.length - 1 ? "border-b border-border" : ""}
                  >
                    <button
                      onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-muted/50 transition-colors"
                    >
                      <span className="text-sm font-medium text-foreground pr-4">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${
                          openId === faq.id ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openId === faq.id && (
                      <div className="px-6 pb-6 pt-0">
                        <div
                          className="text-sm text-muted-foreground leading-relaxed prose prose-sm max-w-none prose-a:text-accent prose-a:no-underline hover:prose-a:underline"
                          dangerouslySetInnerHTML={{ __html: faq.answer }}
                        />
                        {faq.attachments && faq.attachments.length > 0 && (
                          <div className="mt-5 pt-5 border-t border-border">
                            <p className="text-xs uppercase tracking-[0.15em] text-accent mb-3">
                              Normativa relacionada
                            </p>
                            <div className="flex flex-col gap-2">
                              {faq.attachments.map((file, fileIdx) => (
                                <a
                                  key={fileIdx}
                                  href={file.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/file inline-flex items-center gap-3 border border-border bg-background px-4 py-2.5 text-sm text-foreground hover:border-accent transition-colors"
                                >
                                  <FileText className="w-4 h-4 text-accent shrink-0" />
                                  <span className="flex-1 truncate">{file.name}</span>
                                  <Download className="w-4 h-4 text-muted-foreground group-hover/file:text-accent transition-colors shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
