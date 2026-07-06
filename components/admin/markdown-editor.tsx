"use client"

import { useState } from "react"
import ReactMarkdown from "react-markdown"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  Link2,
  List,
  ListOrdered,
  Quote,
  Code,
  Minus,
  ImageIcon,
} from "lucide-react"

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
}

function insertMarkdown(
  textarea: HTMLTextAreaElement,
  before: string,
  after: string,
  onChange: (v: string) => void
) {
  const start = textarea.selectionStart
  const end = textarea.selectionEnd
  const text = textarea.value
  const selected = text.substring(start, end)
  const replacement = `${before}${selected || "texto"}${after}`
  const newValue = text.substring(0, start) + replacement + text.substring(end)
  onChange(newValue)

  requestAnimationFrame(() => {
    textarea.focus()
    const cursorPos = start + before.length
    textarea.setSelectionRange(
      cursorPos,
      cursorPos + (selected.length || 5)
    )
  })
}

const toolbarActions = [
  { icon: Bold, label: "Negrita", before: "**", after: "**" },
  { icon: Italic, label: "Italica", before: "*", after: "*" },
  { icon: Strikethrough, label: "Tachado", before: "~~", after: "~~" },
  { type: "separator" as const },
  { icon: Heading1, label: "Titulo 1", before: "# ", after: "" },
  { icon: Heading2, label: "Titulo 2", before: "## ", after: "" },
  { icon: Heading3, label: "Titulo 3", before: "### ", after: "" },
  { type: "separator" as const },
  { icon: List, label: "Lista", before: "- ", after: "" },
  { icon: ListOrdered, label: "Lista numerada", before: "1. ", after: "" },
  { icon: Quote, label: "Cita", before: "> ", after: "" },
  { icon: Code, label: "Codigo", before: "```\n", after: "\n```" },
  { type: "separator" as const },
  { icon: Link2, label: "Enlace", before: "[", after: "](url)" },
  { icon: ImageIcon, label: "Imagen", before: "![alt](", after: ")" },
  { icon: Minus, label: "Linea horizontal", before: "\n---\n", after: "" },
] as const

type ToolbarAction =
  | { type: "separator" }
  | { icon: React.ComponentType<{ className?: string }>; label: string; before: string; after: string }

function EditorToolbar({
  textareaRef,
  onChange,
}: {
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
  onChange: (v: string) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-0.5 border-b px-2 py-1.5">
      {(toolbarActions as readonly ToolbarAction[]).map((action, i) => {
        if ("type" in action && action.type === "separator") {
          return (
            <div
              key={`sep-${i}`}
              className="mx-1 h-5 w-px bg-border"
            />
          )
        }

        if (!("icon" in action)) return null
        const Icon = action.icon

        return (
          <Button
            key={action.label}
            type="button"
            variant="ghost"
            size="icon"
            className="size-8"
            title={action.label}
            onClick={() => {
              if (textareaRef.current) {
                insertMarkdown(
                  textareaRef.current,
                  action.before,
                  action.after,
                  onChange
                )
              }
            }}
          >
            <Icon className="size-4" />
          </Button>
        )
      })}
    </div>
  )
}

function MarkdownPreview({ content }: { content: string }) {
  return (
    <div className="prose prose-sm max-w-none overflow-auto p-4 dark:prose-invert">
      {content ? (
        <ReactMarkdown>{content}</ReactMarkdown>
      ) : (
        <p className="text-muted-foreground">Vista previa del contenido...</p>
      )}
    </div>
  )
}

export function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  const [textareaRef] = useState<React.RefObject<HTMLTextAreaElement | null>>({
    current: null,
  })

  return (
    <div className="rounded-md border">
      <Tabs defaultValue="editor">
        <div className="flex items-center justify-between border-b">
          <TabsList className="h-auto rounded-none border-0 bg-transparent p-0">
            <TabsTrigger
              value="editor"
              className="rounded-none border-b-2 border-transparent px-4 py-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
            >
              Editor
            </TabsTrigger>
            <TabsTrigger
              value="preview"
              className="rounded-none border-b-2 border-transparent px-4 py-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
            >
              Vista previa
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="editor" className="mt-0">
          <EditorToolbar textareaRef={textareaRef} onChange={onChange} />
          <Textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Escribe el contenido en Markdown..."
            className="min-h-[400px] resize-y rounded-none border-0 font-mono text-sm focus-visible:ring-0"
          />
        </TabsContent>

        <TabsContent value="preview" className="mt-0 min-h-[400px]">
          <MarkdownPreview content={value} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
