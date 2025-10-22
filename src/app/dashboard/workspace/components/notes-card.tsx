"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Clock, MoreVertical, Star, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Note } from "@/generated/prisma"
import DeleteNoteModal from "./delete-note-modal"

type NoteCardProps = {
  workspaceId: string
  note: Note
  isSelected?: boolean
  onSelect: (note: Note) => void
  onDelete: (noteId: string) => void
  onToggleFavorite?: (noteId: string) => void
}

export default function NoteCard({
  workspaceId,
  note,
  isSelected = false,
  onSelect,
  onDelete,
  onToggleFavorite,
}: NoteCardProps) {
  const [openDeleteModal, setOpenDeleteModal] = useState(false)

  const formatDate = (date: Date) => {
    const now = new Date()
    const noteDate = new Date(date)
    const diff = now.getTime() - noteDate.getTime()
    const hours = Math.floor(diff / 3600000)

    if (hours < 1) return "hace unos minutos"
    if (hours < 24) return `hace ${hours}h`

    return new Intl.DateTimeFormat("es-ES", {
      month: "short",
      day: "numeric",
    }).format(noteDate)
  }

  return (
    <>
      <Card
        className={cn(
          "p-3 max-w-[292px] cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.02] overflow-hidden group",
          isSelected ? "bg-primary/10 border-primary shadow-md scale-[1.02]" : "hover:bg-accent/20 border-border/40",
        )}
        onClick={() => onSelect(note)}
      >
        <div className="flex items-start justify-between gap-2 overflow-hidden">
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="flex items-center gap-2">
              <h3
                className={cn(
                  "font-medium text-sm truncate transition-colors duration-200",
                  isSelected && "text-primary",
                )}
              >
                {note.title || "Sin título"}
              </h3>
              {note.isPinned && (
                <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 animate-in zoom-in-50 duration-200 flex-shrink-0" />
              )}
            </div>

            <p className="text-xs text-muted-foreground mt-1 line-clamp-2 overflow-hidden break-words">
              {(note.content ?? "").replace(/[#*\n]/g, " ").trim() || "Sin contenido"}
            </p>

            <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {formatDate(note.updatedAt)}
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              onClick={(e) => e.stopPropagation()}
              className="animate-in fade-in zoom-in-95 duration-200"
            >
              {onToggleFavorite && (
                <DropdownMenuItem
                  onClick={() => onToggleFavorite(note.id)}
                  className="hover:bg-accent transition-colors duration-200"
                >
                  <Star className="mr-2 h-4 w-4" />
                  {note.isPinned ? "Desfijar" : "Fijar"}
                </DropdownMenuItem>
              )}

              <DropdownMenuItem
                className="text-red-500 hover:bg-red-500/30 transition-colors duration-200"
                onClick={() => setOpenDeleteModal(true)}
              >
                <Trash2 className="mr-2 h-4 w-4 text-red-500" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Card>

      <DeleteNoteModal
        workspaceId={workspaceId}
        note={note}
        open={openDeleteModal}
        onOpenChange={setOpenDeleteModal}
        onDeleted={onDelete}
      />
    </>
  )
}
