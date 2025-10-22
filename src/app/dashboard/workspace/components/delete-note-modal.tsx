"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertTriangle } from "lucide-react";
import { deleteNote } from "@/lib/actions/workspace-notes-actions";
import { useRouter } from "next/navigation";
import type { Note } from "@/generated/prisma";

interface DeleteNoteModalProps {
  workspaceId: string;
  note: Note;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: (noteId: string) => void;
}

export default function DeleteNoteModal({
  workspaceId,
  note,
  open,
  onOpenChange,
  onDeleted,
}: DeleteNoteModalProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const isConfirmed = confirmText === note.title;

  async function handleDelete() {
    if (!isConfirmed) return;

    try {
      setLoading(true);
      setError(null);

      await deleteNote(note.id, workspaceId);
      onDeleted(note.id);
      onOpenChange(false);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar la nota");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-[400px]">
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="size-10 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="size-5 text-red-600" />
            </div>
            <AlertDialogTitle>Eliminar nota</AlertDialogTitle>
          </div>
          <AlertDialogDescription>
            <p>
              Estás a punto de eliminar la nota{" "}
              <strong>{note.title || "Sin título"}</strong>.  
              Esta acción es <strong>irreversible</strong>.
            </p>

            <div className="mt-4">
              <Label htmlFor="confirm-name" className="text-sm text-muted-foreground">
                Escribe el nombre de la nota para confirmar:
              </Label>
              <Input
                id="confirm-name"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder={note.title || "Sin título"}
                className="font-mono mt-1"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm mt-3">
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
              setConfirmText("");
              onOpenChange(false);
            }}
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={!isConfirmed || loading}
          >
            {loading ? "Eliminando..." : "Eliminar"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
