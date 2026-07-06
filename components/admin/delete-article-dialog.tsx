"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface DeleteArticleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  articleTitle: string
  onConfirm: () => void
  isPending: boolean
}

export function DeleteArticleDialog({
  open,
  onOpenChange,
  articleTitle,
  onConfirm,
  isPending,
}: DeleteArticleDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Eliminar articulo</AlertDialogTitle>
          <AlertDialogDescription>
            ¿Estas seguro de que queres eliminar{" "}
            <strong>&quot;{articleTitle}&quot;</strong>? Esta accion no se puede
            deshacer.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isPending ? "Eliminando..." : "Eliminar"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
