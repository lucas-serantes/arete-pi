"use client"

import { useState, useCallback } from "react"
import { toast } from "sonner"

const MAX_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"]

export function useImageUpload(initialUrl?: string) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(initialUrl ?? null)
  const [url, setUrl] = useState<string | null>(initialUrl ?? null)

  const handleUpload = useCallback(async (file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Solo se permiten imagenes JPG, PNG o WebP")
      return
    }

    if (file.size > MAX_SIZE) {
      toast.error("La imagen no puede superar 5MB")
      return
    }

    setUploading(true)
    setPreview(URL.createObjectURL(file))

    try {
      // Dynamic import to avoid loading Supabase client on server
      const { createClient } = await import("@/lib/supabase/client")
      const supabase = createClient()

      const ext = file.name.split(".").pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      const { error } = await supabase.storage
        .from("articles")
        .upload(fileName, file)

      if (error) {
        console.log("[hook:useImageUpload] upload error:", error.message)
        toast.error("Error al subir la imagen")
        setPreview(null)
        return
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("articles").getPublicUrl(fileName)

      console.log("[hook:useImageUpload] uploaded:", publicUrl)
      setUrl(publicUrl)
      setPreview(publicUrl)
      toast.success("Imagen subida")
    } catch {
      toast.error("Error inesperado al subir la imagen")
      setPreview(null)
    } finally {
      setUploading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setPreview(null)
    setUrl(null)
  }, [])

  return { uploading, preview, url, handleUpload, reset }
}
