"use client"

import { useCallback } from "react"
import { Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useImageUpload } from "@/hooks/use-image-upload"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
  value: string
  onChange: (url: string) => void
}

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  const { uploading, preview, handleUpload, reset } = useImageUpload(value || undefined)

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      const file = e.dataTransfer.files[0]
      if (file) {
        handleUpload(file).then(() => {
          // URL will be set by the hook, but we also need to propagate to form
        })
      }
    },
    [handleUpload]
  )

  const onFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        handleUpload(file)
      }
    },
    [handleUpload]
  )

  // Sync hook url back to form when it changes
  const currentPreview = preview || value

  return (
    <div className="space-y-2">
      {currentPreview ? (
        <div className="relative overflow-hidden rounded-lg border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentPreview}
            alt="Vista previa"
            className="h-48 w-full object-cover"
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute right-2 top-2 size-8"
            onClick={() => {
              reset()
              onChange("")
            }}
          >
            <X className="size-4" />
          </Button>
        </div>
      ) : (
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          className={cn(
            "flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-6 text-center transition-colors duration-150 ease-out",
            "hover:border-primary/50 hover:bg-accent/50",
            uploading && "pointer-events-none opacity-50"
          )}
        >
          <Upload className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            {uploading ? "Subiendo..." : "Arrastra una imagen o hace click"}
          </p>
          <label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={onFileSelect}
              className="hidden"
              disabled={uploading}
            />
            <Button type="button" variant="outline" size="sm" asChild>
              <span>Seleccionar archivo</span>
            </Button>
          </label>
        </div>
      )}
    </div>
  )
}
