import { z } from "zod"

export const articleFormSchema = z.object({
  title: z.string().min(1, "El titulo es obligatorio").max(200),
  subtitle: z.string().max(300).default(""),
  slug: z
    .string()
    .min(1, "El slug es obligatorio")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Solo letras minusculas, numeros y guiones"
    ),
  excerpt: z.string().min(1, "El extracto es obligatorio").max(500),
  content: z.string().min(1, "El contenido es obligatorio"),
  category_id: z.string().uuid("Seleccione una categoria"),
  author_name: z.string().min(1, "El autor es obligatorio"),
  co_authors: z.string().default(""),
  author_role: z.string().default(""),
  featured_image: z.string().default(""),
  published: z.boolean().default(false),
  featured: z.boolean().default(false),
})

export type ArticleFormValues = z.infer<typeof articleFormSchema>
