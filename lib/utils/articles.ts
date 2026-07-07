import { format, parseISO } from "date-fns"
import { es } from "date-fns/locale"

export function formatArticleDate(dateString: string): string {
  return format(parseISO(dateString), "d 'de' MMMM, yyyy", { locale: es })
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // strip diacritics
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function formatAuthors(authorName: string, coAuthors?: string | null): string {
  const names = [authorName, ...(coAuthors?.split(",").map((n) => n.trim()).filter(Boolean) ?? [])]
  if (names.length <= 1) return names[0] ?? ""
  if (names.length === 2) return `${names[0]} y ${names[1]}`
  return `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`
}

export const categoryColors: Record<string, string> = {
  "Caso de Estudio": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  "Actualización Normativa": "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
  Noticias: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  "Opinión": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  Insight: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300",
}
