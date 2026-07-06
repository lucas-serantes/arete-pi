"use client"

import Link from "next/link"
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { ArticleWithCategory } from "@/lib/types"
import { formatArticleDate } from "@/lib/utils/articles"
import { categoryColors } from "@/lib/utils/articles"

interface ArticlesTableProps {
  articles: ArticleWithCategory[]
  onToggle: (id: string, field: "published" | "featured", value: boolean) => void
  onDelete: (article: ArticleWithCategory) => void
}

export function ArticlesTable({ articles, onToggle, onDelete }: ArticlesTableProps) {
  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
        <p className="text-sm text-muted-foreground">No se encontraron articulos</p>
      </div>
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[250px]">Titulo</TableHead>
            <TableHead className="hidden md:table-cell">Categoria</TableHead>
            <TableHead className="hidden sm:table-cell">Publicado</TableHead>
            <TableHead className="hidden sm:table-cell">Destacado</TableHead>
            <TableHead className="hidden lg:table-cell">Fecha</TableHead>
            <TableHead className="w-[50px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {articles.map((article) => (
            <TableRow
              key={article.id}
              className="transition-colors duration-150 ease-out"
            >
              <TableCell>
                <div className="flex flex-col gap-1">
                  <Link
                    href={`/admin/articulos/${article.id}/editar`}
                    className="font-medium hover:underline line-clamp-1"
                  >
                    {article.title}
                  </Link>
                  <span className="text-xs text-muted-foreground line-clamp-1 md:hidden">
                    {article.article_categories?.name}
                  </span>
                  <span className="text-xs text-muted-foreground sm:hidden">
                    {article.published ? "Publicado" : "Borrador"} · {formatArticleDate(article.created_at)}
                  </span>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {article.article_categories && (
                  <Badge
                    variant="secondary"
                    className={categoryColors[article.article_categories.name] ?? ""}
                  >
                    {article.article_categories.name}
                  </Badge>
                )}
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Switch
                  checked={article.published}
                  onCheckedChange={(checked) =>
                    onToggle(article.id, "published", checked)
                  }
                />
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Switch
                  checked={article.featured}
                  onCheckedChange={(checked) =>
                    onToggle(article.id, "featured", checked)
                  }
                />
              </TableCell>
              <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                {formatArticleDate(article.created_at)}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="size-8">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/admin/articulos/${article.id}/editar`}>
                        <Pencil className="mr-2 size-4" />
                        Editar
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => onDelete(article)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="mr-2 size-4" />
                      Eliminar
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
