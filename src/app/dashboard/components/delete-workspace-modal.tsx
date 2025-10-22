"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { WorkspaceWithRelations } from "@/lib/types/workspace"
import { deleteWorkspace } from "@/lib/actions/workspace-actions"
import { AlertTriangle, FileText, Paperclip, MessageSquare, Users } from "lucide-react"

interface DeleteWorkspaceModalProps {
  workspace: WorkspaceWithRelations
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function DeleteWorkspaceModal({ workspace, open, onOpenChange }: DeleteWorkspaceModalProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmText, setConfirmText] = useState("")

  const isConfirmed = confirmText === workspace.name

  async function handleDelete() {
    if (!isConfirmed) return

    setLoading(true)
    setError(null)

    try {
      await deleteWorkspace(workspace.id)
      onOpenChange(false)
      router.push("/dashboard")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar workspace")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-[500px] animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-300">
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="size-12 rounded-full bg-destructive/10 flex items-center justify-center animate-pulse">
              <AlertTriangle className="size-6 text-destructive" />
            </div>
            <AlertDialogTitle className="text-xl">Eliminar Workspace</AlertDialogTitle>
          </div>
          <AlertDialogDescription className="space-y-4">
            <p className="text-base">
              Estás a punto de eliminar el workspace <strong className="text-foreground">{workspace.name}</strong>. Esta
              acción es <strong className="text-destructive">irreversible</strong> y eliminará:
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
                <FileText className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{workspace._count.notes}</p>
                  <p className="text-xs text-muted-foreground">Notas</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
                <Paperclip className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{workspace._count.files}</p>
                  <p className="text-xs text-muted-foreground">Archivos</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
                <MessageSquare className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{workspace._count.messages}</p>
                  <p className="text-xs text-muted-foreground">Mensajes</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
                <Users className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{workspace.members.length}</p>
                  <p className="text-xs text-muted-foreground">Miembros</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <Label htmlFor="confirm-name" className="text-sm font-medium">
                Para confirmar, escribe:{" "}
                <span className="font-mono font-semibold text-foreground bg-muted px-2 py-0.5 rounded">
                  {workspace.name}
                </span>
              </Label>
              <Input
                id="confirm-name"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder={workspace.name}
                className="font-mono transition-all duration-200 focus:ring-2 focus:ring-destructive/20"
              />
            </div>

            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm animate-in fade-in-0 slide-in-from-top-2 duration-300">
                {error}
              </div>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setConfirmText("")
              onOpenChange(false)
            }}
            disabled={loading}
            className="transition-all duration-200 hover:bg-accent"
          >
            Cancelar
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={!isConfirmed || loading}
            className="transition-all duration-200 hover:scale-105 disabled:opacity-50"
          >
            {loading ? "Eliminando..." : "Eliminar workspace"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
