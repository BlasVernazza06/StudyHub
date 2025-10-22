"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { WorkspaceWithRelations } from "@/lib/types/workspace"
import { updateWorkspace } from "@/lib/actions/workspace-actions"
import type { UpdateWorkspaceInput } from "@/lib/schema/workspace_schema"
import { Pencil, Palette, Smile } from "lucide-react"

interface EditWorkspaceModalProps {
  workspace: WorkspaceWithRelations
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function EditWorkspaceModal({ workspace, open, onOpenChange }: EditWorkspaceModalProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)

    const input: UpdateWorkspaceInput = {
      name: formData.get("name") as string,
      description: (formData.get("description") as string) || undefined,
      color: formData.get("color") as string,
      icon: (formData.get("icon") as string) || undefined,
    }

    try {
      await updateWorkspace(workspace.id, input)
      onOpenChange(false)
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al actualizar workspace")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-300">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Pencil className="size-4 text-primary" />
            </div>
            <DialogTitle>Editar Workspace</DialogTitle>
          </div>
          <DialogDescription>Actualiza la información de tu workspace</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name" className="text-sm font-medium flex items-center gap-2">
                Nombre *
              </Label>
              <Input
                id="edit-name"
                name="name"
                defaultValue={workspace.name}
                required
                maxLength={50}
                placeholder="Nombre del workspace"
                className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-description" className="text-sm font-medium">
                Descripción
              </Label>
              <Textarea
                id="edit-description"
                name="description"
                defaultValue={workspace.description || ""}
                maxLength={500}
                rows={3}
                placeholder="Describe tu workspace"
                className="transition-all duration-200 focus:ring-2 focus:ring-primary/20 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-color" className="text-sm font-medium flex items-center gap-2">
                  <Palette className="size-4" />
                  Color
                </Label>
                <Input
                  id="edit-color"
                  name="color"
                  type="color"
                  defaultValue={workspace.color || "#3B82F6"}
                  className="h-10 cursor-pointer transition-all duration-200 hover:scale-105"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-icon" className="text-sm font-medium flex items-center gap-2">
                  <Smile className="size-4" />
                  Emoji
                </Label>
                <Input
                  id="edit-icon"
                  name="icon"
                  defaultValue={workspace.icon || ""}
                  maxLength={2}
                  placeholder="📁"
                  className="text-center text-2xl transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm animate-in fade-in-0 slide-in-from-top-2 duration-300">
                {error}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
              className="transition-all duration-200 hover:bg-accent"
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading} className="transition-all duration-200 hover:scale-105">
              {loading ? "Guardando..." : "Guardar cambios"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
